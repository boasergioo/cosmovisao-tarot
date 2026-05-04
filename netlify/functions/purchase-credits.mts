import type { Config } from "@netlify/functions";
import { json, methodNotAllowed } from "./_shared/http.mts";
import { getAuthenticatedUser } from "./_shared/supabase.mts";

const packages = {
  starter: { credits: 3, amount: 19 },
  deep: { credits: 8, amount: 39 },
  season: { credits: 15, amount: 69 },
};

export default async (req: Request) => {
  if (req.method !== "POST") return methodNotAllowed();

  const auth = await getAuthenticatedUser(req);
  if (!auth.user || !auth.supabase) return json({ error: auth.error || "Nao autenticado." }, 401);

  const body = await req.json();
  const selected = packages[String(body.packageId) as keyof typeof packages];

  if (!selected) return json({ error: "Pacote invalido." }, 400);

  const { error } = await auth.supabase.rpc("simulate_credit_purchase", {
    p_user_id: auth.user.id,
    p_amount: selected.amount,
    p_credits: selected.credits,
  });

  if (error) return json({ error: error.message }, 400);

  return json({ creditsAdded: selected.credits });
};

export const config: Config = {
  path: "/api/purchase-credits",
  method: "POST",
};
