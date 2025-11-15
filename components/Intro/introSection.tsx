const IntroSection = ({ intro }) => {
  return (
    <>
      <div className="flex-1 relative">
        <p className="md:text-5xl text-3xl text-gray-font font-normal mb-4 font-caslon md:text-left text-center ">{intro.title}</p>
      </div>
      <div className="flex-1 relative">
        <div className="flex flex-col justify-end h-full px-10">
          <p className="text-xl text-gray-dark mb-4">{intro.description}</p>
        </div>
      </div>
    </>
  );
};

export default IntroSection;
