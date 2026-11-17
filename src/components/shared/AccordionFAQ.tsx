'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqsData } from '../../data/faqs';
import { FAQItem } from '../../types';

interface AccordionFAQProps {
  defaultCategory?: string;
  hideCategories?: boolean;
  categoryFilter?: string[];
  initialOpenFirst?: boolean;
}

export const AccordionFAQ: React.FC<AccordionFAQProps> = ({
  defaultCategory = 'all',
  hideCategories = false,
  categoryFilter,
  initialOpenFirst = false,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory);

  const filteredFaqs = faqsData.filter((faq) => {
    if (categoryFilter && categoryFilter.length > 0) {
      return categoryFilter.includes(faq.category);
    }
    return selectedCategory === 'all' || faq.category === selectedCategory;
  });

  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  const handleCategoryChange = (catId: string) => {
    setSelectedCategory(catId);
    setOpenIds([]);
  };

  return (
    <div className="w-full font-sans">
      {/* Category Tabs (Only shown if hideCategories is false) */}
      {!hideCategories && (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {[
            { id: 'all', label: 'All Questions' },
            { id: 'services', label: 'Confinement & Massage' },
            { id: 'products', label: 'SEY Herbal Formulations' },
            { id: 'classes', label: 'Workshops & Cohorts' },
            { id: 'booking-policies', label: 'Booking & Due Dates' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors border ${
                selectedCategory === cat.id
                  ? 'bg-maroon text-cream-light border-maroon shadow-sm'
                  : 'bg-cream text-brown border-cream-border hover:bg-cream-dark'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      {/* Accordion Items matching clean white card format */}
      <div className="space-y-3 max-w-4xl mx-auto">
        {filteredFaqs.map((faq) => {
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
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 sm:w-5 sm:h-5 text-stone-500 group-hover:text-[#7B1131] transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? 'rotate-180 text-[#7B1131]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-0 text-xs sm:text-sm text-stone-600 leading-relaxed font-sans border-t-0">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AccordionFAQ;
