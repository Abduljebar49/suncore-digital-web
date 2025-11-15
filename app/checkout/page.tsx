'use client';

import { useSearchParams } from 'next/navigation';
import products from '@/public/data/Product/data';
import ScrollUp from '@/components/Common/ScrollUp';
import Breadcrumb from '@/components/Common/Breadcrumb';
import Cta from '@/components/Cta';


const getProductById = (id: string) => {
  return products.find((p) => p.id === parseInt(id));
}

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('id');

  if (!productId) {
    return <p className="p-4">No product selected for checkout.</p>;
  }

  const product = getProductById(productId);

  if (!product) {
    return <p className="p-4">No product selected for checkout.</p>;
  }

  return (
    <>
      <ScrollUp />
      <Breadcrumb
        pageName="Checkout Page"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. In varius eros eget sapien consectetur ultrices. Ut quis dapibus libero."
      />
      
      <Cta />
    </>
  );
}