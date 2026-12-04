'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';

interface ComparisonRow {
  criterion: string;
  isQuote?: boolean;
  postpartumMassage: string;
  infantMassage: string;
  motherBabyCombo: string;
  confinementNanny: string;
  hourlyNewborn: string;
  generalConsultation: string;
}

const comparisonData: ComparisonRow[] = [
  {
    criterion: 'Best if you...',
    postpartumMassage: 'Want dedicated postpartum recovery support',
    infantMassage: 'Want hands-on massage and bathing care for baby',
    motherBabyCombo: 'Want mother and baby cared for together',
    confinementNanny: 'Need ongoing support at home after birth',
    hourlyNewborn: 'Need extra newborn help for a few hours',
    generalConsultation: 'Are unsure which support is right for you',
  },
  {
    criterion: 'Main focus',
    postpartumMassage: 'Mother’s postpartum care and recovery',
    infantMassage: 'Baby massage, bathing and care routine',
    motherBabyCombo: 'Coordinated mother + baby care',
    confinementNanny: 'Daily newborn and postpartum support',
    hourlyNewborn: 'Flexible newborn care support',
    generalConsultation: 'Personalised guidance and recommendations',
  },
  {
    criterion: 'How support works',
    postpartumMassage: 'Scheduled home sessions',
    infantMassage: 'Scheduled home sessions',
    motherBabyCombo: 'Both services during the same home visit',
    confinementNanny: 'Live-in care',
    hourlyNewborn: 'Booked by the hour',
    generalConsultation: 'One-to-one consultation',
  },
  {
    criterion: 'Best suited for',
    postpartumMassage: 'Postpartum mothers',
    infantMassage: 'Newborns and young babies',
    motherBabyCombo: 'Families needing support for both mother and baby',
    confinementNanny: 'Families wanting continuous help',
    hourlyNewborn: 'Families needing occasional support',
    generalConsultation: 'Families needing help planning their care',
  },
  {
    criterion: 'Choose this when...',
    isQuote: true,
    postpartumMassage: '“I want support focused on my recovery.”',
    infantMassage: '“I want experienced help with my baby’s massage and bath.”',
    motherBabyCombo: '“I want care for both me and my baby.”',
    confinementNanny: '“I need someone with us every day.”',
    hourlyNewborn: '“I need an extra pair of hands at certain times.”',
    generalConsultation: '“I need help deciding what comes next.”',
  },
];

