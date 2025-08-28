import React, { useState, useRef, useEffect } from "react";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { IoMdCheckmark } from "react-icons/io";

export default function FaqAccordion({ arr, openIndex, setOpenIndex }) {
  // const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => setOpenIndex(openIndex === idx ? null : idx);

  return (
    <section className="max-w-6xl mx-auto p-6">
      <div className="space-y-3">
        {arr.map((item, idx) => (
          <AccordionItem
            key={idx}
            idx={idx}
            question={item.head}
            answer={item.text}
            isOpen={openIndex === idx}
            onToggle={() => toggle(idx)}
          />
        ))}
      </div>
    </section>
  );
}

function AccordionItem({ idx, question, answer, isOpen, onToggle }) {
  const contentRef = useRef(null);

  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (contentRef.current) {
      setHeight(isOpen ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [isOpen]);

  return (
    <div className=" border-t border-black/10 overflow-hidden">
      <button
        type="button"
        className="w-full flex items-center transition justify-between py-2 px-0 md:px-5 text-lg text-left focus:outline-none focus-visible:ring focus-visible:ring-indigo-300"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${idx}`}
        id={`faq-btn-${idx}`}
      >
        <span className="">{question}</span>

        <span className="ml-4 flex items-center">
          <MdOutlineKeyboardArrowDown
            className={`transform text-2xl transition-transform duration-300 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </span>
      </button>

      <div
        id={`faq-panel-${idx}`}
        role="region"
        aria-labelledby={`faq-btn-${idx}`}
        style={{ maxHeight: height }}
        className="transition-[max-height] duration-300 ease-in-out px-4 overflow-hidden bg-white "
      >
        <ul ref={contentRef} className="py-4 text-gray-700">
          {typeof answer === "object" &&
            answer.map((item, idx) => (
              <li
                key={idx}
                className="flex items-center gap-1 text-black/60 text-md"
              >
                <IoMdCheckmark /> {item}
              </li>
            ))}
          {typeof answer !== "object" && answer}
        </ul>
      </div>
    </div>
  );
}
