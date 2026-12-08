import "./MainLayout.css";

export default function MainLayout({ left, right }) {
  return (
    <main className="layout">
      <section className="layout__video">{left}</section>
      <aside className="layout__info">{right}</aside>
    </main>
  );
}
