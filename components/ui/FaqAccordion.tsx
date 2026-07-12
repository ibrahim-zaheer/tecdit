"use client";

import { useState } from "react";

interface FaqAccordionProps {
  id: string;
  question: string;
  answer: string;
}

export default function FaqAccordion({ id, question, answer }: FaqAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border-b border-slate-200 dark:border-slate-800 last:border-0 py-4">
      <h3>
        <button
          onClick={toggleAccordion}
          className="flex items-center justify-between w-full text-left font-heading font-semibold text-slate-900 dark:text-white py-2 focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg outline-none cursor-pointer"
          aria-expanded={isOpen}
          aria-controls={`faq-content-${id}`}
          id={`faq-btn-${id}`}
        >
          <span className="text-base pr-4">{question}</span>
          <span className="flex-shrink-0 text-teal-600 dark:text-teal-400 p-1 bg-slate-100 dark:bg-slate-800 rounded-md transition-transform duration-200">
            <svg
              className={`w-4 h-4 transform transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 8.25l-7.5 7.5-7.5-7.5"
              />
            </svg>
          </span>
        </button>
      </h3>
      <div
        id={`faq-content-${id}`}
        role="region"
        aria-labelledby={`faq-btn-${id}`}
        className={`grid transition-all duration-300 ease-in-out overflow-hidden text-sm text-slate-600 dark:text-slate-300 ${
          isOpen ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pb-4 leading-relaxed pr-6">{answer}</p>
        </div>
      </div>
    </div>
  );
}
