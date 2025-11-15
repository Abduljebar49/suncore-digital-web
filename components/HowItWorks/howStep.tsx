import HowArrow from "./howArrow";

const HowStep = () => {
  return(
    <section id="howstep" className="pb-2">
      <div className="container">
        <div className="flex flex-col max-w-full md:mx-auto mb-10">
          <h2 className="md:text-6xl text-4xl md:text-left text-center mb-4 text-light-blue font-caslon">Here’s how it works:</h2>
        </div>
        <div className="flex flex-col md:flex-row md:flex-row items-stretch rounded-2xl p-8 bg-sky-blue">
          <div className="w-full md:w-[30%] bg-blue-200 p-4">
            <div className="py-4 h-full flex flex-col md:flex-row max-w-full md:mx-auto mx-4 relative">
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <h2 className="text-7xl font-black md:-rotate-90 md:origin-center text-gray-font">STEP</h2>
              </div>
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <p className="text-9xl font-black text-gray-font">01</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <div className="w-[0.5px] h-[80%] mx-2 bg-black" />
          </div>
          <div className="w-full md:w-[70%] py-4 px-12">
            <h2 className="text-2xl font-black mb-4 text-light-blue">We Provision the Latest ASIC Miner</h2>
            <p className="text-lg font-gray-dark">When you begin with SunCore, you're not picking from outdated hardware or guessing which machine to use. Every client is provisioned with a next-generation, ultra-high-performance ASIC —  hand-selected by our experts for long-term profitability. Your bundle includes everything: the ASIC, a set number of 550-watt solar panels with ground mounts, energy infrastructure and storage, the right to mine for the duration of your contract, a secure mining environment, comprehensive insurance, equipment cooling and power — all supported by a dedicated Client Experience Liaison.</p>
          </div>
        </div>
        <HowArrow />
        <div className="flex flex-col md:flex-row md:flex-row items-stretch rounded-2xl p-8 bg-sky-blue">
          <div className="w-full md:w-[30%] bg-blue-200 p-4">
            <div className="py-4 h-full flex flex-col md:flex-row max-w-full md:mx-auto mx-4 relative">
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <h2 className="text-7xl font-black md:-rotate-90 md:origin-center text-gray-font">STEP</h2>
              </div>
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <p className="text-9xl font-black text-gray-font">02</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <div className="w-[0.5px] h-[80%] mx-2 bg-black" />
          </div>
          <div className="w-full md:w-[70%] py-4 px-12">
            <h2 className="text-3xl font-black mb-4 text-light-blue">Choose Your Payment Method</h2>
            <p className="text-lg font-gray-dark">Founding Client Bundles, which include a 20-year right to mine with no associated energy costs, start at USD $72,500. We accept several easy and flexible payment methods:</p>
            <ul className="space-y-2 text-lg font-gray-dark list-disc pl-5">
              <li>Bank wire</li>
              <li>Credit card (via Stripe)</li>
              <li>Apple Pay / Google Pay</li>
              <li>BitPay (for crypto payment without triggering a taxable event)</li>
            </ul>
            <p><strong>Coming soon:</strong> We're integrating DeFi-powered financing through one of our partners — helping approved clients spread the upfront cost of their SunCore bundle across the early years of their relationship with us. It’s designed to make getting started easier, while still enabling clients to earn full Bitcoin rewards from day one.</p>
          </div>
        </div>
        <HowArrow />
        <div className="flex flex-col md:flex-row md:flex-row items-stretch rounded-2xl p-8 bg-sky-blue">
          <div className="w-full md:w-[30%] bg-blue-200 p-4">
            <div className="py-4 h-full flex flex-col md:flex-row max-w-full md:mx-auto mx-4 relative">
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <h2 className="text-7xl font-black md:-rotate-90 md:origin-center text-gray-font">STEP</h2>
              </div>
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <p className="text-9xl font-black text-gray-font">03</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <div className="w-[0.5px] h-[80%] mx-2 bg-black" />
          </div>
          <div className="w-full md:w-[70%] py-4 px-12">
            <h2 className="text-3xl font-black mb-4 text-light-blue">Complete Your Secure Onboarding</h2>
            <p className="text-lg font-gray-dark">We keep things simple, secure, and compliant. To help you get started, we’ll walk you through a short step-by-step process:</p>
            <ul className="space-y-2 text-lg font-gray-dark list-disc pl-5">
              <li>Provide personal info securely</li>
              <li>Complete biometric identity check</li>
              <li>Get screened via iDenfy against international AML/KYC databases</li>
            </ul>
            <p><strong>Or, you can speak with a SunCore Liaison for personalized guidance.</strong> All onboarding is encrypted and flows through a robust infrastructure designed to ensure safety for both clients and SunCore.</p>
          </div>
        </div>
        <HowArrow />
        <div className="flex flex-col md:flex-row md:flex-row items-stretch rounded-2xl p-8 bg-sky-blue">
          <div className="w-full md:w-[30%] bg-blue-200 p-4">
            <div className="py-4 h-full flex flex-col md:flex-row max-w-full md:mx-auto mx-4 relative">
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <h2 className="text-7xl font-black md:-rotate-90 md:origin-center text-gray-font">STEP</h2>
              </div>
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <p className="text-9xl font-black text-gray-font">04</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <div className="w-[0.5px] h-[80%] mx-2 bg-black" />
          </div>
          <div className="w-full md:w-[70%] py-4 px-12">
            <h2 className="text-3xl font-black mb-4 text-light-blue">We Deploy Your Rig & Infrastructure</h2>
            <p className="text-lg font-gray-dark">Your mining operation is set up at our secure solar facility — you never touch the hardware. Our team handles everything:</p>
            <ul className="space-y-2 text-lg font-gray-dark list-disc pl-5">
              <li>ASIC miner sourced and deployed</li>
              <li>Energy infrastructure provisioned</li>
              <li>System integrated into our monitoring platform</li>
            </ul>
          </div>
        </div>
        <HowArrow />
        <div className="flex flex-col md:flex-row md:flex-row items-stretch rounded-2xl p-8 bg-sky-blue">
          <div className="w-full md:w-[30%] bg-blue-200 p-4">
            <div className="py-4 h-full flex flex-col md:flex-row max-w-full md:mx-auto mx-4 relative">
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <h2 className="text-7xl font-black md:-rotate-90 md:origin-center text-gray-font">STEP</h2>
              </div>
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <p className="text-9xl font-black text-gray-font">05</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <div className="w-[0.5px] h-[80%] mx-2 bg-black" />
          </div>
          <div className="w-full md:w-[70%] py-4 px-12">
            <h2 className="text-3xl font-black mb-4 text-light-blue">Start Earning Bitcoin</h2>
            <p className="text-lg font-gray-dark">Your mining operation is set up at our secure solar facility — you never touch the hardware. Our team handles everything:</p>
            <ul className="space-y-2 text-lg font-gray-dark list-disc pl-5">
              <li>Your rig mines Bitcoin 24/7</li>
              <li>Mined BTC is automatically deposited into your wallet of choice (net of	management fees)</li>
              <li>You can track performance and earnings in real-time via your SunCore client dashboard or on the SunCore Digital app</li>
            </ul>
          </div>
        </div>
        <HowArrow />
        <div className="flex flex-col md:flex-row md:flex-row items-stretch rounded-2xl p-8 bg-sky-blue">
          <div className="w-full md:w-[30%] bg-blue-200 p-4">
            <div className="py-4 h-full flex flex-col md:flex-row max-w-full md:mx-auto mx-4 relative">
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <h2 className="text-7xl font-black md:-rotate-90 md:origin-center text-gray-font">STEP</h2>
              </div>
              <div className="flex-1 flex items-center md:justify-between justify-center">
                <p className="text-9xl font-black text-gray-font">06</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <div className="w-[0.5px] h-[80%] mx-2 bg-black" />
          </div>
          <div className="w-full md:w-[70%] py-4 px-12">
            <h2 className="text-3xl font-black mb-4 text-light-blue">Optional: Cashless Upgrades </h2>
            <p className="text-lg font-gray-dark">Each mining rig has a lifecycle. After 40 months:</p>
            <ul className="space-y-2 text-lg font-gray-dark list-disc pl-5">
              <li>We automatically upgrade your ASIC to the latest high-performance model</li>
              <li>A portion of your final year’s profits is applied toward the pgrade</li>
              <li>No out-of-pocket cost required</li>
              <li>Solar infrastructure remains active for the full 20-year agreement</li>
              <li>This keeps your earnings optimized and competitive long-term.</li>
            </ul>
          </div>
        </div>
        <HowArrow />
      </div>
    </section>
  )
}

export default HowStep