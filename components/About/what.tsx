import Image from "next/image";

const AboutWhat = () => {
  return (
    <section id="what" className="bg-light-blue py-28">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="w-full lg:w-2/3 p-4">
            <h2 className="md:text-7xl text-5xl text-gray-dark mb-4 font-caslon">What Makes Us Different</h2>
            <p className="text-4xl text-gray-dark mb-4 font-black">This isn't DIY mining. It's done-for-you, done right</p>
            <p className="text-xl text-gray-dark">We combine elite infrastructure, full-service operations, and real human support to deliver a mining experience that’s as powerful as it is effortless. This includes:</p>
            <div className="flex flex-wrap -m-2 my-4">
              <div className="md:w-1/2 w-full p-2">
                <div className="bg-blue-box rounded-2xl p-8 h-full">
                  <div className="rounded-full mb-4">
                    <Image
                      src="/images/icons/Energy-Icon.png"
                      alt="icon"
                      width={75}
                      height={75}
                      className="inline"
                    />
        
                  </div>
                  <p className="text-xl text-gray-dark"><strong>20-year zero-cost solar energy pipeline —</strong> locked in and scalable</p>
                </div>
              </div>
              <div className="md:w-1/2 w-full p-2">
                <div className="bg-blue-box rounded-2xl p-8 h-full">
                  <div className="rounded-full mb-4">
                    <Image
                      src="/images/icons/human-female.png"
                      alt="icon"
                      width={75}
                      height={75}
                      className="inline"
                    />
        
                  </div>
                  <p className="text-xl text-gray-dark"><strong>Human-first relationships — </strong>every client is assigned a personal liaison</p>
                </div>
              </div>
              <div className="md:w-1/2 w-full p-2">
                <div className="bg-blue-box rounded-2xl p-8 h-full">
                  <div className="rounded-full mb-4">
                    <Image
                      src="/images/icons/Lock-Icon.png"
                      alt="icon"
                      width={75}
                      height={75}
                      className="inline"
                    />
        
                  </div>
                  <p className="text-xl text-gray-dark"><strong>Security-first platform — </strong>AES-256 encrypted dashboard, proprietary Guilt™ accounting system, and CPA-audited reporting</p>
                </div>
              </div>
              <div className="md:w-1/2 w-full p-2">
                <div className="bg-blue-box rounded-2xl p-8 h-full">
                  <div className="rounded-full mb-4">
                    <Image
                      src="/images/icons/Chart-Icon.png"
                      alt="icon"
                      width={75}
                      height={75}
                      className="inline"
                    />
        
                  </div>
                  <p className="text-xl text-gray-dark"><strong>Consistent, long-term returns — </strong>backed by smart technology and smarter infrastructure</p>
                </div>
              </div>
              <div className="md:w-1/2 w-full p-2">
                <div className="bg-blue-box rounded-2xl p-8 h-full">
                  <div className="rounded-full mb-4">
                    <Image
                      src="/images/icons/ASIC-Icon.png"
                      alt="icon"
                      width={75}
                      height={75}
                      className="inline"
                    />
        
                  </div>
                  <p className="text-xl text-gray-dark"><strong>Fully managed operations — </strong>you never need to touch any hardware</p>
                </div>
              </div>
              <div className="md:w-1/2 w-full p-2">
                <div className="bg-blue-box rounded-2xl p-8 h-full">
                  <div className="rounded-full mb-4">
                    <Image
                      src="/images/icons/Earth-icon.png"
                      alt="icon"
                      width={75}
                      height={75}
                      className="inline"
                    />
        
                  </div>
                  <p className="text-xl text-gray-dark"><strong>Sustainability that’s real — </strong>we don’t rent clean energy; we generate it ourselves</p>
                </div>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/3 bg-blue-500 text-white p-4">
            <div className="rounded-full mb-4">
              <Image
                src="/images/about/Art1.png"
                alt="icon"
                width={494}
                height={363}
                className="inline"
              />
  
            </div>
            <div className="rounded-full mb-4">
              <Image
                src="/images/about/Art2.png"
                alt="icon"
                width={494}
                height={363}
                className="inline"
              />
  
            </div>
            <div className="rounded-full mb-4">
              <Image
                src="/images/about/Art3.png"
                alt="icon"
                width={494}
                height={363}
                className="inline"
              />
  
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutWhat;