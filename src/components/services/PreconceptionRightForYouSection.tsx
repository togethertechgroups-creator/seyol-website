'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

interface PreconceptionRightForYouSectionProps {
  onBookConsultation: () => void;
}

const AUDIENCE_ITEMS = [
  'Considering pregnancy in the coming months.',
  'Currently trying to conceive.',
  'Preparing to welcome another child.',
  'Planning another pregnancy after a challenging pregnancy or birth experience.',
  'Looking to make informed health and lifestyle choices before conception.',
];

/**
 * Fourth section on the Preconception Support service page.
 * Cream outer background housing a portrait photo beside a maroon eligibility card
 * with a cream-outlined "Book Your Consultation" CTA.
 */
export function PreconceptionRightForYouSection({
  onBookConsultation,
}: PreconceptionRightForYouSectionProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Portrait Card */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[400px]">
            <img
              src="/assets4/founder.png"
              alt="SEYOL Certified Preconception Consultant"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Box */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-6">
            <h2
              className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-lg"
              style={{ color: '#FFFFFF' }}
            >
              Is Preconception Consultation{' '}
              <span
                className="italic font-serif font-bold text-[#F2D59B]"
                style={{ fontFamily: "'Times New Roman', Times, serif", color: '#F2D59B' }}
              >
                Right for You?
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>
                Every family&apos;s path to pregnancy is different. Our preconception consultation is designed for individuals and couples who are:
              </p>

              <ul className="space-y-2.5 pl-1">
                {AUDIENCE_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FAF6EE] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBookConsultation}
                className="px-7 py-3 rounded-full border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book Your Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
