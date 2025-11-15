import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/Hero";
import { Metadata } from "next";
import Cta from "@/components/Cta";
import Intro from "@/components/Intro";
import intro from "@/public/data/Indicative/intro"; 
import Image from "next/image";
import heroPages from "@/public/data/hero";
import IndicativeChart from "@/components/Indicative/chart";
import IndicativeImpact from "@/components/Indicative/impact";
import IndicativeIntro from "@/components/Indicative/intro";
import IndicativeReturn from "@/components/Indicative/return";
import IndicativeInfo from "@/components/Indicative/info";

export const metadata: Metadata = {
  title: "Indicative Returns | SunCore Digital",
  description: "Mine crypto the way nature intended Effortlessly. Sustainably.And built for long-term earnings. WHY SUNCORE Free Energy You get a 20-year right to mine which gives you a 100% free, dependable energy platform to power your mining equipment. This eliminates the primary obstacle to significant crypto mining profitability — energy. Enabling you to wholly ignore fluctuations",
  // other metadata
};

const IndicativePage = () => {
  const hero = heroPages['indicative'];
  return (
    <>
      <ScrollUp />
      <Hero content={hero} />
      <Intro intro={intro} />
      <IndicativeChart />
      <IndicativeImpact />
      <IndicativeIntro />
      <IndicativeReturn />
      <IndicativeInfo />
      <Cta />
    </>
  );
};

export default IndicativePage;
