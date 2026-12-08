import "./IconButton.css";

export default function IconButton({ icon: Icon, label, active = false, onClick }) {
  return (
    <button className={`icon-btn ${active ? "is-active" : ""}`} onClick={onClick} aria-pressed={active}>
      <Icon filled={active} />
      <span>{label}</span>
    </button>
  );
}
