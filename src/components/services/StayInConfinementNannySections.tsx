'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Check,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useCmsContent, type NannyFeatureCardItem } from '../../context/CmsDynamicContext';

function renderSectionHeading(
  prefix: string,
  highlight: string,
  colorClass = 'text-[#7B1131]',
) {
  return (
    <>
      {prefix}{' '}
      {highlight && (
        <span
          className={`italic font-serif font-bold ${colorClass}`}
          style={{ fontFamily: "'Times New Roman', Times, serif" }}
        >
          {highlight}
        </span>
      )}
    </>
  );
}

/* ============================================================================
 * SECTION 2: KEY BENEFITS / FOUR FEATURE CARDS (MAROON BG + CREAM CARDS)
 * ============================================================================ */
function getFeatureIcon(iconKey: NannyFeatureCardItem['iconKey']) {
  switch (iconKey) {
    case 'license':
      return Award;
    case 'choice':
      return Users;
    case 'support':
      return HeartHandshake;
    case 'nanny':
    default:
      return ShieldCheck;
  }
}

export function NannyHighlightsSection() {
  const { nannyPageData } = useCmsContent();

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C8A45D]/25">
      <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {nannyPageData.featureCards.map((card, idx) => {
            const IconComponent = getFeatureIcon(card.iconKey);
            const iconBg =
              idx % 2 === 0
                ? 'bg-[#EEDDE2] text-[#7B1131]'
                : 'bg-[#EFE6D7] text-[#3A1D1D]';
            return (
              <div
                key={card.id}
                className="rounded-2xl bg-[#F7F4EF] border border-[#EAE0D0] p-6 sm:p-7 shadow-sm hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-start"
              >
                <div
                  className={`w-11 h-11 rounded-full ${iconBg} flex items-center justify-center mb-5 shrink-0 border border-[#C8A45D]/25`}
                >
                  <IconComponent className="w-5 h-5 stroke-[1.9]" />
                </div>
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#3A1D1D] mb-2.5">
                  {card.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#4A2E33] leading-relaxed">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 3: WHAT YOUR SCN TAKES CARE OF (CREAM BG + 6 ALTERNATING ROWS)
 * ============================================================================ */
function CareIllustration({ index }: { index: number }) {
  const variant = index % 6;
  if (variant === 0) {
    // Daily Baby Care
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
          fill="#EFE6D7"
        />
        <ellipse cx="120" cy="152" rx="52" ry="22" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.2" />
        <circle cx="102" cy="116" r="16" fill="#C48F73" />
        <ellipse cx="128" cy="144" rx="30" ry="15" fill="#F2CFC0" />
        <circle cx="164" cy="84" r="18" fill="#EEDDE2" stroke="#F7F4EF" strokeWidth="3" />
        <path
          d="M164,74 C164,74 157,83 157,88 C157,91.9 160.1,95 164,95 C167.9,95 171,91.9 171,88 C171,83 164,74 164,74 Z"
          fill="#7B1131"
        />
      </svg>
    );
  }
  if (variant === 1) {
    // Maternal Care & Support
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
          fill="#EFE6D7"
        />
        <circle cx="106" cy="78" r="16" fill="#A66D54" />
        <path d="M90,76 C92,58 110,52 122,60 C128,66 126,80 118,86 Z" fill="#3A1D1D" />
        <path d="M76,166 C76,124 94,104 114,104 C134,104 150,124 152,166 Z" fill="#7B1131" />
        <circle cx="164" cy="140" r="20" fill="#EEDDE2" stroke="#F7F4EF" strokeWidth="3" />
        <path
          d="M164,132 C161.5,129 156,129.8 156,134.5 C156,139.5 164,145 164,145 C164,145 172,139.5 172,134.5 C172,129.8 166.5,129 164,132 Z"
          fill="#7B1131"
        />
      </svg>
    );
  }
  if (variant === 2) {
    // Night-Time Support
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M120,24 C174,24 216,64 216,118 C216,174 172,216 118,216 C64,216 24,174 26,118 C28,64 68,24 120,24 Z"
          fill="#EFE6D7"
        />
        <path
          d="M138,76 C116,80 100,98 100,120 C100,145 120,164 145,164 C156,164 166,160 174,154 C152,156 132,140 132,118 C132,101 140,86 154,78 C149,76 143,75 138,76 Z"
          fill="#7B1131"
        />
        <circle cx="84" cy="96" r="5" fill="#C8A45D" />
        <circle cx="164" cy="92" r="4" fill="#C8A45D" />
        <circle cx="154" cy="116" r="3.5" fill="#C8A45D" />
      </svg>
    );
  }
  if (variant === 3) {
    // Baby-Related Household Duties
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
          fill="#EFE6D7"
        />
        <rect x="74" y="88" width="92" height="72" rx="14" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <rect x="88" y="106" width="64" height="12" rx="5" fill="#EEDDE2" />
        <rect x="88" y="126" width="64" height="12" rx="5" fill="#7B1131" />
        <circle cx="166" cy="78" r="16" fill="#C8A45D" stroke="#F7F4EF" strokeWidth="3" />
        <path d="M159,78 L164,83 L173,73" stroke="#FFFDF8" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (variant === 4) {
    // Personalised Confinement Meals
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
          fill="#EFE6D7"
        />
        <path
          d="M66,126 L174,126 C170,158 148,176 120,176 C92,176 70,158 66,126 Z"
          fill="#7B1131"
        />
        <ellipse cx="120" cy="126" rx="54" ry="10" fill="#FFFDF8" stroke="#C8A45D" strokeWidth="2.2" />
        <path d="M98,96 C94,88 102,80 98,72" stroke="#C8A45D" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M120,92 C116,84 124,76 120,68" stroke="#C8A45D" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M142,96 C138,88 146,80 142,72" stroke="#C8A45D" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  // Postpartum Massage
  return (
    <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
      <path
        d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
        fill="#EFE6D7"
      />
      <rect x="86" y="88" width="46" height="72" rx="12" fill="#7B1131" />
      <rect x="99" y="72" width="20" height="16" rx="4" fill="#C8A45D" />
      <circle cx="109" cy="124" r="11" fill="#F7F4EF" />
      <path
        d="M109,117 C109,117 104,123 104,126.5 C104,129.3 106.2,131.5 109,131.5 C111.8,131.5 114,129.3 114,126.5 C114,123 109,117 109,117 Z"
        fill="#C8A45D"
      />
      <ellipse cx="160" cy="148" rx="22" ry="12" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2" />
    </svg>
  );
}

export function NannyTakesCareSection() {
  const { nannyPageData } = useCmsContent();
  const { careSection } = nannyPageData;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F4EF] border-b border-[#EAE0D0]">
      <div className="max-w-5xl mx-auto space-y-12 sm:space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            {renderSectionHeading(careSection.titlePrefix, careSection.titleHighlight)}
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            {careSection.description}
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {careSection.items.map((item, idx) => {
            const textFirst = idx % 2 === 0;
            return (
              <div
                key={item.id || idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
              >
                <div
                  className={`md:col-span-7 space-y-3 ${
                    textFirst ? '' : 'order-1 md:order-2'
                  }`}
                >
                  <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#C8A45D]">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div
                  className={`md:col-span-5 flex justify-center ${
                    textFirst ? '' : 'order-2 md:order-1'
                  }`}
                >
                  <CareIllustration index={idx} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 4: STAY-IN CONFINEMENT CARE – RIGHT FOR YOUR BABY?
 * ============================================================================ */
interface NannyRightForYouSectionProps {
  onBookNanny: () => void;
}

export function NannyRightForYouSection({
  onBookNanny,
}: NannyRightForYouSectionProps) {
  const { nannyPageData } = useCmsContent();
  const { rightForYou } = nannyPageData;

  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F4EF] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Nanny Image */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[420px]">
            <img
              src={rightForYou.imageSrc || '/assets4/stay-in-confinement-nanny.jpg'}
              alt="Stay-In Confinement Nanny Care"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Content Box (No top-right green circle) */}
          <div className="lg:col-span-7 rounded-2xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 flex flex-col justify-center space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-xl">
              {rightForYou.titlePrefix}{' '}
              {rightForYou.titleHighlight && (
                <span
                  className="italic font-serif font-bold text-[#F2D59B]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  {rightForYou.titleHighlight}
                </span>
              )}
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>{rightForYou.description}</p>

              <p className="font-semibold text-white">{rightForYou.introLabel}</p>

              <ul className="space-y-2.5 pl-1">
                {rightForYou.bullets.map((item, idx) => (
                  <li key={`${item}-${idx}`} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F7F4EF] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBookNanny}
                className="px-7 py-3 rounded-full bg-transparent border border-[#F7F4EF] text-[#F7F4EF] hover:bg-[#F7F4EF] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>{rightForYou.ctaText || 'Request a SCN'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 5: EXPLORE OUR PACKAGES (CREAM BG + 5 SCN PACKAGES)
 * ============================================================================ */
interface NannyPackagesSectionProps {
  onRequestPricing: (packageName: string) => void;
}

export function NannyPackagesSection({
  onRequestPricing,
}: NannyPackagesSectionProps) {
  const { nannyPageData } = useCmsContent();
  const { packagesSection } = nannyPageData;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F4EF] border-b border-[#EAE0D0]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight">
            {renderSectionHeading(packagesSection.titlePrefix, packagesSection.titleHighlight)}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            {packagesSection.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto items-stretch">
          {packagesSection.packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-2xl p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 relative overflow-hidden ${
                pkg.isPopular
                  ? 'border-2 border-[#7B1131] shadow-md'
                  : 'border border-[#EAE0D0] hover:border-[#7B1131]/40 shadow-xs'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 right-0 bg-[#7B1131] text-[#F2D59B] text-[10px] font-extrabold uppercase tracking-widest py-1 px-4 rounded-bl-xl flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#C8A45D]" />
                  <span>Most Popular</span>
                </div>
              )}

              <div className="space-y-4">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors pr-16">
                  {pkg.name}
                </h3>

                <div className="p-4 rounded-xl bg-[#F7F4EF] border border-[#EAE0D0] space-y-2.5">
                  <div className="text-xs font-heading font-bold text-[#7B1131]">
                    Included:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#3A1D1D] font-medium">
                    {pkg.included.map((item, idx) => (
                      <li key={`${item}-${idx}`} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#7B1131] shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {pkg.priceDisplay && pkg.priceDisplay.trim().length > 0 && (
                  <div className="p-3.5 rounded-xl bg-[#FAF2F4] border border-[#7B1131]/20 flex items-center justify-between">
                    <span className="text-xs text-[#4A2E33] font-medium">
                      Session Rate / Price:
                    </span>
                    <span className="font-heading font-bold text-sm sm:text-base text-[#7B1131]">
                      {pkg.priceDisplay}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-[#EAE0D0]/80 mt-6">
                <button
                  type="button"
                  onClick={() =>
                    onRequestPricing(`${pkg.name} — Stay-In Confinement Nanny Support`)
                  }
                  className="w-full py-3 px-5 rounded-xl bg-[#7B1131] hover:bg-[#5E0C24] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer"
                >
                  <span>Request Pricing</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C8A45D] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 6: YOUR SCN BOOKING JOURNEY (#EEDDE2 BG + CREAM CARDS)
 * ============================================================================ */
interface NannyBookingJourneySectionProps {
  onBookNanny: () => void;
}

export function NannyBookingJourneySection({
  onBookNanny,
}: NannyBookingJourneySectionProps) {
  const { nannyPageData } = useCmsContent();
  const { journeySection } = nannyPageData;

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#EEDDE2] border-b border-[#E2CCD3]">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            {renderSectionHeading(journeySection.titlePrefix, journeySection.titleHighlight)}
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#5C3F44] leading-relaxed">
            {journeySection.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 items-stretch">
          {journeySection.steps.map((step, idx) => (
            <div
              key={step.id || idx}
              className="rounded-2xl bg-[#F7F4EF] border border-[#EAE0D0] p-6 flex flex-col justify-between space-y-4 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#7B1131] text-white font-heading font-extrabold text-xs">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] font-heading font-bold uppercase tracking-wider text-[#C8A45D]">
                    {step.stepNumber || `Step ${idx + 1}`}
                  </span>
                </div>

                <h3 className="font-heading text-base sm:text-lg font-bold text-[#7B1131] leading-snug">
                  {step.title}
                </h3>

                <p className="font-sans text-xs sm:text-[13px] text-[#4A2E33] leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-2">
          <button
            type="button"
            onClick={onBookNanny}
            className="px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#5E0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer inline-flex items-center gap-2 shadow-sm hover:scale-[1.02]"
          >
            <span>{journeySection.ctaText || 'Submit Your Request Now'}</span>
            <ArrowRight className="w-4 h-4 text-[#C8A45D]" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 8: EXPLORE RELATED SERVICES & CLASSES (#EEDDE2 BG + 4 CARDS)
 * ============================================================================ */
export function NannyRelatedSection() {
  const { nannyPageData } = useCmsContent();
  const { relatedSection } = nannyPageData;

  return (
    <section className="w-full bg-[#EEDDE2] text-[#3A1D1D] py-16 sm:py-20 lg:py-24 border-b border-[#E2CCD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#3A1D1D] leading-[1.15] mb-4 tracking-tight">
            {renderSectionHeading(relatedSection.titlePrefix, relatedSection.titleHighlight)}
          </h2>
          <p className="text-[#5C3F44] text-sm sm:text-base leading-[1.8] max-w-2xl mx-auto">
            {relatedSection.description}
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {relatedSection.cards.map((card) => (
            <article
              key={card.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#EAE1D5] hover:border-[#7B1131]/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="relative w-full aspect-[4/3] sm:h-[200px] overflow-hidden bg-[#F7F4EF]">
                <img
                  src={card.imgSrc}
                  alt={card.title}
                  style={{ objectPosition: card.imagePos || 'center center' }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#7B1131] group-hover:text-[#5A0C24] transition-colors leading-snug">
                    <Link href={card.linkHref} className="hover:underline">
                      {card.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#6E5652] leading-relaxed">
                    {card.description}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={card.linkHref}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#F7F4EF] group-hover:bg-[#7B1131] text-[#7B1131] group-hover:text-white font-heading font-bold text-xs tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 border border-[#EAE1D5] group-hover:border-[#7B1131]"
                  >
                    <span>{card.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

