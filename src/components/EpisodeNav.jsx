import "./EpisodeNav.css";

const Chevron = ({ up }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d={up ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
  </svg>
);

export default function EpisodeNav({ onPrev, onNext, prevDisabled, nextDisabled }) {
  return (
    <div className="ep-nav">
      <button className="ep-nav__btn" onClick={onPrev} disabled={prevDisabled} aria-label="Previous episode"><Chevron up /></button>
      <button className="ep-nav__btn" onClick={onNext} disabled={nextDisabled} aria-label="Next episode"><Chevron /></button>
    </div>
  );
}
