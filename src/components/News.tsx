const NEWS = [
  {
    date: "2026.04.20",
    cat: "EVENT",
    title: "Alicization 7th Anniversary Special Stage announced",
    bg: "linear-gradient(135deg,#0b1a3a,#3d6cb9)",
    badge: "NEW",
  },
  {
    date: "2026.04.12",
    cat: "GOODS",
    title: "Limited edition Night Sky Sword replica pre-orders open",
    bg: "linear-gradient(135deg,#1c0b3a,#7d3db9)",
  },
  {
    date: "2026.04.05",
    cat: "MUSIC",
    title: "LiSA & ReoNa concert collaboration single revealed",
    bg: "linear-gradient(135deg,#3a0b1a,#b93d6c)",
  },
  {
    date: "2026.03.28",
    cat: "BD",
    title: "War of Underworld Complete Box Set scheduled for July release",
    bg: "linear-gradient(135deg,#0b3a2c,#3db98a)",
  },
];

export default function News() {
  return (
    <section className="section news-section" id="news">
      <div className="section-head">
        <h2 className="section-title">
          <span className="jp">最新情報</span>
          <span className="en">NEWS</span>
        </h2>
        <a href="#" className="section-more">VIEW ALL →</a>
      </div>
      <div className="news-grid">
        {NEWS.map((n) => (
          <article key={n.title} className="news-card">
            <div className="news-thumb" style={{ background: n.bg }}>
              {n.badge && <span>{n.badge}</span>}
            </div>
            <div className="news-body">
              <time>{n.date}</time>
              <span className="news-cat">{n.cat}</span>
              <h3>{n.title}</h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
