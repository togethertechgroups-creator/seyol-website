'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';

export default function CaregiverFaqSection() {
  const { careerFaqData } = useCmsContent();
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="caregiver-faq"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-cream border-t border-[#EAE1D5] scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12 font-sans">
        {/* Section Header (Subtitle intentionally removed) */}
        <div className="text-center space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {careerFaqData.sectionTitle === 'Quick Answers Before You Apply' ||
            !careerFaqData.sectionTitle ? (
              <>
                Quick Answers{' '}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Before You Apply
                </span>
              </>
            ) : (
              careerFaqData.sectionTitle
            )}
          </h2>
        </div>

        {/* Expandable Accordion List */}
        <div className="space-y-3.5">
          {careerFaqData.faqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);

            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#EAE1D5] shadow-warm-xs hover:border-[#7B1131]/30 transition-all duration-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full py-4 sm:py-5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-heading font-bold text-sm sm:text-base text-[#3A1D1D] pr-2">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-[#7B1131] text-white rotate-180'
                        : 'bg-[#FAF0EB] text-[#7B1131]'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-[#5C4547] leading-relaxed border-t border-[#EAE1D5]/60 bg-[#FFFCF8]">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
