import { useEffect, useState } from "react";
import { ReadingPreview } from "../components/ReadingPreview";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

export default function HistoryPage() {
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

  return (
    <main className="page-stack">
      <section className="section-heading">
        <div>
          <span className="eyebrow">Historico</span>
          <h1>Tiragens anteriores</h1>
        </div>
      </section>

      {readings.length > 0 ? (
        <div className="reading-list">
          {readings.map((reading) => (
            <ReadingPreview key={reading.id} reading={reading} />
          ))}
        </div>
      ) : (
        <div className="empty-state">Nenhuma leitura salva ainda.</div>
      )}
    </main>
  );
}
