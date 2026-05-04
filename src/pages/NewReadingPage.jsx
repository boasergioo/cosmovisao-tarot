import { Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Disclaimer } from "../components/Disclaimer";
import { useAuth } from "../context/AuthContext";
import { createReading } from "../lib/api";
import { spreadList } from "../lib/spreads";

export default function NewReadingPage() {
  const navigate = useNavigate();
  const { credits, refreshAccount } = useAuth();
  const [question, setQuestion] = useState("");
  const [spreadType, setSpreadType] = useState("single");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");

    if (credits < 1) {
      navigate("/creditos");
      return;
    }

    setLoading(true);
    try {
      const { reading } = await createReading({ question, spreadType });
      await refreshAccount();
      navigate(`/resultado/${reading.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page-stack compact-page">
      <section className="section-heading">
        <div>
          <span className="eyebrow">Nova Tiragem</span>
          <h1>Qual pergunta quer olhar com cuidado?</h1>
        </div>
      </section>

      <form className="reading-form" onSubmit={submit}>
        <label>
          Pergunta
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Escreva uma pergunta aberta, pessoal e reflexiva."
            rows={5}
            required
          />
        </label>

        <div className="spread-grid">
          {spreadList.map((spread) => (
            <label key={spread.id} className={spreadType === spread.id ? "spread-option selected" : "spread-option"}>
              <input
                type="radio"
                name="spreadType"
                value={spread.id}
                checked={spreadType === spread.id}
                onChange={(event) => setSpreadType(event.target.value)}
              />
              <strong>{spread.name}</strong>
              <span>{spread.description}</span>
              <small>{spread.credits} credito</small>
            </label>
          ))}
        </div>

        <Disclaimer />

        {error && <p className="form-error">{error}</p>}

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? <Loader2 className="spin" size={18} /> : <Sparkles size={18} />}
          {loading ? "As cartas estão sendo interpretadas..." : "Gerar leitura"}
        </button>
      </form>
    </main>
  );
}
