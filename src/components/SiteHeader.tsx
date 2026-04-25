"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#top", label: "TOP" },
  { href: "#news", label: "NEWS" },
  { href: "#story", label: "STORY" },
  { href: "#character", label: "CHARACTER" },
  { href: "#onair", label: "ON AIR" },
  { href: "#staff", label: "STAFF / CAST" },
  { href: "#music", label: "MUSIC" },
  { href: "#bd", label: "Blu-ray" },
  { href: "#special", label: "SPECIAL" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-inner">
        <a className="logo" href="#top" aria-label="SAO Alicization Home">
          <span className="logo-mark">SAO</span>
          <span className="logo-sub">ALICIZATION</span>
        </a>

        <button
          className={`nav-toggle ${open ? "open" : ""}`}
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>

        <nav className={`main-nav ${open ? "open" : ""}`}>
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={close}>{item.label}</a>
              </li>
            ))}
          </ul>
          <div className="nav-social">
            <a href="#" aria-label="Twitter" className="social-icon">𝕏</a>
            <a href="#" aria-label="Instagram" className="social-icon">◎</a>
            <a href="#" aria-label="YouTube" className="social-icon">▶</a>
          </div>
        </nav>
      </div>
    </header>
  );
}
