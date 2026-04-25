const TILES = [
  { title: "WALLPAPERS", desc: "Download 4K key visuals", bg: "linear-gradient(135deg,#0b1a3a,#3d6cb9)" },
  { title: "WEB RADIO", desc: "\"Underworld Hour\" — every Friday", bg: "linear-gradient(135deg,#1a0b3a,#7d3db9)" },
  { title: "EVENTS", desc: "Tour dates & special stage info", bg: "linear-gradient(135deg,#3a0b1a,#b93d6c)" },
  { title: "GOODS", desc: "Official merchandise store", bg: "linear-gradient(135deg,#0b3a2c,#3db98a)" },
];

export default function Special() {
  return (
    <section className="section special-section" id="special">
      <div className="section-head center">
        <h2 className="section-title">
          <span className="jp">スペシャル</span>
          <span className="en">SPECIAL</span>
        </h2>
      </div>
      <div className="special-grid">
        {TILES.map((t) => (
          <a key={t.title} href="#" className="special-tile" style={{ background: t.bg }}>
            <h4>{t.title}</h4>
            <p>{t.desc}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
