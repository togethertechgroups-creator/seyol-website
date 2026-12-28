'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Baby,
  Check,
  Clock,
  Droplets,
  MapPin,
  Moon,
  Sparkles,
} from 'lucide-react';
import motherBabyImg from '../../assets4/mother and baby.jpg';
import postpartumImg from '../../assets4/Postpartum Massage & Wrap.JPG';
import newbornClassImg from '../../assets4/new born baby care.jpg';

/* ============================================================================
 * SECTION 2: SERVICE BENEFITS / INFORMATION CARDS (MAROON BG + CREAM BOXES)
 * ============================================================================ */
const INFANT_INFO_CARDS = [
  {
    title: '50-Minute Session',
    description:
      "A 60-minute session of traditional Indian postpartum care suited for your body's changing needs.",
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Clock,
  },
  {
    title: 'From the Newborn Stage',
    description:
      "Sessions can typically begin from the day after hospital discharge, depending on your baby's health and your preference.",
    iconBg: 'bg-[#E2D7FA]',
    iconColor: 'text-[#4C2A85]',
    Icon: Baby,
  },
  {
    title: 'Personalised Care',
    description:
      "Massage techniques, bathing methods and care routines adapted to your baby's age, developmental stage and individual needs.",
    iconBg: 'bg-[#BCEEEF]',
    iconColor: 'text-[#145C63]',
    Icon: Sparkles,
  },
  {
    title: 'In the Comfort of Your Home',
    description:
      'Professional newborn care services at your doorstep anywhere across Singapore.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: MapPin,
  },
];

export function InfantHighlightsSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
      <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {INFANT_INFO_CARDS.map((card) => {
            const IconComponent = card.Icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl bg-[#FAF6EE] border border-[#EAE0D0] p-6 sm:p-7 shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-start"
              >
                <div
                  className={`w-11 h-11 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center mb-5 shrink-0`}
                >
                  <IconComponent className="w-5 h-5 stroke-[1.9]" />
                </div>
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#3D1B22] mb-2.5">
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
 * SECTION 3: INSIDE YOUR SIGNATURE CARE ROUTINE (CREAM BG + 4 ALTERNATING ROWS)
 * ============================================================================ */
function InfantOilMassageIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
        fill="#F4E7CF"
      />
      {/* Warm Oil Dropper Bottle */}
      <rect x="68" y="88" width="44" height="72" rx="12" fill="#7B1131" />
      <rect x="81" y="72" width="18" height="16" rx="4" fill="#C89D4B" />
      <path d="M84,60 L96,60 L93,72 L87,72 Z" fill="#4A251B" />
      <circle cx="90" cy="124" r="11" fill="#FAF6EE" />
      <path
        d="M90,117 C90,117 85,123 85,126.5 C85,129.3 87.2,131.5 90,131.5 C92.8,131.5 95,129.3 95,126.5 C95,123 90,117 90,117 Z"
        fill="#C89D4B"
      />
      {/* Peaceful Baby Wrapped on Cushion */}
      <ellipse cx="148" cy="154" rx="44" ry="22" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.2" />
      <circle cx="136" cy="126" r="14" fill="#C48F73" />
      <ellipse cx="152" cy="148" rx="26" ry="14" fill="#F2CFC0" />
      <path
        d="M128,96 C140,86 156,88 166,98"
        stroke="#C89D4B"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function InfantBathIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
        fill="#F4E7CF"
      />
      {/* Traditional Warm Bath Basin */}
      <path
        d="M58,126 L182,126 C178,162 156,180 120,180 C84,180 62,162 58,126 Z"
        fill="#7B1131"
      />
      <ellipse cx="120" cy="126" rx="62" ry="12" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
      {/* Gentle Water Ripples & Drops */}
      <path
        d="M84,126 C96,132 108,120 120,126 C132,132 144,120 156,126"
        stroke="#C89D4B"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="96" cy="90" r="6" fill="#E2D7FA" />
      <circle cx="124" cy="78" r="8" fill="#BCEEEF" />
      <circle cx="148" cy="94" r="5" fill="#F2CFC0" />
      <path
        d="M120,96 C120,96 111,107 111,112 C111,116.5 115,120 120,120 C125,120 129,116.5 129,112 C129,107 120,96 120,96 Z"
        fill="#B6495E"
      />
    </svg>
  );
}

function InfantSwaddlingIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M120,26 C174,26 216,66 216,120 C216,174 172,216 118,216 C64,216 24,174 26,120 C28,66 68,26 120,26 Z"
        fill="#F4E7CF"
      />
      {/* Snug Cotton Swaddle Fold */}
      <path
        d="M84,104 C84,88 100,78 120,78 C140,78 156,88 156,104 L162,158 C162,174 144,186 120,186 C96,186 78,174 78,158 Z"
        fill="#FFFDF8"
        stroke="#7B1131"
        strokeWidth="2.4"
      />
      <circle cx="120" cy="96" r="18" fill="#C48F73" />
      <path
        d="M110,90 C114,82 126,82 130,90"
        stroke="#4A251B"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Diagonal Swaddle Wrapping Ribbon */}
      <path d="M80,124 L158,154 L154,172 L78,144 Z" fill="#EEDDE2" />
      <path d="M160,124 L82,154 L86,172 L162,144 Z" fill="#B6495E" opacity="0.85" />
      <circle cx="166" cy="76" r="16" fill="#D9ED82" stroke="#FAF6EE" strokeWidth="3" />
      <path
        d="M166,70 C164,67 159.5,68 159.5,72 C159.5,76 166,80 166,80 C166,80 172.5,76 172.5,72 C172.5,68 168,67 166,70 Z"
        fill="#3F5913"
      />
    </svg>
  );
}

function InfantAddOnIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M118,24 C174,22 216,64 214,120 C212,174 172,216 116,216 C62,216 24,174 24,118 C24,64 66,26 118,24 Z"
        fill="#F4E7CF"
      />
      {/* Traditional Brass Sambirani Holder */}
      <path d="M90,140 L150,140 L138,164 L102,164 Z" fill="#C89D4B" />
      <ellipse cx="120" cy="140" rx="32" ry="8" fill="#7B1131" />
      <rect x="98" y="164" width="44" height="8" rx="4" fill="#7B1131" />
      {/* Gentle Aromatic Steam Curves */}
      <path
        d="M104,124 C98,108 112,96 106,80"
        stroke="#7B1131"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M120,122 C114,104 128,92 122,74"
        stroke="#B6495E"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M136,124 C130,108 144,96 138,80"
        stroke="#C89D4B"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function InfantRoutineSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        {/* Heading + Intro */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            Inside Your{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Signature Care Routine
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Rooted in traditional Indian postpartum practices, our treatments bring together massage, abdominal wrapping and curated traditional herbal treatments to support mothers during their confinement period.
          </p>
        </div>

        {/* 4 Alternating Routine Blocks */}
        <div className="space-y-12 sm:space-y-16">
          {/* 1. Full-Body Oil Massage */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Full-Body Oil Massage
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                A traditional full-body massage using warmed oil, with gentle massage strokes and exercise to encourage relaxation and digestion.
              </p>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <InfantOilMassageIllustration />
            </div>
          </div>

          {/* 2. Traditional Indian Baby Bath */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5 flex justify-center order-2 md:order-1">
              <InfantBathIllustration />
            </div>
            <div className="md:col-span-7 space-y-3 order-1 md:order-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Traditional Indian Baby Bath
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                A warm, soothing bath using the traditional Indian lap bathing method or alternative bathing methods based on your baby&apos;s needs and your preference.
              </p>
            </div>
          </div>

          {/* 3. Dressing & Swaddling */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Dressing &amp; Swaddling
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Following the bath, your baby is dried, dressed and swaddled, making them feel comfortable and settled.
              </p>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <InfantSwaddlingIllustration />
            </div>
          </div>

          {/* 4. Traditional Add-On Treatments */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5 flex justify-center order-2 md:order-1">
              <InfantAddOnIllustration />
            </div>
            <div className="md:col-span-7 space-y-3 order-1 md:order-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Traditional Add-On Treatments
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Complete your baby&apos;s traditional Indian care routine with optional add-on treatments, including{' '}
                <a
                  href="https://www.youtube.com/watch?v=m1JhJ6uzfZE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#7B1131] underline-offset-2 font-semibold text-[#7B1131] hover:text-[#5E0C24] transition-colors"
                >
                  Sambirani Smoke Therapy
                </a>{' '}
                and Urai Marunthu, bringing cherished traditional practices into modern-day newborn care.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 4: HOW WE'LL SUPPORT YOUR BABY'S GROWTH & WELL-BEING (#EEDDE2 CIRCLES)
 * ============================================================================ */
const BABY_GROWTH_BENEFITS = [
  {
    title: 'Promote Restful Sleep',
    description:
      'Encourage relaxation and help your baby settle into a sleep routine.',
    Icon: Moon,
  },
  {
    title: 'Support Healthy Digestion',
    description:
      'Encourage natural bowel movements and relieve trapped wind.',
    Icon: Droplets,
  },
  {
    title: 'Encourage Growth & Development',
    description:
      'Stimulate sensory awareness, body coordination and physical development.',
    Icon: Sparkles,
  },
];

export function InfantGrowthSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-5xl mx-auto space-y-12 sm:space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#7B1131] tracking-tight leading-tight">
            How We&apos;ll Support Your Baby&apos;s Growth &amp; Well-being
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            The early months of your baby&apos;s life are filled with rapid growth and development. Our entire routine focuses on helping support your baby&apos;s overall well-being during these important early months.
          </p>
        </div>

        {/* Circular Benefit Cards (#EEDDE2 Circles + Maroon Icons) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
          {BABY_GROWTH_BENEFITS.map((benefit) => {
            const IconComponent = benefit.Icon;
            return (
              <div
                key={benefit.title}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#EEDDE2] border border-[#DFC7CE] shadow-warm-sm flex items-center justify-center transition-transform duration-300 hover:scale-105">
                  <IconComponent className="w-11 h-11 text-[#7B1131] stroke-[1.8]" />
                </div>
                <div className="space-y-1.5 max-w-[260px]">
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#7B1131]">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-[#4A2E33] leading-relaxed">
                    {benefit.description}
                  </p>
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
 * SECTION 5: INFANT MASSAGE & BATH – RIGHT FOR YOUR BABY?
 * ============================================================================ */
const INFANT_AUDIENCE_LIST = [
  'Welcoming a newborn into their home.',
  'Looking to establish a regular massage and bathing routine.',
  "Looking to improve their baby's sleep and relaxation.",
  "Looking to encourage their baby's physical and sensory development.",
  'Seeking professional assistance with everyday infant care.',
  'Looking to incorporate traditional Indian baby care into their modern lifestyle.',
];

interface InfantRightForYouSectionProps {
  onBookInfant: () => void;
}

export function InfantRightForYouSection({
  onBookInfant,
}: InfantRightForYouSectionProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Care Image Card */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[420px]">
            <img
              src="/assets4/baby bath.jpg"
              alt="Signature Infant Massage and Traditional Baby Bath"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Content Box (Green circle removed) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-5">
            <h2
              className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-lg"
              style={{ color: '#FFFFFF' }}
            >
              Is Infant Massage &amp; Bath{' '}
              <span
                className="italic font-serif font-bold text-[#F2D59B]"
                style={{ fontFamily: "'Times New Roman', Times, serif", color: '#F2D59B' }}
              >
                Right for Your Baby?
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>
                From the first days at home to the exciting milestones of infancy, your baby&apos;s care needs continue to evolve. Our signature infant massage and bath service offers personalised care while helping families establish a daily routine.
              </p>

              <p className="font-semibold text-white">
                Our infant massage and bath service is ideal for families who are:
              </p>

              <ul className="space-y-2.5 pl-1">
                {INFANT_AUDIENCE_LIST.map((item) => (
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
                onClick={onBookInfant}
                className="px-7 py-3 rounded-full border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book Your Infant Massage &amp; Bath</span>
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
 * SECTION 6: EXPLORE OUR PACKAGES (SIMB PACKAGE 1 TO 5)
 * ============================================================================ */
const SIMB_PACKAGES = [
  {
    id: 'simb-pkg-1',
    name: 'SIMB Package 1',
    sessionText: '10 Sessions of Infant Massage & Bath.',
    mostPopular: false,
  },
  {
    id: 'simb-pkg-2',
    name: 'SIMB Package 2',
    sessionText: '15 Sessions of Infant Massage & Bath.',
    mostPopular: false,
  },
  {
    id: 'simb-pkg-3',
    name: 'SIMB Package 3',
    sessionText: '20 Sessions of Infant Massage & Bath.',
    mostPopular: false,
  },
  {
    id: 'simb-pkg-4',
    name: 'SIMB Package 4',
    sessionText: '30 Sessions of Infant Massage & Bath.',
    mostPopular: true,
  },
  {
    id: 'simb-pkg-5',
    name: 'SIMB Package 5',
    sessionText: '40 Sessions of Infant Massage & Bath.',
    mostPopular: false,
  },
];

interface InfantPackagesSectionProps {
  onRequestPricing: (packageName: string) => void;
}

export function InfantPackagesSection({
  onRequestPricing,
}: InfantPackagesSectionProps) {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#7B1131] tracking-tight">
            Explore Our Packages
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Every baby&apos;s care journey is different. Our flexible infant massage and bath packages allow you to choose between a single session and ongoing care throughout your baby&apos;s early months.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto items-stretch">
          {SIMB_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-3xl p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 relative overflow-hidden ${
                pkg.mostPopular
                  ? 'border-2 border-[#7B1131] shadow-warm-xl ring-4 ring-[#7B1131]/10'
                  : 'border border-[#EAE0D0] hover:border-[#7B1131]/40 shadow-warm-sm hover:shadow-warm-lg'
              }`}
            >
              {pkg.mostPopular && (
                <div className="absolute top-0 right-0 bg-[#7B1131] text-[#F2D59B] text-[10px] font-extrabold uppercase tracking-widest py-1 px-4 rounded-bl-2xl shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F2D59B]" />
                  <span>Most Popular</span>
                </div>
              )}

              <div className="space-y-5">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#3D1B22] group-hover:text-[#7B1131] transition-colors pr-16">
                  {pkg.name}
                </h3>

                <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EAE0D0] space-y-2.5">
                  <div className="text-xs font-heading font-bold text-[#7B1131]">
                    Included:
                  </div>
                  <div className="flex items-start gap-2 text-xs sm:text-[13px] text-[#3D1B22] font-medium">
                    <Check className="w-4 h-4 text-[#7B1131] shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{pkg.sessionText}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#EAE0D0]/80 mt-6">
                <button
                  type="button"
                  onClick={() =>
                    onRequestPricing(`${pkg.name} — Signature Infant Massage & Bath`)
                  }
                  className="w-full py-3 px-5 rounded-2xl bg-[#7B1131] hover:bg-[#5E0C24] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-warm-sm hover:shadow-warm-md transition-all duration-300 cursor-pointer"
                >
                  <span>Request Pricing</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F2D59B] group-hover:translate-x-1 transition-transform" />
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
 * SECTION 8: EXPLORE RELATED SERVICES & CLASSES (#EEDDE2 BG + 3 CARDS)
 * ============================================================================ */
const INFANT_RELATED_ITEMS = [
  {
    id: 'mother-baby-combo',
    title: 'Mother & Baby Combo Packages',
    description:
      'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
    linkHref: '/services/mother-and-baby-combo-packages',
    actionText: 'Explore Service',
    imgSrc: motherBabyImg,
    imagePos: 'center top',
  },
  {
    id: 'postpartum-massage-wrap',
    title: 'Postpartum Massage & Wrap',
    description:
      'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
    linkHref: '/services/postpartum-massage-and-wrap',
    actionText: 'Explore Service',
    imgSrc: postpartumImg,
    imagePos: 'center center',
  },
  {
    id: 'newborn-care-class',
    title: 'Newborn Care Class For New Parents',
    description:
      'Develop practical skills in newborn feeding, diapering, bathing, soothing and everyday care to confidently navigate the early days of parenthood.',
    linkHref: '/classes/newborn-care-essentials-for-modern-parents',
    actionText: 'Explore Class',
    imgSrc: newbornClassImg,
    imagePos: 'center center',
  },
];

export function InfantRelatedSection() {
  return (
    <section className="w-full bg-[#EEDDE2] text-[#3A1D1D] py-16 sm:py-20 lg:py-24 border-b border-[#E2CCD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#7B1131] leading-[1.15] mb-4 tracking-tight">
            Explore Related Services &amp; Classes
          </h2>
          <p className="text-[#5C3F44] text-sm sm:text-base leading-[1.8] max-w-2xl mx-auto">
            Discover other services and classes we recommend to complement your care and support your journey.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 max-w-6xl mx-auto items-stretch">
          {INFANT_RELATED_ITEMS.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#EAE1D5] hover:border-[#7B1131]/40 shadow-[0_8px_30px_rgba(58,29,29,0.06)] hover:shadow-[0_20px_45px_rgba(58,29,29,0.14)] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div className="relative w-full aspect-[4/3] sm:h-[220px] overflow-hidden bg-[#FAF6EE]">
                <Image
                  src={item.imgSrc}
                  alt={item.title}
                  fill
                  unoptimized
                  style={{ objectPosition: item.imagePos }}
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-heading text-lg sm:text-[19px] font-extrabold text-[#7B1131] group-hover:text-[#5A0C24] transition-colors leading-snug">
                    <Link href={item.linkHref} className="hover:underline">
                      {item.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#6E5652] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={item.linkHref}
                    className="w-full py-3 px-4 rounded-xl bg-[#FAF6EE] group-hover:bg-[#7B1131] text-[#7B1131] group-hover:text-white font-heading font-bold text-xs tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 border border-[#EAE1D5] group-hover:border-[#7B1131] shadow-2xs hover:scale-[1.02]"
                  >
                    <span>{item.actionText}</span>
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
