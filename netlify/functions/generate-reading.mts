import type { Config } from "@netlify/functions";
import { buildReadingWithAi, drawSpreadCards } from "./_shared/ai.mts";
import { json, methodNotAllowed } from "./_shared/http.mts";
import { getAuthenticatedUser } from "./_shared/supabase.mts";

export default async (req: Request) => {
  if (req.method !== "POST") return methodNotAllowed();

  try {
    const auth = await getAuthenticatedUser(req);
    if (!auth.user || !auth.supabase) return json({ error: auth.error || "Nao autenticado." }, 401);

    const body = await req.json();
    const question = String(body.question || "").trim();
    const spreadType = String(body.spreadType || "single");

    if (question.length < 5) {
      return json({ error: "Escreva uma pergunta um pouco mais completa." }, 400);
    }

    const { data: credits } = await auth.supabase
      .from("user_credits")
      .select("credits")
      .eq("user_id", auth.user.id)
      .maybeSingle();

    if (!credits || credits.credits < 1) {
      return json({ error: "Voce precisa de creditos para fazer uma tiragem." }, 402);
    }

    const { data: previousReadings } = await auth.supabase
      .from("readings")
      .select("question, cards")
      .eq("user_id", auth.user.id)
      .order("created_at", { ascending: false })
      .limit(5);

    const history = (previousReadings || [])
      .flatMap((reading) => [
        reading.question,
        ...(Array.isArray(reading.cards) ? reading.cards.map((card) => card.name) : []),
      ])
      .slice(0, 10);

    const cards = drawSpreadCards(spreadType);
    const aiResponse = await buildReadingWithAi({ question, spreadType, cards, history });

    const { data: readingId, error } = await auth.supabase.rpc("create_reading_with_credit", {
      p_user_id: auth.user.id,
      p_question: question,
      p_spread_type: spreadType,
      p_cards: cards,
      p_ai_response: aiResponse,
    });

    if (error) return json({ error: error.message }, 400);

    const { data: reading } = await auth.supabase
      .from("readings")
      .select("*")
      .eq("id", readingId)
      .maybeSingle();

    return json({ reading });
  } catch (error) {
    console.error(error);
    return json({ error: "Nao foi possivel gerar a leitura agora." }, 500);
  }
};

export const config: Config = {
  path: "/api/generate-reading",
  method: "POST",
};
