import IntroSection from "./introSection";

const Intro = ({ intro }) => {
  return (
    <>
      <section id="Intro" className="py-10">
        <div className="container">
          <div className="py-4 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 relative mb-10">
            <IntroSection intro={intro} />
          </div>
          <hr className="border-primary my-8 w-full" />
        </div>
      </section>
    </>
  );
};

export default Intro;