import IconHover from "./IconHover";

const AboutPhilosophy = () => {
  return (
    <section id="Intro" className="py-10">
      <div className="container">
        <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-10">
          <div className="flex-1 relative">
            <h2 className="md:text-7xl text-5xl text-gray-font mb-4 font-caslon">Our Philosophy & Values</h2>
            <p className="text-3xl text-light-blue font-black mb-4">We're builders, not speculators.</p>
            <p className="text-xl text-gray-dark mb-4">We believe in long-term systems, responsible innovation, and helping clients grow passive Bitcoin holdings over time — like a well-managed investment portfolio, not a gamble. Hence, our values:</p>
          </div>
          <div className="flex-1 relative">
            <div className="group bg-sky-blue hover:bg-white hover:shadow-md rounded-2xl p-5 flex items-center space-x-6 mb-4 cursor-pointer">
              <div className="rounded-full mb-4">
                <IconHover icon="magnify" />
    
              </div>
              <div>
                <h2 className="text-3xl text-gray-dark font-black mb-4">Integrity.</h2>
                <p className="text-xl text-gray-dark">Transparency is built into every process.</p>
              </div>
            </div>
            <div className="group bg-sky-blue hover:bg-white hover:shadow-md rounded-2xl p-5 flex items-center space-x-6 mb-4 cursor-pointer">
              <div className="rounded-full mb-4">
                <IconHover icon="resilience" />
    
              </div>
              <div>
                <h2 className="text-3xl text-gray-dark font-black mb-4">Resilience.</h2>
                <p className="text-xl text-gray-dark">Our systems are durable, and so is our mission.</p>
              </div>
            </div>
            <div className="group bg-sky-blue hover:bg-white hover:shadow-md rounded-2xl p-5 flex items-center space-x-6 mb-4 cursor-pointer">
              <div className="rounded-full mb-4">
                <IconHover icon="checkmark" />
    
              </div>
              <div>
                <h2 className="text-3xl text-gray-dark font-black mb-4">Excellence.</h2>
                <p className="text-xl text-gray-dark">No shortcuts. No second-best hardware. No excuses.</p>
              </div>
            </div>
            <div className="group bg-sky-blue hover:bg-white hover:shadow-md rounded-2xl p-5 flex items-center space-x-6 mb-4 cursor-pointer">
              <div className="rounded-full mb-4">
                <IconHover icon="solar" />
    
              </div>
              <div>
                <h2 className="text-3xl text-gray-dark font-black mb-4">Stewardship.</h2>
                <p className="text-xl text-gray-dark">We manage solar energy like a resource, not a commodity.</p>
              </div>
            </div>

            <div className="group bg-sky-blue hover:bg-white hover:shadow-md rounded-2xl p-5 flex items-center space-x-6 mb-4 cursor-pointer">
              <div className="rounded-full mb-4">
                <IconHover icon="simply" />
    
              </div>
              <div>
                <h2 className="text-3xl text-gray-dark font-black mb-4">Simplicity.</h2>
                <p className="text-xl text-gray-dark">Mining shouldn't be hard. We make it turnkey.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPhilosophy;