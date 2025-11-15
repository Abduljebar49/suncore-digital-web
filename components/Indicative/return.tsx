import Image from "next/image";

const IndicativeReturn = () => {
  return(
    <section id="return" className="bg-light-yellow py-10">
      <div className="container">
        <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4">
          
          <div className="flex-1 relative">
            <Image
              src="/images/indicative/work-person.png"
              alt="icon"
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: '100%', height: 'auto' }}
            />
          </div>
          <div className="flex-1 relative">
            <div className="relative mt-5 min-h-[300px] flex flex-col">
                <div className="md:absolute relative top-[35px] right-0 z-10 mt-5 flex md:w-[900px] md:max-w-[900px] w-full max-w-full flex-col items-center justify-center">
                  <div className="w-full bg-white p-10 rounded-2xl">
                    <h2 className="text-4xl text-light-blue font-black mb-4">Want a Personalized Returns Forecast?</h2>
                    <p className="text-2xl text-gray-dark">Talk to a SunCore Liaison to explore your projected mining performance based on your specific goals and starting timeline. We’ll walk you through the numbers and make sure you understand how everything works — no jargon, no pressure.</p>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default IndicativeReturn;