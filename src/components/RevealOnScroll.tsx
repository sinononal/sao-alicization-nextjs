"use client";

import { useEffect } from "react";

const SELECTOR =
  ".section, .news-card, .char-card, .music-card, .onair-card, .special-tile, .staff-table > div";

export default function RevealOnScroll() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(SELECTOR);
    targets.forEach((el) => el.classList.add("reveal"));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach((t) => io.observe(t));

    return () => io.disconnect();
  }, []);

  return null;
}
