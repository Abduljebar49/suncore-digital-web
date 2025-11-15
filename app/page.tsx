import ScrollUp from "@/components/Common/ScrollUp";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import { Metadata } from "next";
import Cta from "@/components/Cta";
import heroPages from "@/public/data/hero";
import intro from "@/public/data/Home/intro"; 
import features from "@/public/data/Home/features"; 
import Intro from "@/components/Intro";


export const metadata: Metadata = {
  title: "SunCore Digital LLC ™",
  description: "Mine crypto the way nature intended Effortlessly. Sustainably.And built for long-term earnings. WHY SUNCORE Free Energy You get a 20-year right to mine which gives you a 100% free, dependable energy platform to power your mining equipment. This eliminates the primary obstacle to significant crypto mining profitability — energy. Enabling you to wholly ignore fluctuations",
  // other metadata
};

export default function Home() {
  const hero = heroPages['home'];
  return (
    <>
      <ScrollUp />
      <Hero content={hero} />
      <Intro intro={intro} />
      <Features features={features} />
      <Cta />
    </>
  );
}
