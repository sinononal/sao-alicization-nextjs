type Char = {
  initial: string;
  role: string;
  name: string;
  jp: string;
  cv: string;
  desc: string;
  color: string;
  bg: string;
};

const CHARS: Char[] = [
  {
    initial: "K",
    role: "THE BLACK SWORDSMAN",
    name: "Kirito",
    jp: "キリト",
    cv: "Yoshitsugu Matsuoka",
    desc: "A skilled swordsman trapped in Underworld, seeking a way back to reality while protecting those he meets along the way.",
    color: "#3d6cb9",
    bg: "linear-gradient(180deg,#0a1430,#3d6cb9)",
  },
  {
    initial: "E",
    role: "THE WOODCUTTER",
    name: "Eugeo",
    jp: "ユージオ",
    cv: "Nobunaga Shimazaki",
    desc: "A kind-hearted youth bound to the Gigas Cedar. His unwavering friendship with Kirito drives him to take up the sword.",
    color: "#cdb56b",
    bg: "linear-gradient(180deg,#221a08,#cdb56b)",
  },
  {
    initial: "A",
    role: "THE INTEGRITY KNIGHT",
    name: "Alice",
    jp: "アリス",
    cv: "Ai Kayano",
    desc: "Once a village girl, now an Integrity Knight serving the Axiom Church — and the key to Underworld's fate.",
    color: "#d4a8ff",
    bg: "linear-gradient(180deg,#1a0b30,#d4a8ff)",
  },
  {
    initial: "A",
    role: "THE LIGHTNING FLASH",
    name: "Asuna",
    jp: "アスナ",
    cv: "Haruka Tomatsu",
    desc: "Kirito's beloved partner. She enters Underworld as the goddess Stacia to fight beside him in the Underworld War.",
    color: "#ff7e7e",
    bg: "linear-gradient(180deg,#300a0a,#ff7e7e)",
  },
  {
    initial: "S",
    role: "THE PONTIFEX",
    name: "Sinon",
    jp: "シノン",
    cv: "Miyuki Sawashiro",
    desc: "A precise sniper whose skill transcends games, joining the fight to protect the Underworld from invading forces.",
    color: "#7ee3ff",
    bg: "linear-gradient(180deg,#0a2530,#7ee3ff)",
  },
  {
    initial: "L",
    role: "THE FAIRY",
    name: "Leafa",
    jp: "リーファ",
    cv: "Ayana Taketatsu",
    desc: "Kirito's cousin and a master of high-speed sword combat, called upon when the Underworld's allies need her wings.",
    color: "#ffd27e",
    bg: "linear-gradient(180deg,#302508,#ffd27e)",
  },
];

export default function Character() {
  return (
    <section className="section character-section" id="character">
      <div className="section-head center">
        <h2 className="section-title">
          <span className="jp">登場人物</span>
          <span className="en">CHARACTER</span>
        </h2>
      </div>
      <div className="char-grid">
        {CHARS.map((c) => (
          <article key={c.name} className="char-card" style={{ color: c.color }}>
            <div className="char-portrait" style={{ background: c.bg }}>
              <span className="char-initial">{c.initial}</span>
            </div>
            <div className="char-info">
              <p className="char-role">{c.role}</p>
              <h3 className="char-name">
                {c.name} <span>{c.jp}</span>
              </h3>
              <p className="char-cv">CV: {c.cv}</p>
              <p className="char-desc">{c.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
