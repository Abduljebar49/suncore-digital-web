const IndicativeIntro = () => {
  return(
    <section id="Intro" className="py-10">
      <div className="container">
        <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-10">
          <div className="flex-1 relative">
            <p className="md:text-7xl text-5xl text-blue md:ml-[200px] font-caslon md:text-right text-center">Key Assumptions Behind the Model</p>
          </div>
          <div className="flex-1 relative">
            <p className="text-2xl text-gray-font font-black mb-4">ASIC hardware is the latest generation, provisioned by SunCore 40-month mining cycles with optional profit-based equipment upgrades Fixed management fee percentage Zero energy cost (not discounted — completely free) No BTC-to-fiat conversion assumed (so no taxable events modeled) Rewards accumulate over time in the form of BTC, not USD</p>
            <p className="text-xl text-gray-dark mb-4">Note: Even in times of market downturn, your miner continues operating. This strategy is similar to dollar-cost averaging — acquiring Bitcoin consistently over time regardless of price volatility, which increases upside exposure when markets recover.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default IndicativeIntro;