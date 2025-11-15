"use client";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <footer
        className="wow fadeInUp bg-gray-dark relative z-10 pt-16 md:pt-20 lg:pt-24"
        data-wow-delay=".1s"
      >
        <div className="container">
          <div className="flex flex-wrap items-center justify-between">
            <div className="w-full px-4 md:w-1/2 lg:w-4/12 xl:w-5/12">
              <div className="mb-12 max-w-[360px] lg:mb-16">
                <Link href="/" className="mb-8 inline-block">
                  <Image
                    src="/images/logo/logo-white.svg"
                    alt="logo"
                    className="w-full dark:hidden"
                    width={140}
                    height={30}
                  />
                </Link>
                <p className="xl:ml-24 mb-9 text-lg leading-relaxed text-body-color">
                  24 Mercer Street<br />
                  4th Floor<br />
                  New York, NY 10013<br />
                  555.123.4567<br />
                  info@suncoredigital.com<br />
                  suncoredigital.com
                </p>
              </div>
            </div>

            <div className="w-full px-4 md:w-1/2 lg:w-4/12 xl:w-3/12">
              <div className="mb-12 lg:mb-16">
                <ul>
                  <li>
                    <a
                      href="/about"
                      className="mb-4 inline-block text-lg text-body-color duration-300 hover:text-primary dark:hover:text-primary"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="/howitworks"
                      className="dark:text-body-color-dark mb-4 inline-block text-lg text-body-color duration-300 hover:text-primary dark:hover:text-primary"
                    >
                      How it works
                    </a>
                  </li>
                  <li>
                    <a
                      href="/indicative"
                      className="dark:text-body-color-dark mb-4 inline-block text-lg text-body-color duration-300 hover:text-primary dark:hover:text-primary"
                    >
                      Indicative Returns
                    </a>
                  </li>
                  <li>
                    <a
                      href="/faqs"
                      className="dark:text-body-color-dark mb-4 inline-block text-lg text-body-color duration-300 hover:text-primary dark:hover:text-primary"
                    >
                      FAQs
                    </a>
                  </li>
                  <li>
                    <a
                      href="/careers"
                      className="dark:text-body-color-dark mb-4 inline-block text-lg text-body-color duration-300 hover:text-primary dark:hover:text-primary"
                    >
                      Careers
                    </a>
                  </li>
                </ul>
                <hr className="border-white mb-4 w-4/5" />
                <ul>
                  <li>
                    <a
                      href="/purchases"
                      className="dark:text-body-color-dark mb-4 inline-block text-lg text-body-color duration-300 hover:text-primary dark:hover:text-primary"
                    >
                      Begin
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://suncore-clients-dashboard.137.184.245.45.nip.io"
                      target="_blank"
                      className="dark:text-body-color-dark mb-4 inline-block text-lg text-body-color duration-300 hover:text-primary dark:hover:text-primary"
                    >
                      Client Login
                    </a>
                  </li>
                  
                </ul>
              </div>
            </div>
          </div>

          <div className="py-8">
            <p className="text-center text-base text-body-color dark:text-white">
              <a href="https://suncoredigital.com/" rel="nofollow noopener">
                ® 2025 SunCore Digital LLC
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
