const MUSIC = [
  {
    type: "OPENING THEME",
    title: "ADAMAS",
    artist: "LiSA",
    cover: "radial-gradient(circle at 30% 30%, #ffd27e, #b9893d 40%, #1a0a00 100%)",
  },
  {
    type: "OPENING THEME",
    title: "RESISTER",
    artist: "ASCA",
    cover: "radial-gradient(circle at 30% 30%, #d4a8ff, #5a3db9 40%, #0a001a 100%)",
  },
  {
    type: "ENDING THEME",
    title: "forget-me-not",
    artist: "ReoNa",
    cover: "radial-gradient(circle at 30% 30%, #7ee3ff, #3d8ab9 40%, #00101a 100%)",
  },
  {
    type: "ENDING THEME",
    title: "I will…",
    artist: "Eir Aoi",
    cover: "radial-gradient(circle at 30% 30%, #ff7e7e, #b93d3d 40%, #1a0000 100%)",
  },
];

export default function Music() {
  return (
    <section className="section music-section" id="music">
      <div className="section-head center">
        <h2 className="section-title">
          <span className="jp">主題歌</span>
          <span className="en">MUSIC</span>
        </h2>
      </div>
      <div className="music-grid">
        {MUSIC.map((m) => (
          <article key={m.title} className="music-card">
            <div className="music-cover" style={{ background: m.cover }} />
            <p className="music-type">{m.type}</p>
            <h3>&ldquo;{m.title}&rdquo;</h3>
            <p className="music-artist">{m.artist}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
