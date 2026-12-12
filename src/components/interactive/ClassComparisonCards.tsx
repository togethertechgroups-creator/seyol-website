'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';

interface ClassComparisonRow {
  criterion: string;
  isQuote?: boolean;
  birthPrep: string;
  newbornCare: string;
  babyMassage: string;
  postpartum: string;
  classPackage: string;
}

const CLASS_COMPARISON_DATA: ClassComparisonRow[] = [
  {
    criterion: 'Best if you...',
    birthPrep: 'Want to prepare for labour and birth',
    newbornCare: 'Want practical newborn-care skills',
    babyMassage: 'Want to learn baby massage and bathing',
    postpartum: 'Want to prepare for recovery and confinement',
    classPackage: 'Want to cover several topics together',
  },
  {
    criterion: 'Main focus',
    birthPrep: 'Labour, birth, comfort measures and partner support',
    newbornCare: 'Handling, diapering, burping, soothing and everyday newborn care',
    babyMassage: 'Traditional massage techniques, bathing and care routine',
    postpartum: 'Postpartum care, confinement preparation and mother support',
    classPackage: 'A broader combination of birth, newborn and postpartum learning',
  },
  {
    criterion: 'When to take it',
    birthPrep: 'During pregnancy',
    newbornCare: 'Before or after baby arrives',
    babyMassage: 'Before or after baby arrives',
    postpartum: 'Before delivery',
    classPackage: 'During pregnancy / before baby arrives',
  },
  {
    criterion: 'Best suited for',
    birthPrep: 'Expecting parents',
    newbornCare: 'New or first-time parents',
    babyMassage: 'Parents wanting practical baby-care skills',
    postpartum: 'Mothers and families preparing for postpartum',
    classPackage: 'Parents wanting a more complete preparation pathway',
  },
  {
    criterion: 'Choose this when...',
    isQuote: true,
    birthPrep: '“I want to prepare for birth.”',
    newbornCare: '“I want to know how to care for my newborn.”',
    babyMassage: '“I want to confidently massage and bathe my baby.”',
    postpartum: '“I want to prepare for postpartum and confinement.”',
    classPackage: '“I want to learn several areas together.”',
  },
];

