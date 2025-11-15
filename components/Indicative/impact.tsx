const IndicativeImpact = () => {
  return(
    <section id="impact" className="bg-sky-blue py-28">
      <div className="container">
        <div className="flex flex-col max-w-full md:mx-auto mb-10 px-10 text-center">
          <h2 className="md:text-6xl text-5xl mb-4 text-gray-font font-caslon">What Impacts Your Returns?</h2>
          <p className="text-xl font-black mb-4 text-light-blue md:text-left text-center md:px-12">Mining rewards vary — they depend on several dynamic factors, including</p>
          <div className="flex flex-wrap -m-2 my-4 mx-16 text-left">
            <div className="md:w-1/2 w-full p-2">
              <ul className="space-y-2 text-xl text-gray-dark list-disc pl-5">
                <li>Current Bitcoin price</li>
                <li>Block rewards and halving cycles</li>
                <li>Network mining difficulty (which increases over time)</li>
                <li>ASIC performance (hash rate + efficiency)</li>
              </ul>
            </div>
            <div className="md:w-1/2 w-full p-2">
              <ul className="space-y-2 text-xl text-gray-dark list-disc pl-5">
                <li>Upgrade frequency (every 40 months)</li>
                <li>Management fees (pre-calculated and baked in)</li>
                <li>Energy costs ($0 with SunCore)</li>
              </ul>
              
            </div>
          </div>
          <p className="text-lg py-12 text-gray-dark">Unlike other providers, our energy pipeline is locked in for 20 years — at no cost to you. This provides a stable, scalable, and energy-efficient foundation for your long-term returns.</p>
        </div>
      </div>
    </section>
  )
}

export default IndicativeImpact;