import { Save } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getSpreadName } from "../lib/spreads";
import { supabase } from "../lib/supabaseClient";

export default function ReadingResultPage() {
  const { id } = useParams();
  const [reading, setReading] = useState(null);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("readings").select("*").eq("id", id).maybeSingle();
      setReading(data);
      setNote(data?.user_note || "");
    }

    load();
  }, [id]);

  const cards = useMemo(() => (Array.isArray(reading?.cards) ? reading.cards : []), [reading]);

  async function saveNote() {
    const { error } = await supabase.from("readings").update({ user_note: note }).eq("id", id);
    setMessage(error ? error.message : "Anotacao salva.");
  }

  if (!reading) {
    return (
      <main className="page-stack">
        <div className="empty-state">Carregando leitura...</div>
      </main>
    );
  }

  return (
    <main className="page-stack compact-page">
      <section className="reading-detail">
        <span className="eyebrow">Resultado da Tiragem</span>
        <h1>{getSpreadName(reading.spread_type)}</h1>
        <p>{reading.question}</p>
        <small>{new Date(reading.created_at).toLocaleString("pt-BR")}</small>
      </section>

      <section className="cards-spread">
        {cards.map((card) => (
          <article key={`${card.position}-${card.name}`} className="tarot-card">
            <span>{card.position}</span>
            <h2>{card.name}</h2>
            <p>{card.meaning}</p>
          </article>
        ))}
      </section>

      <article className="reading-text">
        {reading.ai_response.split("\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>

      <section className="note-box">
        <label>
          Minha anotacao
          <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={5} />
        </label>
        {message && <p className="form-success">{message}</p>}
        <button className="secondary-action" type="button" onClick={saveNote}>
          <Save size={17} />
          Salvar anotacao
        </button>
      </section>

      <Link to="/historico" className="text-link">
        Voltar ao historico
      </Link>
    </main>
  );
}
