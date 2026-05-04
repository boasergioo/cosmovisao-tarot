import { MoonStar } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getSpreadName } from "../lib/spreads";
import { supabase } from "../lib/supabaseClient";

const themeWords = [
  "amor",
  "trabalho",
  "familia",
  "caminho",
  "medo",
  "desejo",
  "mudanca",
  "relacao",
  "coragem",
  "bloqueio",
  "cura",
  "escolha",
];

function topEntries(values, limit = 5) {
  return Object.entries(values)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit);
}

export default function JourneyPage() {
  const { user } = useAuth();
  const [readings, setReadings] = useState([]);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("readings")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      setReadings(data || []);
    }

    load();
  }, [user.id]);

  const stats = useMemo(() => {
    const cards = {};
    const themes = {};

    readings.forEach((reading) => {
      (reading.cards || []).forEach((card) => {
        cards[card.name] = (cards[card.name] || 0) + 1;
      });

      const question = reading.question.toLowerCase();
      themeWords.forEach((word) => {
        if (question.includes(word)) {
          themes[word] = (themes[word] || 0) + 1;
        }
      });
    });

    return {
      topCards: topEntries(cards),
      topThemes: topEntries(themes),
      lastReading: readings[0],
    };
  }, [readings]);

  const symbolicSummary =
    readings.length === 0
      ? "Sua jornada ainda esta em branco. A primeira tiragem vai comecar a desenhar seus simbolos recorrentes."
      : `Seu historico sugere uma busca por ${stats.topThemes[0]?.[0] || "clareza"} e uma aproximacao gradual de ${stats.topCards[0]?.[0] || "novos sentidos"}. Leia esses sinais como espelhos de reflexao, nao como respostas fechadas.`;

  return (
    <main className="page-stack">
      <section className="section-heading">
        <div>
          <span className="eyebrow">Minha Jornada</span>
          <h1>Mapa simbolico simples</h1>
        </div>
        <MoonStar size={32} />
      </section>

      <section className="insight-grid">
        <article className="insight-card">
          <span>Cartas mais presentes</span>
          {stats.topCards.length ? (
            stats.topCards.map(([name, count]) => (
              <p key={name}>
                {name} <strong>{count}x</strong>
              </p>
            ))
          ) : (
            <p>Nenhuma carta registrada.</p>
          )}
        </article>

        <article className="insight-card">
          <span>Temas recorrentes</span>
          {stats.topThemes.length ? (
            stats.topThemes.map(([name, count]) => (
              <p key={name}>
                {name} <strong>{count}x</strong>
              </p>
            ))
          ) : (
            <p>Os temas aparecem conforme suas perguntas crescem.</p>
          )}
        </article>

        <article className="insight-card">
          <span>Ultima tiragem</span>
          {stats.lastReading ? (
            <>
              <h2>{getSpreadName(stats.lastReading.spread_type)}</h2>
              <p>{stats.lastReading.question}</p>
            </>
          ) : (
            <p>Nenhuma tiragem feita ainda.</p>
          )}
        </article>
      </section>

      <article className="reading-text">
        <h2>Resumo simbolico</h2>
        <p>{symbolicSummary}</p>
      </article>
    </main>
  );
}
