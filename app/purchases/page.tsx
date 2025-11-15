import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/Hero";
import { Metadata } from "next";
import Cta from "@/components/Cta";
import heroPages from "@/public/data/hero";
import Image from "next/image";
import IntroPurchase from "@/components/Purchases/introPurchase";
import StepPurchase from "@/components/Purchases/stepPurchase";

export const metadata: Metadata = {
  title: "Purchases | SunCore Digital",
  description: "Mine crypto the way nature intended Effortlessly. Sustainably.And built for long-term earnings. WHY SUNCORE Free Energy You get a 20-year right to mine which gives you a 100% free, dependable energy platform to power your mining equipment. This eliminates the primary obstacle to significant crypto mining profitability — energy. Enabling you to wholly ignore fluctuations",
  // other metadata
};

const Purchases = () => {
  const hero = heroPages['purchases'];
  return (
    <>
      <ScrollUp />
      <Hero content={hero} />
      <IntroPurchase />
      <StepPurchase />
      <Cta />
    </>
  );
};

export default Purchases;
