'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface QuestionItem {
  id: string;
  question: string;
  answer: string;
}

const productQuestions: QuestionItem[] = [
  {
    id: 'choose-right-product',
    question: 'How do I choose the right product?',
    answer:
      'Start by identifying your family’s current stage and immediate needs. We formulate targeted botanical routines: Baby Massage Oils for deeper sleep and muscle development, Gentle Bath Powders for sensitive skin cleansing, Colic & Tummy Roll-Ons for natural digestion and wind relief, and Restorative Oils for maternal postpartum recovery. If you need personal guidance, explore our "Find Products for Your Stage" section or use our interactive routine builder above.',
  },
  {
    id: 'use-and-store',
    question: 'How should I use and store products?',
    answer:
      'All SEY by SEYOL formulations are 100% natural, cold-pressed, and crafted according to classical Ayurvedic oil-curing methods without synthetic preservatives. Store in a cool, dry place away from direct sunlight. Keep caps securely fastened after each use. For maximum botanical vitality, use within 12 months of opening. A 24-hour patch test on the inner forearm is always recommended before full initial use on sensitive infant skin.',
  },
  {
    id: 'shipping-returns',
    question: 'What are the shipping and return policies?',
    answer:
      'Orders are packaged with care and dispatched within 24 to 48 business hours. We deliver across Singapore and pan-India in 2–4 business days. Due to strict hygiene and clinical safety regulations for certified topical infant care and postpartum oils, we cannot accept returns once the tamper-evident seal is opened. If your package arrives damaged, reach out within 48 hours for an immediate, hassle-free replacement.',
  },
  {
    id: 'infant-safety',
    question: 'Are SEY formulations safe for newborns and sensitive skin?',
    answer:
      'Yes. Our baby massage oils and bath powders are formulated with zero mineral oil, zero liquid paraffin, zero artificial dyes, and zero synthetic fragrances. They are dermatologically tested, certified by AYUSH, and made with 100% edible-grade botanical ingredients, ensuring complete safety even if a baby touches their mouth after massage.',
  },
  {
    id: 'colic-difference',
    question: 'How does SEY Colic Roll-On differ from raw kitchen remedies?',
    answer:
      'Raw kitchen asafoetida (hing) mixed with water can be abrasive, unpredictable in concentration, and prone to staining clothing. SEY Colic Roll-On blends therapeutic steam-distilled Asafoetida, Bishop’s Weed (Ajwain), and sweet fennel in cold-pressed virgin coconut oil at precise infant-safe dilutions, delivered via a mess-free cooling stainless steel roller.',
  },
  {
    id: 'c-section-safety',
    question: 'Can the Restorative Mother Oil be used after a Caesarean (C-section) delivery?',
    answer:
      'Yes. Restorative Mother Massage Oil can be used gently on the neck, shoulders, back, and legs right after birth to relieve nursing tension. For the abdominal area following a C-section, wait until your obstetrician confirms that the incision has completely healed and closed (typically 4–6 weeks) before applying directly.',
  },
];

export const ProductQuestionsFAQ: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleQuestion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="product-faqs" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8 font-sans border-b border-[#EAE1D5]/60">
      
      {/* Centered Heading and Subtitle matching Previous Pages */}
      <div className="text-center space-y-2.5">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
          Questions Before You{' '}
          <span
            className="italic font-serif text-[#7B1131]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Buy?
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base md:text-lg text-[#55403D] max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about our botanical formulations, safety standards, storage, and delivery.
        </p>
      </div>

      {/* Accordion Questions List matching AccordionFAQ format */}
      <div className="space-y-3 max-w-4xl mx-auto">
        {productQuestions.map((item) => {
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
                  {item.question}
                </span>

                <ChevronDown
                  className={`w-4 h-4 sm:w-5 sm:h-5 text-stone-500 group-hover:text-[#7B1131] transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? 'rotate-180 text-[#7B1131]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-0 text-xs sm:text-sm text-stone-600 leading-relaxed font-sans border-t-0">
                  {item.answer}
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