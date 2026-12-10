"use client";

import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";
import type { Dictionary } from "@/i18n/types";
import { SectionHeader } from "./SectionHeader";
import { Reveal } from "./motion/Reveal";

interface FaqSectionProps {
  dict: Dictionary["faq"];
}

export function FaqSection({ dict }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-20 sm:py-28 bg-[#08090B] border-b border-[#252A36]"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          index="05"
          eyebrow={dict.eyebrow}
          title={dict.title}
          titleAccent={dict.titleAccent}
          subtitle={dict.subtitle}
        />

        <Reveal delay={0.08}>
          <div className="space-y-3">
            {dict.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-[background-color,border-color] duration-200 ${
                    isOpen
                      ? "bg-[#141824] border-[#4262B8]/60"
                      : "bg-[#14161B] border-[#252A36] hover:border-[#31394D]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C9CE6] rounded-2xl"
                  >
                    <span className="text-base font-semibold text-[#E8EEF8] group-hover:text-[#88A8F2] transition-colors">
                      {item.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-[transform,background-color,border-color] duration-200 ${
                        isOpen
                          ? "bg-[#122252] border-[#4262B8] text-[#88A8F2] rotate-180"
                          : "bg-[#16181C] border-[#252A36] text-[#9AA5B8]"
                      }`}
                    >
                      <CaretDown size={16} />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-6 pb-5 pr-12 text-[15px] text-[#9AA5B8] leading-relaxed">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
