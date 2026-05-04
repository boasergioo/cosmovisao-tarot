import { Link } from "react-router-dom";
import { getSpreadName } from "../lib/spreads";

export function ReadingPreview({ reading }) {
  const cards = Array.isArray(reading.cards) ? reading.cards : [];

  return (
    <article className="reading-preview">
      <div>
        <span>{new Date(reading.created_at).toLocaleDateString("pt-BR")}</span>
        <h3>{getSpreadName(reading.spread_type)}</h3>
        <p>{reading.question}</p>
      </div>
      <div className="card-line">
        {cards.map((card) => (
          <small key={`${reading.id}-${card.position}-${card.name}`}>
            {card.position}: {card.name}
          </small>
        ))}
      </div>
      <p className="preview-text">{reading.ai_response?.slice(0, 180)}...</p>
      <Link to={`/leitura/${reading.id}`} className="text-link">
        Abrir leitura completa
      </Link>
    </article>
  );
}
