import Image from "next/image";

const ItemButtonFaq = ({ question, id, openDialog }) => {
  return (
    <>
      <button className="flex w-full items-center border border-blue rounded-2xl p-4 h-full" onClick={() => openDialog(id)}>
        <p className="w-full font-black text-blue text-lg text-left">{question}</p>
        <div className="rounded-full">
          <Image
            src="/images/icons/Open-Arrow.png"
            alt="icon"
            width={22}
            height={13}
            className="inline"
          />
        </div>
      </button>
    </>
  )
}

export default ItemButtonFaq;

