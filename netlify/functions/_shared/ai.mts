import OpenAI from "openai";
import { tarotDeck, drawCards } from "../../../src/data/tarotDeck.js";
import { readingSystemPrompt } from "../../../src/lib/readingPrompt.js";
import { getSpread } from "../../../src/lib/spreads.js";
import { getEnv } from "./env.mts";

export function drawSpreadCards(spreadType: string) {
  const spread = getSpread(spreadType);
  const cards = drawCards(spread.cardCount);

  return cards.map((card, index) => ({
    position: spread.positions[index],
    name: card.name,
    arcana: card.arcana,
    suit: card.suit,
    meaning: card.meaning,
    symbolicInterpretation: card.symbolicInterpretation,
    energy: card.energy,
  }));
}

function fallbackReading(question: string, spreadType: string, cards: ReturnType<typeof drawSpreadCards>, history: string[]) {
  const spread = getSpread(spreadType);
  const cardParagraphs = cards
    .map(
      (card) =>
        `${card.position} - ${card.name}: essa carta pode sugerir ${card.meaning}. ${card.symbolicInterpretation}`,
    )
    .join("\n\n");

  const historyLine = history.length
    ? `No seu historico recente aparecem temas como ${history.join(", ")}, o que pode colorir esta leitura sem determinar seu caminho.`
    : "Como esta parece ser uma etapa inicial do seu historico simbolico, a leitura olha principalmente para a pergunta presente.";

  return `Abertura\nSua pergunta foi: "${question}". Na tiragem ${spread.name}, as cartas funcionam como espelhos simbolicos para observar nuances, nao como uma resposta fechada.\n\n${cardParagraphs}\n\nSintese geral\nUma leitura possivel e que este tema pede equilibrio entre percepcao interna e gesto concreto. ${historyLine}\n\nReflexao pratica\nTalvez valha observar quais sentimentos aparecem quando voce tira a pressa de decidir e passa a nomear o que realmente esta em jogo. Em vez de buscar uma certeza absoluta, experimente escrever uma pequena acao cuidadosa para hoje.\n\nPergunta final\nQue parte desta situacao pede mais escuta antes de qualquer movimento?`;
}

export async function buildReadingWithAi({
  question,
  spreadType,
  cards,
  history,
}: {
  question: string;
  spreadType: string;
  cards: ReturnType<typeof drawSpreadCards>;
  history: string[];
}) {
  const baseURL = getEnv("OPENAI_BASE_URL");
  const apiKey = getEnv("OPENAI_API_KEY") || "netlify-ai-gateway";

  if (!baseURL && !getEnv("OPENAI_API_KEY")) {
    return fallbackReading(question, spreadType, cards, history);
  }

  try {
    const openai = new OpenAI({ apiKey, baseURL: baseURL || undefined });
    const spread = getSpread(spreadType);

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.8,
      messages: [
        { role: "system", content: readingSystemPrompt },
        {
          role: "user",
          content: JSON.stringify({
            pergunta: question,
            tipo_de_tiragem: spread.name,
            cartas: cards,
            historico_simbolico_basico: history,
            deck_disponivel: tarotDeck.length,
            regras: [
              "Nao prever futuro de forma absoluta.",
              "Nao tomar decisoes pelo usuario.",
              "Nao fazer diagnostico ou aconselhamento profissional.",
              "Usar linguagem interpretativa: pode sugerir, talvez, uma leitura possivel.",
            ],
          }),
        },
      ],
    });

    return completion.choices[0]?.message?.content || fallbackReading(question, spreadType, cards, history);
  } catch (error) {
    console.error("AI generation failed, using fallback", error);
    return fallbackReading(question, spreadType, cards, history);
  }
}
