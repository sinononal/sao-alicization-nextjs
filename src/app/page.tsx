import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import News from "@/components/News";
import Story from "@/components/Story";
import Character from "@/components/Character";
import OnAir from "@/components/OnAir";
import Staff from "@/components/Staff";
import Music from "@/components/Music";
import BluRay from "@/components/BluRay";
import Special from "@/components/Special";
import SiteFooter from "@/components/SiteFooter";
import BackToTop from "@/components/BackToTop";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <News />
        <Story />
        <Character />
        <OnAir />
        <Staff />
        <Music />
        <BluRay />
        <Special />
      </main>
      <SiteFooter />
      <BackToTop />
      <RevealOnScroll />
    </>
  );
}
