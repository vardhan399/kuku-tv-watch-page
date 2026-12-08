import "./EpisodeCard.css";

const LockBadge = () => (
  <span className="ep-card__lock" aria-label="Locked">
    <svg width="12" height="12" viewBox="0 0 24 24" fill="#fff">
      <path d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4z" />
    </svg>
  </span>
);

const PlayingBars = () => (
  <span className="ep-card__bars" aria-label="Now playing">
    <i /><i /><i /><i />
  </span>
);

// variant "tile" = number tile (reference screenshot), "detail" = thumbnail + title + duration
export default function EpisodeCard({ episode, active, variant = "tile", onSelect }) {
  const { number, title, duration, thumbnail, locked } = episode;

  const handleClick = () => {
    if (!locked) onSelect(episode);
  };

  return (
    <button
      className={`ep-card ep-card--${variant} ${active ? "is-active" : ""} ${locked ? "is-locked" : ""}`}
      onClick={handleClick}
      aria-disabled={locked}
      aria-current={active}
      title={`${title} • ${duration}`}
    >
      {variant === "tile" ? (
        active ? <PlayingBars /> : <span className={`ep-card__num ${number === 0 ? "is-trailer" : ""}`}>{number === 0 ? "Trailer" : number}</span>
      ) : (
        <>
          <span className="ep-card__thumb">
            <img src={thumbnail} alt="" loading="lazy" />
            <span className="ep-card__badge">{number === 0 ? "T" : number}</span>
            {active && <PlayingBars />}
          </span>
          <span className="ep-card__info">
            <strong>{title}</strong>
            <small>{duration}</small>
          </span>
        </>
      )}
      {locked && <LockBadge />}
    </button>
  );
}