export const ClassComparisonCards: React.FC = () => {
  const { openEnquiry } = useQuickEnquiry();

  return (
    <div className="w-full font-sans">
      {/* Mobile Swipe Hint */}
      <div className="flex md:hidden items-center justify-end px-2 pb-2 text-[11px] font-sans text-brown-muted gap-1.5">
        <span>Swipe horizontally to compare</span>
        <ArrowRight className="w-3 h-3 text-maroon animate-pulse" />
      </div>

      {/* Main Comparison Table Card in Warm Light Editorial SEYOL Cream & Maroon (Matching Homepage & Services Page) */}
      <div className="w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-[#FAF6EE] text-[#3A1D1D] border border-[#EAE1D5] shadow-warm-lg relative">
        {/* Ambient Glow */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#7B1131]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        {/* Responsive Horizontal Scroll Wrapper */}
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[#7B1131]/20 scrollbar-track-transparent">
          <table className="w-full min-w-[1020px] text-left border-collapse">
            
            {/* ── Table Header: 5 Class Columns + 1 Criteria Column ── */}
            <thead>
              <tr className="border-b border-[#E5D7C6] bg-[#F3E9DC]">
                
                {/* Column 1: Sticky Top-Left Corner Header (Criteria Label) */}
                <th
                  scope="col"
                  className="sticky left-0 z-30 bg-[#EFE2D2] px-5 sm:px-6 py-5 sm:py-6 w-[180px] min-w-[165px] border-r border-[#E5D7C6] shadow-[3px_0_10px_rgba(58,29,29,0.06)]"
                />

                {/* Column 2: Birth Preparation Class */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[20%] min-w-[170px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    Birth Preparation Class
                  </h3>
                </th>

                {/* Column 3: Newborn Care Class for New Parents */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[20%] min-w-[170px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    Newborn Care Class for New Parents
                  </h3>
                </th>

                {/* Column 4: Traditional Baby Massage & Bath Class */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[20%] min-w-[170px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    Traditional Baby Massage &amp; Bath Class
                  </h3>
                </th>

                {/* Column 5: Postpartum & Confinement Preparation Class */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[20%] min-w-[170px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    Postpartum &amp; Confinement Preparation Class
                  </h3>
                </th>

                {/* Column 6: Class Package */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[20%] min-w-[170px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    Class Package
                  </h3>
                </th>

              </tr>
            </thead>

            {/* ── Table Body: 5 Comparison Rows ── */}
            <tbody className="divide-y divide-[#EAE1D5] text-xs sm:text-[13px] font-sans">
              {CLASS_COMPARISON_DATA.map((row, idx) => (
                <tr
                  key={row.criterion}
                  className={`group transition-colors duration-150 ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#FCF9F4]'
                  } hover:bg-[#FAF0EB]/60`}
                >
                  {/* Sticky Column Header (Row Label) */}
                  <th
                    scope="row"
                    className={`sticky left-0 z-20 px-5 sm:px-6 py-4 sm:py-5 font-heading font-bold text-xs sm:text-[13px] tracking-wide text-[#7B1131] border-r border-[#EAE1D5] shadow-[3px_0_10px_rgba(58,29,29,0.05)] align-top whitespace-nowrap transition-colors ${
                      idx % 2 === 0 ? 'bg-[#FAF6EE]' : 'bg-[#F5EFE5]'
                    } group-hover:bg-[#FAF0EB]`}
                  >
                    {row.criterion}
                  </th>

                  {/* Birth Preparation Class */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 align-top leading-relaxed ${
                      row.isQuote ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm' : 'text-[#4A3531]'
                    }`}
                  >
                    {row.birthPrep}
                  </td>

                  {/* Newborn Care Class */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 align-top leading-relaxed ${
                      row.isQuote ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm' : 'text-[#4A3531]'
                    }`}
                  >
                    {row.newbornCare}
                  </td>

                  {/* Traditional Baby Massage & Bath */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 align-top leading-relaxed ${
                      row.isQuote ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm' : 'text-[#4A3531]'
                    }`}
                  >
                    {row.babyMassage}
                  </td>

                  {/* Postpartum & Confinement Prep */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 align-top leading-relaxed ${
                      row.isQuote ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm' : 'text-[#4A3531]'
                    }`}
                  >
                    {row.postpartum}
                  </td>

                  {/* Class Package */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 align-top leading-relaxed ${
                      row.isQuote ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm' : 'text-[#4A3531]'
                    }`}
                  >
                    {row.classPackage}
                  </td>
                </tr>
              ))}

              {/* ── Action / Navigation Row ── */}
              <tr className="border-t border-[#E5D7C6] bg-[#FAF0EB]">
                <th
                  scope="row"
                  className="sticky left-0 z-20 bg-[#F3E5DE] px-5 sm:px-6 py-5 font-heading font-extrabold text-[11px] uppercase tracking-wider text-[#7B1131] border-r border-[#E5D7C6] shadow-[3px_0_10px_rgba(58,29,29,0.05)]"
                >
                  Explore Offerings
                </th>

                {/* Birth Preparation Class CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <Link
                    href="/classes/preparing-for-birth-with-seyol"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group"
                  >
                    <span>Explore Birth Prep</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </td>

                {/* Newborn Care Class CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <Link
                    href="/classes/newborn-care-essentials-for-modern-parents"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group"
                  >
                    <span>Explore Newborn Care</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </td>

                {/* Baby Massage & Bath CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <Link
                    href="/classes/traditional-baby-massage-and-bath-workshop"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group"
                  >
                    <span>Explore Baby Massage</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </td>

                {/* Postpartum Prep CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <Link
                    href="/classes/postpartum-and-confinement-preparation"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group"
                  >
                    <span>Explore Postpartum</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </td>

                {/* Class Package CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <Link
                    href="/classes/birth-newborn-care-and-postpartum-preparation-package"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group"
                  >
                    <span>Explore Packages</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </td>
              </tr>
            </tbody>

          </table>
        </div>

        {/* ── Bottom Guided Advisory Strip ── */}
        <div className="px-6 py-4 bg-[#F3E9DC] border-t border-[#E5D7C6] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4A3531]">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="w-2 h-2 rounded-full bg-[#7B1131] shrink-0" />
            <span>Still debating which class or package fits your EDD or baby stage?</span>
          </div>
          <button
            onClick={() => openEnquiry({ serviceTitle: 'Class Comparison & Selection Guidance' })}
            className="text-[#7B1131] hover:text-[#5A0C24] font-bold underline transition-colors cursor-pointer whitespace-nowrap"
          >
            Speak with our Care Team
          </button>
        </div>

      </div>
    </div>
  );
};

export default ClassComparisonCards;