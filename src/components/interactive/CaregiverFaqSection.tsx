'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const CAREGIVER_FAQS = [
  {
    id: 'faq-1',
    q: 'What is the difference between Pathway 1 and Pathway 2?',
    a: 'Pathway 1 (Foundation) is tailored for individuals with zero prior confinement background who wish to learn from scratch. Pathway 2 (Practical) is for individuals who already have a nursing, midwifery, or childcare certificate and want hands-on practical baby massage, bath hold, and confinement cookery training.'
  },
  {
    id: 'faq-2',
    q: 'How does SEYOL arrange work permits for Singapore and Malaysia?',
    a: 'For international assignments, SEYOL coordinates regulatory work authorization filings (such as Confinement Nanny Work Permits in Singapore and Malaysian pass extensions) and travel clearances with approved family hosts.'
  },
  {
    id: 'faq-3',
    q: 'Why is attending an interview mandatory in the application process?',
    a: 'Caregiving in private homes involves deep trust and infant vulnerability. We conduct structured video or in-person screening interviews to evaluate hygiene understanding, empathy, communication skills and temperament before admitting any candidate into our network.'
  },
  {
    id: 'faq-4',
    q: 'How soon will I receive client assignment opportunities after completing training?',
    a: 'Graduates of SEYOL In-House Training with passing evaluations receive priority consideration on our active roster and are typically shortlisted for family interviews within 2 to 4 weeks.'
  },
  {
    id: 'faq-5',
    q: 'What professional support does SEYOL provide during home assignments?',
    a: 'SEYOL caregivers have 24/7 on-call clinical escalation support from senior matrons Ms Jemma Francis and Ms Janet Francis, comprehensive welfare coverage, and structured care protocols to ensure peace of mind for both the family and the caregiver.'
  }
];

export default function CaregiverFaqSection() {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  return (
    <section id="caregiver-faq" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-cream border-t border-[#EAE1D5]">
      <div className="max-w-4xl mx-auto space-y-10 sm:space-y-12 font-sans">
        
        {/* Section Header (No unwanted badge) */}
        <div className="text-center space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            Quick Answers{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Before You Apply
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] max-w-xl mx-auto leading-relaxed">
            Everything you need to know about cohorts, interview assessments, work permits and assignment placements.
          </p>
        </div>

        {/* Expandable Accordion List Following Service/Class Page Format */}
        <div className="space-y-3.5">
          {CAREGIVER_FAQS.map((faq) => {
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
                      isOpen ? 'bg-[#7B1131] text-white rotate-180' : 'bg-[#FAF0EB] text-[#7B1131]'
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

