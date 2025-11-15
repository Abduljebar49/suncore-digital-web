import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/Hero";
import { Metadata } from "next";
import Cta from "@/components/Cta";
import heroPages from "@/public/data/hero";
import faqsItem from "@/public/data/Faqs/item";
import IntroFaq from "@/components/Faqs/introFaq";
import ItemFaq from "@/components/Faqs/itemFaq";

export const metadata: Metadata = {
  title: "FAQs | SunCore Digital",
  description: "Mine crypto the way nature intended Effortlessly. Sustainably.And built for long-term earnings. WHY SUNCORE Free Energy You get a 20-year right to mine which gives you a 100% free, dependable energy platform to power your mining equipment. This eliminates the primary obstacle to significant crypto mining profitability — energy. Enabling you to wholly ignore fluctuations",
  // other metadata
};

const FaqPage = () => {
  const hero = heroPages['faqs'];
  return (
    <>
      <ScrollUp />
      <Hero content={hero} />
      <IntroFaq />
      <ItemFaq items={faqsItem} />
      <Cta />
    </>
  );
};

export default FaqPage;