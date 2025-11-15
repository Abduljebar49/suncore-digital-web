import Link from "next/link";

const PricingBox = (props: {
  id: string;
  price: number;
  packageName: string;
  subtitle: string;
}) => {
  
  const { id, price, packageName, subtitle } = props;
  const formatPrice = (price, locale = 'en-US', currency = 'USD') => {
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
    return formatter.format(price);
  };

  return (
    <div className="w-full">
      <div
        className="wow fadeInUp shadow-three dark:bg-gray-dark dark:shadow-two dark:hover:shadow-gray-dark relative z-10 rounded-sm bg-white px-8 py-10 hover:shadow-one"
        data-wow-delay=".1s"
      >
        <div className="items-center justify-between">
          <h3 className="price mb-2 text-3xl font-bold text-black dark:text-white">
            {formatPrice(price)}
          </h3>
          <h4 className="mb-2 text-xl font-bold text-dark dark:text-white">
            {packageName}
          </h4>
        </div>
        <p className="mb-7 text-base text-gray-font">{subtitle}</p>
        <div className="mb-8 border-b border-gray-dark border-opacity-10 pb-8 dark:border-white dark:border-opacity-10">
          {/* <Link className="flex w-full items-center justify-center rounded-sm bg-primary p-3 text-base font-semibold text-white transition duration-300 ease-in-out hover:bg-opacity-80 hover:shadow-signUp">
            Start Free Trial
          </button> */}
          <Link
            href={{
              pathname: '/checkout',
              query: { id: id },
            }}
            className="rounded-xl bg-primary px-4 py-4 text-xl font-black text-white flex text-center justify-center hover:bg-light-blue mb-4"
          >Proceed to Checkout</Link>
          <Link
            href={`/products/${id}`}
            className="rounded-xl bg-primary px-4 py-4 text-xl font-black text-white flex text-center justify-center hover:bg-light-blue"
          >View</Link>
        </div>
      </div>
    </div>
  );
};

export default PricingBox;
