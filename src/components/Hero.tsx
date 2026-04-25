"use client";

import { useEffect, useState } from "react";

type Particle = {
  left: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
};

export default function Hero() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = Math.min(60, Math.floor(window.innerWidth / 18));
    const arr: Particle[] = Array.from({ length: count }, () => {
      const duration = 8 + Math.random() * 14;
      return {
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.5,
        opacity: 0.3 + Math.random() * 0.6,
        duration,
        delay: -Math.random() * duration,
      };
    });
    setParticles(arr);
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-bg">
        <div className="hero-particles" aria-hidden>
          {particles.map((p, i) => (
            <span
              key={i}
              className="particle"
              style={{
                left: `${p.left}%`,
                bottom: "-10px",
                width: `${p.size}px`,
                height: `${p.size}px`,
                opacity: p.opacity,
                animationDuration: `${p.duration}s`,
                animationDelay: `${p.delay}s`,
              }}
            />
          ))}
        </div>
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <p className="hero-tag">SWORD ART ONLINE</p>
        <h1 className="hero-title">
          <span className="line1">ALICIZATION</span>
          <span className="line2">— War of Underworld —</span>
        </h1>
        <p className="hero-jp">最後の望みは、彼に託された――そして、英雄は剣をとる。</p>
        <p className="hero-en">
          The final hope was entrusted to him — and the hero takes up his sword.
        </p>
        <div className="hero-cta">
          <a href="#story" className="btn btn-primary">ENTER THE UNDERWORLD</a>
          <a href="#music" className="btn btn-ghost">▶ WATCH TRAILER</a>
        </div>
      </div>

      <div className="hero-scroll">
        SCROLL <span className="scroll-line" />
      </div>
    </section>
  );
}
