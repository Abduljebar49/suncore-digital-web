const AboutIntro = () => {
  return (
    <section id="second-intro" className="py-10">
      <div className="container">
        <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-10">
          <div className="flex-1 relative">
            <p className="md:text-7xl text-5xl text-gray-font mb-4 font-caslon md:text-right text-center">Our mission is simple:</p>
          </div>
          <div className="flex-1 relative">
            <p className="text-5xl text-light-blue mb-4">Make Bitcoin mining sustainable, passive, and profitable — for the next 20 years.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutIntro;