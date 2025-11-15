import ScrollUp from "@/components/Common/ScrollUp";
import { Metadata } from "next";
import heroPages from "@/public/data/hero";
import Cta from "@/components/Cta";
import Intro from "@/components/Intro";
import intro from "@/public/data/About/intro";
import Hero from "@/components/Hero";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Careers | SunCore Digital",
  description: "Mine crypto the way nature intended Effortlessly. Sustainably.And built for long-term earnings. WHY SUNCORE Free Energy You get a 20-year right to mine which gives you a 100% free, dependable energy platform to power your mining equipment. This eliminates the primary obstacle to significant crypto mining profitability — energy. Enabling you to wholly ignore fluctuations",
  // other metadata
};

const CareersPage = () => {
  const hero = heroPages['careers'];
  return (
    <>
      <ScrollUp />
      <Hero content={hero} />
      {/* <Intro intro={intro} /> */}
      {/* <AboutMining />
      <AboutIntro />
      <AboutWhat />
      <AboutPhilosophy /> */}
      <section id="feature" className="py-10">
        <div className="container">
          <div className="bg-light-yellow rounded-3xl p-12 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4">
            <div className="flex-1 relative">
              <Image
                src="/images/careers/careers_img.png"
                alt="icon"
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
            <div className="flex-1 relative">
              <div className="relative mt-5 min-h-[410px] flex flex-col">
                  <div className="md:absolute relative md:top-[150px] top-0 right-0 z-10 mt-5 flex md:w-[900px] md:max-w-[900px] w-full max-w-full flex-col items-center justify-center">
                    <div className="w-full bg-white p-10 rounded-2xl">
                      <h2 className="text-4xl text-light-blue font-black mb-4">We're hiring</h2>
                      <p className="text-2xl text-gray-dark">SunCore Digital is growing fast — and we're always on the lookout for engineers, operations pros, sales liaisons, and passionate minds who want to help reshape the future of Bitcoin infrastructure.</p>
                    </div>
                  </div>
              </div>
              <div className="my-4 pl-4">
                <p className="text-2xl text-gray-dark list-disc pb-4">We offer:</p>
                <ul className="space-y-2 text-xl text-gray-dark list-disc pl-5">
                  <li>Remote-friendly opportunities</li>
                  <li>Flexible work environments</li>
                  <li>Competitive pay and equity packages</li>
                  <li>A high-impact team with low ego and high standards</li>
                  <li>The chance to work on something that actually matters</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="intro" className="py-4">
        <div className="container">
          <div className="py-4 max-w-full md:mx-auto mx-4 relative">
            <p className="text-7xl text-gray-font font-caslon font-medium mb-4">Current openings at SunCore</p>
          </div>
        </div>
      </section>
      <section id="alert" className="py-4">
        <div className="container">
          <div className="bg-gray-shadow rounded-3xl p-12 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4">
            <div className="rounded-full mb-4">
              <Image
                src="/images/icons/alert-bell.png"
                alt="magnify-hover"
                width={45}
                height={58}
              />
            </div>
            <div>
              <h2 className="text-3xl text-gray-dark font-black mb-2">Create a Job Alert</h2>
              <p className="text-xl text-gray-dark mb-4">Have opportunities at SunCore Digital sent directly to your inbox.</p>
              <Link
                href="/"
                className="text-lg text-primary font-black hover:underline underline-offset-8"
              >
                Create Alert
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section id="list" className="py-4">
        <div className="container">
          <div className="border border-blue rounded-3xl p-12 max-w-full mx-4">
            <div className="w-full">
              <div className="relative">
                <h2 className="md:text-5xl text-2xl text-primary font-black mb-4">Sales</h2>
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Sales Liasion (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Sales Liasion (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Sales Liasion (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Sales Liasion (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
            </div>
            <div className="w-full">
              <div className="relative">
                <h2 className="md:text-5xl text-2xl text-primary font-black mb-4">Engineering/Technology</h2>
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Senior Software Engineer (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Senior Software Engineer (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Senior Software Engineer (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Senior Software Engineer (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
            </div>
            <div className="w-full">
              <div className="relative">
                <h2 className="md:text-5xl text-2xl text-primary font-black mb-4">Field Operations</h2>
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Field Operations Manager (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Field Operations Manager (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Field Operations Manager (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
              <div className="relative py-4">
                <Link
                    href="/"
                    className="text-2xl font-caslon text-gray-font hover:underline underline-offset-8"
                  >
                  Field Operations Manager (State)
                </Link>
                <p className="text-md mb-2">In Office</p>
                <hr className="w-full border-gray-font" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CareersPage;
