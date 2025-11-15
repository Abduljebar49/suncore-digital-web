import ScrollUp from "@/components/Common/ScrollUp";
import { Metadata } from "next";
import heroPages from "@/public/data/hero";
import Cta from "@/components/Cta";
import Intro from "@/components/Intro";
import intro from "@/public/data/About/intro";
import AboutMining from "@/components/About/mining";
import Hero from "@/components/Hero";
import AboutIntro from "@/components/About/intro";
import AboutWhat from "@/components/About/what";
import AboutPhilosophy from "@/components/About/philosophy";

export const metadata: Metadata = {
  title: "About Page | SunCore Digital",
  description: "Mine crypto the way nature intended Effortlessly. Sustainably.And built for long-term earnings. WHY SUNCORE Free Energy You get a 20-year right to mine which gives you a 100% free, dependable energy platform to power your mining equipment. This eliminates the primary obstacle to significant crypto mining profitability — energy. Enabling you to wholly ignore fluctuations",
  // other metadata
};

const AboutPage = () => {
  const hero = heroPages['about'];
  return (
    <>
      <ScrollUp />
      <Hero content={hero} />
      <Intro intro={intro} />
      <AboutMining />
      <AboutIntro />
      <AboutWhat />
      <AboutPhilosophy />
      <Cta />
    </>
  );
};

export default AboutPage;
