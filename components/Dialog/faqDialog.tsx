"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

const FaqDialog = ({ isOpen, question, answer, onClose  }) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dialogRef.current &&
        !dialogRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div className="relative">
        <div ref={dialogRef} className="absolute top-[-90px] left-0 bg-gray-shadow rounded-2xl z-10 shadow-md p-4 w-full">
          <h2 className="text-4xl text-dark mb-4 font-light py-4">{question}</h2>
          <p>{answer}</p>
          <button className="absolute top-[8px] right-[10px]" onClick={onClose}>
            <Image
              src="/images/icons/X.png"
              alt="icon"
              width={16}
              height={16}
              className="inline"
            />
          </button>
        </div>
      </div>
    </>
  )
}

export default FaqDialog;