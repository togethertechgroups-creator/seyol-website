'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';

export default function ClassesFaqSection() {
  const { classesFaqData } = useCmsContent();
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const title = classesFaqData?.sectionTitle || 'Quick Answers Before You Register';
  const faqs = classesFaqData?.faqs || [];

  return (
    <section
      id="classes-faq"
      className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8 border-b border-cream-border/60 font-sans scroll-mt-20"
    >
      <div className="text-center space-y-2">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-bold text-[#3A1D1D] tracking-tight leading-[1.18]">
          {title.includes('Before You Register') ? (
            <>
              Quick Answers{' '}
              <span
                className="italic font-serif text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Before You Register
              </span>
            </>
          ) : (
            title
          )}
        </h2>
      </div>

      <div className="space-y-3 max-w-4xl mx-auto">
        {faqs.map((faq) => {
          const isOpen = openIds.includes(faq.id);
          return (
            <div
              key={faq.id}
              className="bg-white rounded-xl sm:rounded-2xl border border-stone-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-stone-300 transition-all duration-200 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleFAQ(faq.id)}
                className="w-full px-5 py-4 sm:px-6 sm:py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                aria-expanded={isOpen}
              >
                <span className="font-heading font-medium text-sm sm:text-base text-stone-900 group-hover:text-[#7B1131] transition-colors leading-snug">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 sm:w-5 sm:h-5 text-stone-500 group-hover:text-[#7B1131] transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? 'rotate-180 text-[#7B1131]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-0 text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