export const ComparisonCards: React.FC = () => {
  const { openEnquiry } = useQuickEnquiry();

  return (
    <div className="w-full font-sans">
      {/* Mobile Swipe Hint */}
      <div className="flex md:hidden items-center justify-end px-2 pb-2 text-[11px] font-sans text-brown-muted gap-1.5">
        <span>Swipe horizontally to compare</span>
        <ArrowRight className="w-3 h-3 text-maroon animate-pulse" />
      </div>

      {/* Main Comparison Table Card in Warm Light Editorial SEYOL Cream & Maroon */}
      <div className="w-full overflow-hidden rounded-2xl sm:rounded-3xl bg-[#FAF6EE] text-[#3A1D1D] border border-[#EAE1D5] shadow-warm-lg relative">
        {/* Ambient Glow */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#7B1131]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        {/* Responsive Horizontal Scroll Wrapper */}
        <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-[#7B1131]/20 scrollbar-track-transparent">
          <table className="w-full min-w-[1080px] text-left border-collapse">
            {/* Table Header: 6 Service Columns + 1 Criteria Column */}
            <thead>
              <tr className="border-b border-[#E5D7C6] bg-[#F3E9DC]">
                {/* Column 1: Sticky Top-Left Corner Header (Clean Blank Cell) */}
                <th
                  scope="col"
                  className="sticky left-0 z-30 bg-[#EFE2D2] px-5 sm:px-6 py-5 sm:py-6 w-[190px] min-w-[175px] border-r border-[#E5D7C6] shadow-[3px_0_10px_rgba(58,29,29,0.06)]"
                />

                {/* Column 2: Postpartum Massage & Wrap */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[16%] min-w-[165px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    Postpartum Massage &amp; Wrap
                  </h3>
                </th>

                {/* Column 3: SEYOL Signature Infant Massage & Bath */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[17%] min-w-[175px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    SEYOL Signature Infant Massage &amp; Bath
                  </h3>
                </th>

                {/* Column 4: Mother & Baby Combo Packages */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[16%] min-w-[165px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    Mother &amp; Baby Combo Packages
                  </h3>
                </th>

                {/* Column 5: Stay-In Confinement Nanny Support */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[17%] min-w-[170px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    Stay-In Confinement Nanny Support
                  </h3>
                </th>

                {/* Column 6: Hourly Newborn Support */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[16%] min-w-[160px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    Hourly Newborn Support
                  </h3>
                </th>

                {/* Column 7: General Consultation */}
                <th scope="col" className="px-4 sm:px-6 py-5 sm:py-6 w-[16%] min-w-[160px] align-top">
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#7B1131] leading-snug">
                    General Consultation
                  </h3>
                </th>
              </tr>
            </thead>

            {/* Table Body: 5 Comparison Criteria Rows */}
            <tbody className="divide-y divide-[#EAE1D5] font-sans">
              {comparisonData.map((row, idx) => (
                <tr
                  key={idx}
                  className={`group transition-colors duration-150 ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#FCF9F4]'
                  } hover:bg-[#FAF0EB]/60`}
                >
                  {/* Sticky First Column: Comparison Criterion */}
                  <th
                    scope="row"
                    className={`sticky left-0 z-20 px-5 sm:px-6 py-4 sm:py-5 border-r border-[#EAE1D5] shadow-[3px_0_10px_rgba(58,29,29,0.05)] font-heading font-bold text-xs sm:text-[13px] tracking-wide text-[#7B1131] ${
                      idx % 2 === 0 ? 'bg-[#FAF6EE]' : 'bg-[#F5EFE5]'
                    } group-hover:bg-[#FAF0EB] transition-colors`}
                  >
                    {row.criterion}
                  </th>

                  {/* Postpartum Massage & Wrap */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-[13px] leading-relaxed ${
                      row.isQuote
                        ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm'
                        : 'text-[#4A3531]'
                    }`}
                  >
                    {row.postpartumMassage}
                  </td>

                  {/* SEYOL Signature Infant Massage & Bath */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-[13px] leading-relaxed ${
                      row.isQuote
                        ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm'
                        : 'text-[#4A3531]'
                    }`}
                  >
                    {row.infantMassage}
                  </td>

                  {/* Mother & Baby Combo Packages */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-[13px] leading-relaxed ${
                      row.isQuote
                        ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm'
                        : 'text-[#4A3531]'
                    }`}
                  >
                    {row.motherBabyCombo}
                  </td>

                  {/* Stay-In Confinement Nanny Support */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-[13px] leading-relaxed ${
                      row.isQuote
                        ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm'
                        : 'text-[#4A3531]'
                    }`}
                  >
                    {row.confinementNanny}
                  </td>

                  {/* Hourly Newborn Support */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-[13px] leading-relaxed ${
                      row.isQuote
                        ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm'
                        : 'text-[#4A3531]'
                    }`}
                  >
                    {row.hourlyNewborn}
                  </td>

                  {/* General Consultation */}
                  <td
                    className={`px-4 sm:px-6 py-4 sm:py-5 text-xs sm:text-[13px] leading-relaxed ${
                      row.isQuote
                        ? 'italic font-heading text-[#7B1131] font-semibold text-[13px] sm:text-sm'
                        : 'text-[#4A3531]'
                    }`}
                  >
                    {row.generalConsultation}
                  </td>
                </tr>
              ))}
            </tbody>

            {/* Table Footer: Actionable CTA Buttons for Each Column */}
            <tfoot>
              <tr className="border-t border-[#E5D7C6] bg-[#FAF0EB]">
                <th
                  scope="row"
                  className="sticky left-0 z-20 bg-[#F3E5DE] px-5 sm:px-6 py-5 border-r border-[#E5D7C6] shadow-[3px_0_10px_rgba(58,29,29,0.05)]"
                >
                  <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-[#7B1131]">
                    Next Step
                  </span>
                </th>

                {/* Postpartum Massage CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <Link
                    href="/services/postpartum-massage-and-wrap"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group"
                  >
                    <span>Explore Recovery</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </td>

                {/* Infant Massage CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <Link
                    href="/services/infant-massage-and-bath"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group"
                  >
                    <span>Explore Baby Care</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </td>

                {/* Mother & Baby Combo CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <Link
                    href="/services/mother-and-baby-combo-packages"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group"
                  >
                    <span>Explore Combo</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </td>

                {/* Confinement Nanny CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <button
                    onClick={() => openEnquiry({ serviceTitle: 'Stay-In Confinement Nanny Support' })}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group cursor-pointer text-left"
                  >
                    <span>Enquire Nanny</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </td>

                {/* Hourly Newborn Support CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <button
                    onClick={() => openEnquiry({ serviceTitle: 'Hourly Newborn Support' })}
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group cursor-pointer text-left"
                  >
                    <span>Book Hourly Care</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </td>

                {/* Consultation CTA */}
                <td className="px-4 sm:px-6 py-5">
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] hover:text-[#5A0C24] transition-colors group"
                  >
                    <span>Book a Call</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ComparisonCards;
