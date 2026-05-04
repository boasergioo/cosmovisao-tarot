import { ArrowRight, Coins, History, PlusCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ReadingPreview } from "../components/ReadingPreview";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

export default function DashboardPage() {
  const { profile, credits, user } = useAuth();
  const [readings, setReadings] = useState([]);

  useEffect(() => {
    async function loadReadings() {
      const { data } = await supabase
        .from("readings")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(3);
      setReadings(data || []);
    }

    loadReadings();
  }, [user.id]);

  return (
    <main className="page-stack">
      <section className="dashboard-hero">
        <div>
          <span className="eyebrow">Dashboard</span>
          <h1>Olá, {profile?.name || "bem-vindo"}.</h1>
          <p>Escolha uma pergunta, tire as cartas e acompanhe seus simbolos ao longo do tempo.</p>
        </div>
        <div className="credit-orbit">
          <Coins size={28} />
          <strong>{credits}</strong>
          <span>creditos disponiveis</span>
        </div>
      </section>

      <section className="action-band">
        <Link className="big-action" to="/nova-tiragem">
          <PlusCircle size={22} />
          Fazer nova tiragem
        </Link>
        <Link className="secondary-action" to="/historico">
          <History size={20} />
          Historico completo
        </Link>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Ultimas tiragens</span>
            <h2>Leituras recentes</h2>
          </div>
          <Link to="/historico" className="text-link">
            Ver tudo <ArrowRight size={16} />
          </Link>
        </div>

        {readings.length > 0 ? (
          <div className="reading-list">
            {readings.map((reading) => (
              <ReadingPreview key={reading.id} reading={reading} />
            ))}
          </div>
        ) : (
          <div className="empty-state">Sua primeira leitura ainda esta esperando uma pergunta.</div>
        )}
      </section>
    </main>
  );
}
