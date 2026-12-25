'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';

export const ResourceQuestionsFAQ: React.FC = () => {
  const { resourcesFaqData } = useCmsContent();
  const [openIds, setOpenIds] = useState<string[]>([]);

  const sectionTitle =
    resourcesFaqData?.sectionTitle || 'Questions Before You Purchase or Sign Up?';
  const faqs = resourcesFaqData?.faqs || [];

  const toggleQuestion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <section
      id="resource-faqs"
      style={{ backgroundColor: '#EEDDE2' }}
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#EEDDE2] border-y border-[#E2CCD3] font-sans"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Centered Heading (Subtitle removed as requested) */}
        <div className="text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {sectionTitle.includes('Purchase or Sign Up?') ? (
              <>
                {sectionTitle.replace('Purchase or Sign Up?', '')}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Purchase or Sign Up?
                </span>
              </>
            ) : (
              sectionTitle
            )}
          </h2>
        </div>

        {/* Accordion Questions List */}
        <div className="space-y-3 max-w-4xl mx-auto">
          {faqs.map((item) => {
            const isOpen = openIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="bg-white rounded-xl sm:rounded-2xl border border-stone-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-[#7B1131]/30 transition-all duration-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleQuestion(item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 sm:px-6 sm:py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                >
                  <span className="font-heading font-medium text-sm sm:text-base text-stone-900 group-hover:text-[#7B1131] transition-colors leading-snug">
                    {item.q}
                  </span>

                  <ChevronDown
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-stone-500 group-hover:text-[#7B1131] transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#55403D] leading-relaxed border-t border-stone-100 pt-3.5">
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
