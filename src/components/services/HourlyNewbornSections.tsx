'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Baby,
  Clock,
  HeartHandshake,
  Home,
} from 'lucide-react';

/* ============================================================================
 * SECTION 2: BENEFITS / FOUR FEATURE CARDS (MAROON BG + CREAM CARDS)
 * ============================================================================ */
const HOURLY_HIGHLIGHTS = [
  {
    id: 'flexible-hourly-care',
    title: 'Flexible Hourly Care',
    description:
      'Arrange care based on your preferred hours and daily requirements.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Clock,
  },
  {
    id: 'birth-to-12-months',
    title: 'Birth to 12 Months',
    description:
      "Personalised care that adapts to your baby's changing needs from birth to 12 months.",
    iconBg: 'bg-[#E2D7FA]',
    iconColor: 'text-[#4C2A85]',
    Icon: Baby,
  },
  {
    id: 'comprehensive-care',
    title: 'Comprehensive Care',
    description:
      'Support with massage, bathing, feeding, sleeping and everyday baby-care routines.',
    iconBg: 'bg-[#BCEEEF]',
    iconColor: 'text-[#145C63]',
    Icon: HeartHandshake,
  },
  {
    id: 'home-based-support',
    title: 'Home-Based Support',
    description:
      'Personalised care in the comfort and familiarity of your own home.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Home,
  },
];

