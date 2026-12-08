import EpisodeCard from "./EpisodeCard";
import "./Episodes.css";

export default function Episodes({ episodes, currentId, onSelect, variant = "tile" }) {
  const total = episodes.filter((e) => e.number > 0).length;

  return (
    <section className="episodes">
      <span className="episodes__range">Ep 1 - {total}</span>
      <div className={`episodes__grid episodes__grid--${variant}`}>
        {episodes.map((ep) => (
          <EpisodeCard
            key={ep.id}
            episode={ep}
            variant={variant}
            active={ep.id === currentId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
