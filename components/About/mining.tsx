"use client";
import Image from "next/image";

const AboutMining = () => {
  return(
    <>
      <section className="bg-sky-blue py-20">
        <div className="container">
          <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4">
            <div className="flex-1 relative">
              <div className="h-auto pr-5">
                <h2 className="md:text-6xl text-5xl text-gray-font font-caslon md:text-left text-center">We don&apos;t just harness the power of the sun</h2>
              </div>
              <div className="relative mt-5 min-h-[350px] flex flex-col">
                  <div className="md:absolute relative top-0 left-0 z-10 mt-5 flex md:w-[900px] md:max-w-[900px] w-full max-w-full flex-col items-center justify-center">
                    <div className="w-full bg-white p-10 rounded-2xl">
                     <h2 className="text-4xl text-light-blue font-black mb-4">We go above and beyond to turn that energy into long-term, effortless value for our clients.</h2>
                     <p className="text-2xl text-gray-dark">From the sun to your wallet, and every step in between — we bring unmatched energy and service to Bitcoin mining. The result? Our clients earn passive Bitcoin income with peace of mind — while we handle the 93-million-mile journey to make it possible:</p>
                    </div>
                  </div>
              </div>
              <div className="my-4">
                <ul className="space-y-2 text-xl text-gray-dark list-disc pl-5">
                  <li>Hardware provisioning</li>
                  <li>Solar energy infrastructure</li>
                  <li>Transparent reporting via our proprietary Guilt™ platform</li>
                  <li>Dedicated, human support every step of the way</li>
                  <li>Equipment insurance and lifecycle upgrades</li>
                </ul>
              </div>
            </div>
            <div className="flex-1 relative">
              <Image
                src="/images/about/section3.png"
                alt="icon"
                width={0}
                height={0}
                sizes="100vw"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AboutMining