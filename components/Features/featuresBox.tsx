"use client";
import Image from "next/image";
import clsx from 'clsx';

const FeaturesBox = ({ feature }) => {
  return (
    <>
      <div className={clsx("rounded-2xl p-12 flex flex-col md:flex-row gap-6 max-w-full md:mx-auto mx-4 shadow-md relative mb-10", {
        'bg-yellow': feature.color === 'yellow',
        'bg-blue': feature.color === 'blue',
        'bg-light-blue': feature.color === 'light-blue',
        'bg-light-yellow': feature.color === 'light-yellow',
      })}>
      
        <div className="flex-1 flex flex-col justify-end">
          <h1 className={`md:text-7xl text-5xl font-medium mb-4 font-caslon md:leading-[1.2] text-${feature.fontColor}`} dangerouslySetInnerHTML={{ __html: feature.title }} />
          <hr className={`${!feature.fontColor ? 'border-black' : 'bg-white' } my-4`} />
          <p className={`text-lg text-${feature.fontColor}`} dangerouslySetInnerHTML={{ __html: feature.description }}/>
        </div>

        <div className="hidden md:flex">
          <div className={`w-[0.5px] h-full mx-2 ${!feature.fontColor ? 'bg-black' : 'bg-white' }`} />
        </div>

        <div className="flex-1 relative">
        <div className="flex flex-col justify-between h-full">
          <div className="rounded-full text-right mb-10">
            <Image
              src={feature.icon}
              alt="icon"
              width={75}
              height={75}
              className="inline"
            />

          </div>
          <div className="mb-4">
            <p className={`font-bold text-xl mb-2 md:pl-5 text-${feature.fontColor}`}>{feature.content?.title}</p>
            {feature.content?.items.length > 1 ? (
              <ul className={`space-y-2 text-xl list-disc pl-10 text-${feature.fontColor}`}>
              { feature.content?.items.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
              </ul>) : 
              (<p className={`text-xl md:pl-5 text-${feature.fontColor}`}>{feature.content?.items[0]}</p>)}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default FeaturesBox;