export function HourlyHighlightsSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
      <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {HOURLY_HIGHLIGHTS.map((card) => {
            const IconComponent = card.Icon;
            return (
              <div
                key={card.id}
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
 * SECTION 3: WHAT YOUR CAREGIVER TAKES CARE OF (CREAM BG + 6 ILLUSTRATIONS)
 * ============================================================================ */
function HourlyCareIllustration({ variant }: { variant: number }) {
  if (variant === 0) {
    // Massage & Bath
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
          fill="#F4E7CF"
        />
        <path
          d="M58,126 L182,126 C178,162 156,180 120,180 C84,180 62,162 58,126 Z"
          fill="#7B1131"
        />
        <ellipse cx="120" cy="126" rx="62" ry="12" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <path
          d="M86,126 C98,132 108,120 120,126 C132,132 142,120 154,126"
          stroke="#C89D4B"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="96" cy="88" r="7" fill="#E2D7FA" />
        <circle cx="126" cy="76" r="9" fill="#BCEEEF" />
        <circle cx="150" cy="94" r="6" fill="#F2CFC0" />
      </svg>
    );
  }
  if (variant === 1) {
    // Feeding
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
          fill="#F4E7CF"
        />
        <rect x="94" y="84" width="52" height="86" rx="14" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.6" />
        <rect x="104" y="68" width="32" height="16" rx="5" fill="#C89D4B" />
        <path d="M112,50 C112,44 128,44 128,50 L126,68 L114,68 Z" fill="#F2CFC0" stroke="#7B1131" strokeWidth="1.8" />
        <rect x="98" y="122" width="44" height="44" rx="10" fill="#FAF0E1" />
        <line x1="104" y1="104" x2="116" y2="104" stroke="#7B1131" strokeWidth="2" strokeLinecap="round" />
        <line x1="104" y1="116" x2="120" y2="116" stroke="#7B1131" strokeWidth="2" strokeLinecap="round" />
        <line x1="104" y1="128" x2="116" y2="128" stroke="#7B1131" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 2) {
    // Soothing & Settling to Sleep
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M120,24 C174,24 216,64 216,118 C216,174 172,216 118,216 C64,216 24,174 26,118 C28,64 68,24 120,24 Z"
          fill="#F4E7CF"
        />
        <path
          d="M138,76 C116,80 100,98 100,120 C100,145 120,164 145,164 C156,164 166,160 174,154 C152,156 132,140 132,118 C132,101 140,86 154,78 C149,76 143,75 138,76 Z"
          fill="#7B1131"
        />
        <circle cx="84" cy="96" r="5" fill="#C89D4B" />
        <circle cx="164" cy="92" r="4" fill="#C89D4B" />
        <circle cx="154" cy="116" r="3.5" fill="#C89D4B" />
      </svg>
    );
  }
  if (variant === 3) {
    // Laundry
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
          fill="#F4E7CF"
        />
        <rect x="74" y="92" width="92" height="68" rx="14" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <rect x="88" y="108" width="64" height="14" rx="5" fill="#EEDDE2" />
        <rect x="88" y="128" width="64" height="14" rx="5" fill="#7B1131" />
        <circle cx="168" cy="80" r="16" fill="#D9ED82" stroke="#FAF6EE" strokeWidth="3" />
        <path d="M161,80 L166,85 L175,75" stroke="#3F5913" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (variant === 4) {
    // Bottle Sterilisation
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
          fill="#F4E7CF"
        />
        <rect x="84" y="88" width="72" height="78" rx="16" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <rect x="96" y="104" width="18" height="44" rx="6" fill="#EEDDE2" stroke="#7B1131" strokeWidth="1.8" />
        <rect x="126" y="104" width="18" height="44" rx="6" fill="#BCEEEF" stroke="#7B1131" strokeWidth="1.8" />
        <path d="M106,74 C104,67 110,60 106,54" stroke="#C89D4B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M134,74 C132,67 138,60 134,54" stroke="#C89D4B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  // Diaper Changes
  return (
    <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
      <path
        d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
        fill="#F4E7CF"
      />
      <path
        d="M72,96 L168,96 L162,134 C156,158 140,168 120,168 C100,168 84,158 78,134 Z"
        fill="#FFFDF8"
        stroke="#7B1131"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <rect x="76" y="96" width="88" height="16" rx="4" fill="#EEDDE2" />
      <circle cx="90" cy="104" r="3" fill="#7B1131" />
      <circle cx="150" cy="104" r="3" fill="#7B1131" />
      <circle cx="164" cy="154" r="18" fill="#EEDDE2" stroke="#FAF6EE" strokeWidth="3" />
      <path
        d="M164,146 C161.5,143 156,143.8 156,148.5 C156,153.5 164,159 164,159 C164,159 172,153.5 172,148.5 C172,143.8 166.5,143 164,146 Z"
        fill="#7B1131"
      />
    </svg>
  );
}

const CAREGIVER_TASKS = [
  {
    id: 'massage-bath',
    title: 'Massage & Bath',
    description:
      "A soothing massage followed by a refreshing bath, dressing and grooming as part of your baby's daily care routine.",
  },
  {
    id: 'feeding',
    title: 'Feeding',
    description:
      "Attending to your baby's feeding needs and keeping track of feeding times and intake, in accordance with your preferred feeding method and routine.",
  },
  {
    id: 'soothing-sleep',
    title: 'Soothing & Settling to Sleep',
    description:
      "Attending to your baby's sleep cues, providing comfort and helping your baby settle for naps.",
  },
  {
    id: 'laundry',
    title: 'Laundry',
    description:
      "Washing, drying and folding your baby's clothes, towels and other baby-related items.",
  },
  {
    id: 'bottle-sterilisation',
    title: 'Bottle Sterilisation',
    description:
      "Cleaning and sterilising your baby's feeding bottles once per day.",
  },
  {
    id: 'diaper-changes',
    title: 'Diaper Changes',
    description:
      'Regular diaper changes and cleaning to keep your baby fresh and comfortable throughout the day.',
  },
];

export function HourlyCareSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            What Your Caregiver{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Takes Care Of
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            From massage and bathing to feeding, settling your baby to sleep and managing baby-related household tasks, our caregivers provide dedicated support with your baby&apos;s everyday needs.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {CAREGIVER_TASKS.map((item, idx) => {
            const textFirst = idx % 2 === 0;
            return (
              <div
                key={item.id}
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
                  <HourlyCareIllustration variant={idx} />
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
 * SECTION 4: HOURLY NEWBORN SUPPORT – RIGHT FOR YOU?
 * ============================================================================ */
const HOURLY_AUDIENCE_LIST = [
  'You need additional support during or after your confinement period.',
  'You require a few uninterrupted hours to rest or recover.',
  'You are returning to work or working from home.',
  'You have limited family support during the day.',
  'You need temporary support when your helper is unavailable.',
  'You have older children who also require your attention.',
  "You need occasional assistance with your baby's daily care routine.",
  'You prefer flexible care rather than a stay-in confinement nanny.',
];

interface HourlyRightForYouSectionProps {
  onBookHourly: () => void;
}

export function HourlyRightForYouSection({
  onBookHourly,
}: HourlyRightForYouSectionProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Care Image Card */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[420px]">
            <img
              src="/assets4/hourly new born.JPG"
              alt="Hourly Newborn Care Support"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Content Box (No top-right green circle icon) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-xl">
              Is Hourly Newborn Support{' '}
              <span
                className="italic font-serif font-bold text-[#F2D59B]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Right for You?
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>
                Our hourly care service is ideal for families who need additional support with their baby&apos;s daily care without committing to a full-time caregiver.
              </p>

              <p className="font-semibold text-white">
                This service may be right for you if:
              </p>

              <ul className="space-y-2.5 pl-1">
                {HOURLY_AUDIENCE_LIST.map((item) => (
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
                onClick={onBookHourly}
                className="px-7 py-3 rounded-full border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Request a Caregiver</span>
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
 * SECTION 6: EXPLORE RELATED SERVICES & CLASSES (#EEDDE2 BG + 3 CARDS)
 * ============================================================================ */
const HOURLY_RELATED_ITEMS = [
  {
    id: 'infant-massage-bath',
    title: 'Signature Infant Massage & Bath',
    description:
      'Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.',
    linkHref: '/services/infant-massage-and-bath',
    actionText: 'Explore Service',
    imgSrc: '/assets4/sleeping-newborn-heritage.jpg',
    imagePos: 'center center',
  },
  {
    id: 'stay-in-confinement-nanny',
    title: 'Stay-In Confinement Nanny',
    description:
      'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
    linkHref: '/services/stay-in-confinement-nanny-support',
    actionText: 'Explore Service',
    imgSrc: '/assets4/stay-in-confinement-nanny.jpg',
    imagePos: '55% 35%',
  },
  {
    id: 'family-helper-newborn-care-class',
    title: 'Family & Helper Newborn Care Class',
    description:
      'Newborn care training for family members and helpers, covering safe handling, swaddling, burping, soothing and everyday baby-care routines.',
    linkHref: '/classes/partner-and-family-preparation-for-baby',
    actionText: 'Explore Class',
    imgSrc: '/images/newborn-handling.jpg',
    imagePos: 'center center',
  },
];

export function HourlyRelatedSection() {
  return (
    <section className="w-full bg-[#EEDDE2] text-[#3A1D1D] py-16 sm:py-20 lg:py-24 border-b border-[#E2CCD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#3A1D1D] leading-[1.15] mb-4 tracking-tight">
            Explore Related{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Services &amp; Classes
            </span>
          </h2>
          <p className="text-[#5C3F44] text-sm sm:text-base leading-[1.8] max-w-2xl mx-auto">
            Discover other services and classes we recommend to complement your care and support your journey.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 max-w-6xl mx-auto items-stretch">
          {HOURLY_RELATED_ITEMS.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#EAE1D5] hover:border-[#7B1131]/40 shadow-[0_8px_30px_rgba(58,29,29,0.06)] hover:shadow-[0_20px_45px_rgba(58,29,29,0.14)] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div className="relative w-full aspect-[4/3] sm:h-[220px] overflow-hidden bg-[#FAF6EE]">
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  style={{ objectPosition: item.imagePos }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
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
