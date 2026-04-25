# SAO Alicization — Next.js Fan Site

Fan-made tribute site for **Sword Art Online: Alicization — War of Underworld**, rebuilt with the **Next.js 16 App Router**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Stack

- **Next.js 16** — App Router, React Server Components by default
- **React 19** — Concurrent features, modern hooks
- **TypeScript 5**
- **Tailwind CSS v4** — `@import "tailwindcss"` + `@theme inline`
- **next/font/google** — Cinzel, Orbitron, Noto Sans JP
- **No external UI library, no JS dependencies beyond React** — ~100% custom CSS

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout, fonts, metadata
│   ├── page.tsx         # Home page (composes section components)
│   └── globals.css      # SAO theme, animations, responsive rules
└── components/
    ├── SiteHeader.tsx       # 'use client' — sticky nav, mobile toggle
    ├── Hero.tsx             # 'use client' — particle background
    ├── News.tsx             # server
    ├── Story.tsx            # server
    ├── Character.tsx        # server
    ├── OnAir.tsx            # server
    ├── Staff.tsx            # server
    ├── Music.tsx            # server
    ├── BluRay.tsx           # server
    ├── Special.tsx          # server
    ├── SiteFooter.tsx       # server
    ├── BackToTop.tsx        # 'use client' — scroll position
    └── RevealOnScroll.tsx   # 'use client' — IntersectionObserver fade-in
```

Most sections render entirely on the server. Only the four pieces that need
browser APIs (sticky-state header, particle generator, scroll position, and the
IntersectionObserver reveal effect) are marked `"use client"`.

## Development

```bash
npm install   # already installed by create-next-app
npm run dev   # http://localhost:3000
npm run build # production build
npm start     # serve production build
npm run lint
```

## Disclaimer

Non-commercial fan project for educational and demonstration purposes only.
All names, characters, and trademarks are the property of their respective owners.

> Original work © Reki Kawahara / KADOKAWA / SAO-A Project
