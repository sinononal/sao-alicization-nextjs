const STAFF: Array<[string, string]> = [
  ["Original Work", "Reki Kawahara (Dengeki Bunko)"],
  ["Original Character Design", "abec"],
  ["Director", "Manabu Ono"],
  ["Series Composition", "Shinichi Inotsume"],
  ["Character Design", "Shingo Adachi"],
  ["Music", "Yuki Kajiura"],
  ["Animation Production", "A-1 Pictures"],
  ["Production", "SAO-A Project"],
];

export default function Staff() {
  return (
    <section className="section staff-section" id="staff">
      <div className="section-head center">
        <h2 className="section-title">
          <span className="jp">スタッフ</span>
          <span className="en">STAFF</span>
        </h2>
      </div>
      <div className="staff-table">
        {STAFF.map(([role, name]) => (
          <div key={role}>
            <span>{role}</span>
            <strong>{name}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
