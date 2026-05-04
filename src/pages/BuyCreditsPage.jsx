import { Coins, CreditCard } from "lucide-react";
import { useState } from "react";
import { buyCredits } from "../lib/api";
import { useAuth } from "../context/AuthContext";

const packages = [
  { id: "starter", name: "Essencial", credits: 3, amount: 19 },
  { id: "deep", name: "Jornada", credits: 8, amount: 39 },
  { id: "season", name: "Ciclo", credits: 15, amount: 69 },
];

export default function BuyCreditsPage() {
  const { refreshAccount } = useAuth();
  const [loading, setLoading] = useState("");
  const [message, setMessage] = useState("");

  async function purchase(packageId) {
    setLoading(packageId);
    setMessage("");

    try {
      const { creditsAdded } = await buyCredits(packageId);
      await refreshAccount();
      setMessage(`Checkout ficticio aprovado. ${creditsAdded} creditos adicionados.`);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading("");
    }
  }

  return (
    <main className="page-stack">
      <section className="section-heading">
        <div>
          <span className="eyebrow">Comprar Creditos</span>
          <h1>Escolha um pacote simbolico</h1>
          <p>Este MVP usa um checkout ficticio, preparado para evoluir para Stripe ou Mercado Pago.</p>
        </div>
      </section>

      <section className="pricing-grid">
        {packages.map((item) => (
          <article className="price-card" key={item.id}>
            <Coins size={24} />
            <h2>{item.name}</h2>
            <strong>{item.credits} creditos</strong>
            <p>R$ {item.amount},00</p>
            <button className="primary-button" type="button" onClick={() => purchase(item.id)} disabled={Boolean(loading)}>
              <CreditCard size={18} />
              {loading === item.id ? "Processando..." : "Simular compra"}
            </button>
          </article>
        ))}
      </section>

      {message && <p className="form-success">{message}</p>}
    </main>
  );
}
