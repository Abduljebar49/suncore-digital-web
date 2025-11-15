import CallToAction from "../Common/CallToAction";

const Cta = () => {
  return (
    <section
      id="cta"
      className="border-b border-line-light bg-gradient-to-b from-gray-shadow from-0% via-gray-shade via-30% to-gray-dark to-100% py-16 md:py-20 lg:py-28"
    >
      <div className="container">
        <div className="rounded-3xl p-12 bg-white flex flex-col max-w-full mx-auto relative mb-4">
          <div className="w-full px-4">
            <div
                className="wow fadeInUp mx-auto max-w-full text-center"
                data-wow-delay=".2s"
              >
              <h2 className="md:text-5xl text-4xl mb-10 text-light-blue font-gibson">Ready to mine the way nature intended?</h2>
              <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                <CallToAction label="Start Self-Guided Purchase" action="#" />
                <CallToAction label="Speak with an Ambassador" action="#" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;