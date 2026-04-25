export default function OnAir() {
  return (
    <section className="section onair-section" id="onair">
      <div className="section-head center">
        <h2 className="section-title">
          <span className="jp">放送情報</span>
          <span className="en">ON AIR / STREAMING</span>
        </h2>
      </div>
      <div className="onair-grid">
        <div className="onair-card">
          <h4>TOKYO MX</h4>
          <p>Every Saturday <strong>24:00</strong></p>
        </div>
        <div className="onair-card">
          <h4>BS11</h4>
          <p>Every Sunday <strong>24:30</strong></p>
        </div>
        <div className="onair-card">
          <h4>tvk / KBS Kyoto</h4>
          <p>Every Monday <strong>25:00</strong></p>
        </div>
        <div className="onair-card highlight">
          <h4>STREAMING</h4>
          <p>Available on Crunchyroll, Netflix, and Bilibili — subtitled in 12 languages.</p>
        </div>
      </div>
    </section>
  );
}
