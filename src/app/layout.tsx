import type { Metadata } from "next";
import { Cinzel, Orbitron, Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  display: "swap",
});

const notoJp = Noto_Sans_JP({
  variable: "--font-jp",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sword Art Online: Alicization | Official Fan Site",
  description:
    "Fan-made tribute site for Sword Art Online: Alicization — War of Underworld. Story, characters, staff, music, and more.",
  openGraph: {
    title: "Sword Art Online: Alicization",
    description: "The final hope was entrusted to him — and the hero takes up his sword.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${orbitron.variable} ${notoJp.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
