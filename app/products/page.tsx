import ScrollUp from "@/components/Common/ScrollUp";
import { Metadata } from "next";
import Cta from "@/components/Cta";
import products from "@/public/data/Product/data"
import Breadcrumb from "@/components/Common/Breadcrumb";
import Pricing from "@/components/Pricing";

export const metadata: Metadata = {
  title: "Product | SunCore Digital LLC ™",
  description: "Mine crypto the way nature intended Effortlessly. Sustainably.And built for long-term earnings. WHY SUNCORE Free Energy You get a 20-year right to mine which gives you a 100% free, dependable energy platform to power your mining equipment. This eliminates the primary obstacle to significant crypto mining profitability — energy. Enabling you to wholly ignore fluctuations",
  // other metadata
};

const ProductsPage = () => {
  return (
    <>
      <ScrollUp />
      <Breadcrumb
        pageName="Product Page"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. In varius eros eget sapien consectetur ultrices. Ut quis dapibus libero."
      />
      {/* <Intro intro={intro} /> */}
      <Pricing products={products} />
      <Cta />
    </>
  );
};

export default ProductsPage;