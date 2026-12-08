import { RELATED } from "../data/related";
import "./MoreLikeThis.css";

const Diamond = () => (
  <svg width="22" height="22" viewBox="0 0 24 24">
    <path d="M6 3h12l4 6-10 12L2 9z" fill="#f5c542" />
    <path d="M2 9h20M9 3L7 9l5 12 5-12-2-6" fill="none" stroke="#c98f12" strokeWidth="1" />
  </svg>
);

const PlayIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
    <path d="M7 4l13 8-13 8z" />
  </svg>
);

// items default to the shared RELATED data, so the section works even if no prop is passed
export default function MoreLikeThis({ items = RELATED }) {
  return (
    <section className="mlt">
      <h2 className="mlt__heading">More Like This</h2>
      <div className="mlt__grid">
        {items.map((it, i) => (
          <a key={it.id} href="/" className="mlt__card" onClick={(e) => e.preventDefault()}>
            <span
              className="mlt__poster"
              style={{ background: `linear-gradient(160deg, hsl(${(i * 57) % 360} 45% 24%), hsl(${(i * 57 + 40) % 360} 55% 10%))` }}
            >
              <img src={it.poster} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <span className="mlt__diamond"><Diamond /></span>
              <span className="mlt__plays"><PlayIcon /> {it.plays}</span>
            </span>
            <span className="mlt__title" title={it.title}>{it.title}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
