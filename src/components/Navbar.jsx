import Logo from "./Logo";
import "./Navbar.css";

const LINKS = ["Popular", "Originals", "New & Hot", "Blog"];

const SearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </svg>
);

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__left">
        <a href="/" className="navbar__logo" aria-label="Kuku TV home"><Logo /></a>
        <nav className="navbar__links">
          {LINKS.map((l) => <a key={l} href="#">{l}</a>)}
        </nav>
      </div>

      <button className="navbar__trial">💎 Start Free Trial</button>

      <div className="navbar__right">
        <button className="navbar__icon" aria-label="Search"><SearchIcon /></button>
        <select className="navbar__pill navbar__select" defaultValue="hi" aria-label="Language">
          <option value="hi">हिंदी</option>
          <option value="en">English</option>
          <option value="kn">ಕನ್ನಡ</option>
        </select>
        <button className="navbar__pill navbar__app">Download App</button>
        <button className="navbar__pill">Log In</button>
      </div>
    </header>
  );
}
