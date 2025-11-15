import ScrollUp from "@/components/Common/ScrollUp";
import Hero from "@/components/Hero";
import { Metadata } from "next";
import Cta from "@/components/Cta";
import heroPages from "@/public/data/hero";
import Intro from "@/components/Intro";
import intro from "@/public/data/ClientService/intro"

export const metadata: Metadata = {
  title: "Client Service | SunCore Digital LLC",
  description: "Mine crypto the way nature intended Effortlessly. Sustainably.And built for long-term earnings. WHY SUNCORE Free Energy You get a 20-year right to mine which gives you a 100% free, dependable energy platform to power your mining equipment. This eliminates the primary obstacle to significant crypto mining profitability — energy. Enabling you to wholly ignore fluctuations",
  // other metadata
};

const ClientServicePage = () => {
  const hero = heroPages['clientService'];
  return (
    <>
      <ScrollUp />
      <Hero content={hero} />
      <Intro intro={intro} />
      <Cta />
    </>
  );
};

export default ClientServicePage;