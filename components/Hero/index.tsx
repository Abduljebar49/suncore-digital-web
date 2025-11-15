
"use client";

import Image from 'next/image';
import CallToAction from '../Common/CallToAction';

const Hero = ({ content }) => {
  return (
    <>
      <section
        id="home">
        <div className="relative w-full h-screen">
          <Image
            src={content.image}
            alt={content.title}
            fill
            objectFit='cover'
            loading='lazy'
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center">
            <h1 className="md:text-7xl text-5xl mb-4 font-caslon">{content.title}</h1>
            {content.description ? (
              <p className="md:text-3xl text-2xl text-dark" dangerouslySetInnerHTML={{ __html: content.description }} />
            ) : <></> }
            <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0 mt-[100px]">
              {content.buttons && content.buttons.map((button, index) => (
                <CallToAction key={index} label={button.label} action={button.action} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
