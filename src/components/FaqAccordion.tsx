"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/property";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
              isOpen
                ? "border-[#B68945] bg-[#F8EFE0] shadow-md"
                : "border-[#D6BE99] bg-[#F8EFE0]/85 hover:bg-[#F8EFE0] hover:shadow-sm"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full px-6 py-5 flex items-center justify-between text-left gap-4"
            >
              <span className="font-semibold text-[#0D3B52] text-base sm:text-lg">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#9E7334] shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-[#0D3B52]" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-6 pb-5 text-sm sm:text-base text-[#4E4337] leading-relaxed border-t border-[#E6D4B5] pt-4">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
