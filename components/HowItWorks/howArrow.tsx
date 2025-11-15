import Image from "next/image"

const HowArrow = () => {
  return(
    <>
      <div className="flex flex-col max-w-full md:mx-auto m-10 text-center">
        <div className="rounded-full text-center">
          <Image
            src="/images/icons/Down-Arrow-Outline.png"
            alt="icon"
            width={75}
            height={75}
            className="inline"
          />
        </div>
      </div>
    </>
  )
}

export default HowArrow