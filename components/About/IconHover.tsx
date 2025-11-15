import Image from "next/image";

const IconHover = ({ icon }) => {
  return (
    <div className="relative w-[75px] h-[75px]">
      <Image
        src={`/images/icons/${icon}.png`}
        alt={icon}
        fill
        className="object-contain absolute inset-0 group-hover:opacity-0"
      />

      <Image
        src={`/images/icons/${icon}-hover.png`}
        alt={`${icon}-hover`}
        fill
        className="object-contain absolute inset-0 opacity-0 group-hover:opacity-100"
      />
    </div>
  );
}

export default IconHover;