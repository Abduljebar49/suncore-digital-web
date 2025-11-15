import Image from "next/image"

const IndicativeChart = () => {
  return(
    <section id="chart" className="bg-dark py-28">
      <div className="container">
        <div className="flex flex-col max-w-full md:mx-auto mb-10 text-center">
          <h2 className="md:text-7xl text-5xl mb-4 text-white font-caslon">Explore our real-time model </h2>
          <p className="text-2xl mb-4 text-white">Powered by Bitmain and other live data sources</p>
          <div className="rounded-full text-center">
            <Image
              src="/images/indicative/Art-4.png"
              alt="icon"
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: '100%', height: 'auto' }}
            />

          </div>
          <p className="text-4xl m-4 font-black text-white">SHOWING</p>
          <p className="text-2xl m-4 font-black text-white">Upper / Average / Lower Bound Projections | Monthly and cumulative BTC yield | After-fee, after-upgrade net profitability | ROI timeline and breakeven point</p>
          <p className="text-xl m-4 text-white">All figures are pro forma and update automatically based on current network data. This isn’t guesswork — it’s modeled using live blockchain mining metrics and actual hardware performance.</p>
        </div>
      </div>
    </section>
  )
}

export default IndicativeChart;