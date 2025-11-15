import FeaturesBox from "./featuresBox";

const Features = ({ features }) => {
  return (
    <>
      <section id="features" className="py-10">
        <div className="container">
          { features.map((feature, index) => (
            <FeaturesBox key={index} feature={feature} />
          ))}        
        </div>
      </section>
    </>
  );
};

export default Features;
