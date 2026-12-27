'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';

export const ProductQuestionsFAQ: React.FC = () => {
  const { productsFaqData } = useCmsContent();
  const [openIds, setOpenIds] = useState<string[]>([]);

  const sectionTitle = productsFaqData?.sectionTitle || 'Questions Before You Buy?';
  const faqs = productsFaqData?.faqs || [];

  const toggleQuestion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="product-faqs"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8 font-sans border-b border-[#EAE1D5]/60"
    >
      {/* Centered Heading (no subtitle) */}
      <div className="text-center">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
          {sectionTitle.includes('Buy?') ? (
            <>
              {sectionTitle.replace('Buy?', '')}
              <span
                className="italic font-serif text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Buy?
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
              className="bg-white rounded-xl sm:rounded-2xl border border-stone-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-stone-300 transition-all duration-200 overflow-hidden"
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
                    isOpen ? 'rotate-180 text-[#7B1131]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-0 text-xs sm:text-sm text-stone-600 leading-relaxed font-sans border-t-0">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ProductQuestionsFAQ;
