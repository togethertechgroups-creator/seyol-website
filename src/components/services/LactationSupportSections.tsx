'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Globe,
  ShieldCheck,
  Users,
} from 'lucide-react';

/* ============================================================================
 * SECTION 2: BENEFITS SECTION (MAROON BG + 4 CREAM BOXES)
 * ============================================================================ */
const LACTATION_HIGHLIGHTS = [
  {
    id: '2-hour-session',
    title: '2-Hour Session',
    description:
      'Guided by certified childbirth educators and doulas with extensive experience in after-birth care.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Clock,
  },
  {
    id: 'certified-professionals',
    title: 'Certified Professionals',
    description:
      'Ample time to understand your concerns, observe feeding and practise different techniques.',
    iconBg: 'bg-[#E2D7FA]',
    iconColor: 'text-[#4C2A85]',
    Icon: ShieldCheck,
  },
  {
    id: 'partner-inclusive-support',
    title: 'Partner-Inclusive Support',
    description:
      'Equip your partner with knowledge and confidence to actively support your feeding journey.',
    iconBg: 'bg-[#BCEEEF]',
    iconColor: 'text-[#145C63]',
    Icon: Users,
  },
  {
    id: 'flexible-consultation-modes',
    title: 'Flexible Consultation Modes',
    description:
      'In-person sessions in Singapore and virtual sessions accessible from anywhere in the world.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Globe,
  },
];

export function LactationHighlightsSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
      <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {LACTATION_HIGHLIGHTS.map((card) => {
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
 * SECTION 3: WHAT WE'LL EXPLORE TOGETHER (CREAM BG + 5 ALTERNATING ROWS)
 * ============================================================================ */
function LactationExploreIllustration({ variant }: { variant: number }) {
  if (variant === 0) {
    // Understanding Breastfeeding
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
          fill="#F4E7CF"
        />
        <circle cx="106" cy="76" r="16" fill="#A66D54" />
        <path d="M90,74 C92,56 112,50 124,58 C130,64 128,78 120,84 Z" fill="#3A1D1D" />
        <path d="M76,166 C76,124 94,104 114,104 C136,104 152,124 154,166 Z" fill="#7B1131" />
        <ellipse
          cx="126"
          cy="132"
          rx="25"
          ry="14"
          transform="rotate(-16 126 132)"
          fill="#FFFDF8"
          stroke="#C89D4B"
          strokeWidth="2.2"
        />
        <circle cx="144" cy="122" r="9.5" fill="#C48F73" />
        <circle cx="170" cy="154" r="18" fill="#EEDDE2" stroke="#FAF6EE" strokeWidth="3" />
        <path
          d="M170,144 C170,144 163,153 163,157.5 C163,161.1 166.1,164 170,164 C173.9,164 177,161.1 177,157.5 C177,153 170,144 170,144 Z"
          fill="#7B1131"
        />
      </svg>
    );
  }
  if (variant === 1) {
    // Latching, Positions & Feeding Techniques
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
          fill="#F4E7CF"
        />
        <path d="M68,144 C82,118 114,104 148,112 C164,116 174,128 174,144 C174,162 146,174 114,172 C88,170 68,158 68,144 Z" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <circle cx="102" cy="126" r="13" fill="#C48F73" />
        <path d="M98,90 C112,78 134,80 144,94" stroke="#C89D4B" strokeWidth="3" fill="none" strokeLinecap="round" />
        <circle cx="164" cy="86" r="16" fill="#EEDDE2" stroke="#FAF6EE" strokeWidth="3" />
        <path d="M158,86 L163,91 L171,81" stroke="#7B1131" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (variant === 2) {
    // Common Breastfeeding Challenges
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M120,24 C174,24 216,64 216,118 C216,174 172,216 118,216 C64,216 24,174 26,118 C28,64 68,24 120,24 Z"
          fill="#F4E7CF"
        />
        <rect x="74" y="76" width="92" height="98" rx="14" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <rect x="92" y="64" width="56" height="18" rx="6" fill="#7B1131" />
        <path
          d="M120,104 C117,99 108,100 108,107 C108,114 120,122 120,122 C120,122 132,114 132,107 C132,100 123,99 120,104 Z"
          fill="#EEDDE2"
          stroke="#7B1131"
          strokeWidth="2"
        />
        <line x1="94" y1="138" x2="146" y2="138" stroke="#C89D4B" strokeWidth="3" strokeLinecap="round" />
        <line x1="94" y1="152" x2="132" y2="152" stroke="#EEDDE2" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 3) {
    // Milk Expression, Storage & Bottle Feeding
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
          fill="#F4E7CF"
        />
        <rect x="92" y="84" width="56" height="86" rx="14" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.6" />
        <rect x="104" y="68" width="32" height="16" rx="5" fill="#C89D4B" />
        <path d="M112,50 C112,44 128,44 128,50 L126,68 L114,68 Z" fill="#F2CFC0" stroke="#7B1131" strokeWidth="1.8" />
        <rect x="96" y="122" width="48" height="44" rx="10" fill="#FAF0E1" />
        <line x1="104" y1="104" x2="116" y2="104" stroke="#7B1131" strokeWidth="2" strokeLinecap="round" />
        <line x1="104" y1="116" x2="120" y2="116" stroke="#7B1131" strokeWidth="2" strokeLinecap="round" />
        <line x1="104" y1="128" x2="116" y2="128" stroke="#7B1131" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  // Partner Involvement & Support
  return (
    <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
      <path
        d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
        fill="#F4E7CF"
      />
      <circle cx="96" cy="94" r="14" fill="#A66D54" />
      <path d="M74,160 C74,132 84,118 96,118 C108,118 118,132 118,160 Z" fill="#7B1131" />
      <circle cx="144" cy="96" r="13" fill="#C48F73" />
      <path d="M122,160 C122,134 132,120 144,120 C156,120 166,134 166,160 Z" fill="#B6495E" />
      <circle cx="120" cy="140" r="16" fill="#FAF6EE" stroke="#C89D4B" strokeWidth="2.4" />
      <path
        d="M120,133 C117.6,130 113,131 113,134.8 C113,139 120,144 120,144 C120,144 127,139 127,134.8 C127,131 122.4,130 120,133 Z"
        fill="#7B1131"
      />
    </svg>
  );
}

const EXPLORE_FEEDING_ITEMS = [
  {
    id: 'understanding-breastfeeding',
    title: 'Understanding Breastfeeding',
    description:
      "Understand breastmilk production, milk supply, feeding cues and your baby's nutritional needs.",
  },
  {
    id: 'latching-positions',
    title: 'Latching, Positions & Feeding Techniques',
    description:
      'Explore different feeding positions and practical techniques to achieve a comfortable latch and effective feeding.',
  },
  {
    id: 'common-challenges',
    title: 'Common Breastfeeding Challenges',
    description:
      'Receive personalised guidance on concerns such as sore nipples, breast engorgement, feeding discomfort and low milk supply.',
  },
  {
    id: 'expression-storage-bottle',
    title: 'Milk Expression, Storage & Bottle Feeding',
    description:
      "Learn about breastmilk expression, pumping, storage, handling and incorporating bottle feeding into your baby's routine.",
  },
  {
    id: 'partner-involvement',
    title: 'Partner Involvement & Support',
    description:
      'Equip your partner with knowledge and techniques to actively support you and your baby during the feeding journey.',
  },
];

export function LactationExploreSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            What We&apos;ll{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Explore Together
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Our personalised sessions combine practical demonstrations and individual guidance to help you better understand your baby&apos;s feeding needs, address your concerns and establish a comfortable feeding routine.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {EXPLORE_FEEDING_ITEMS.map((item, idx) => {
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
                  <LactationExploreIllustration variant={idx} />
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
 * SECTION 4: POSITIVE FEEDING EXPERIENCE (CREAM BG + 4 #EEDDE2 CIRCLES)
 * ============================================================================ */
function CircularFeedingIcon({
  kind,
}: {
  kind: 'cues' | 'rhythm' | 'confidence' | 'support';
}) {
  return (
    <svg viewBox="0 0 64 64" className="w-11 h-11 text-[#7B1131]" aria-hidden="true">
      {kind === 'cues' && (
        <>
          <circle cx="32" cy="24" r="9" fill="none" stroke="currentColor" strokeWidth="2.6" />
          <path
            d="M17 48c2.5-8 8.5-12 15-12s12.5 4 15 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M44 16c3 2.5 4 6.5 2 10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </>
      )}
      {kind === 'rhythm' && (
        <>
          <circle cx="32" cy="32" r="16" fill="none" stroke="currentColor" strokeWidth="2.6" />
          <path
            d="M32 22v10l7 4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {kind === 'confidence' && (
        <>
          <path
            d="M32 13l4.6 9.4 10.4 1.5-7.5 7.3 1.8 10.3L32 36.6l-9.3 4.9 1.8-10.3-7.5-7.3 10.4-1.5L32 13z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
        </>
      )}
      {kind === 'support' && (
        <>
          <path
            d="M32 48s-15-9.5-15-20a8.5 8.5 0 0 1 15-5.4A8.5 8.5 0 0 1 47 28c0 10.5-15 20-15 20Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M27 29.5l3.5 3.5 6.5-6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

const POSITIVE_EXPERIENCE_BENEFITS: Array<{
  title: string;
  description: string;
  kind: 'cues' | 'rhythm' | 'confidence' | 'support';
}> = [
  {
    title: 'Understand Your Baby Better',
    description:
      "Recognise feeding cues, hunger signals and your baby's individual feeding patterns.",
    kind: 'cues',
  },
  {
    title: 'Find Your Feeding Rhythm',
    description:
      "Establish a feeding routine that accommodates your baby's needs and your lifestyle.",
    kind: 'rhythm',
  },
  {
    title: 'Build Lasting Confidence',
    description:
      'Develop knowledge and skills to manage feeding independently after your session.',
    kind: 'confidence',
  },
  {
    title: 'Breastfeeding & Lactation Support',
    description:
      'Receive personalised guidance to make your feeding journey more comfortable and confident.',
    kind: 'support',
  },
];

export function LactationPositiveExperienceSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            How We&apos;ll Help Create a{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Positive Feeding Experience
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Our sessions go beyond teaching techniques. We help you understand your baby&apos;s feeding behaviour, make informed decisions and feel more confident in managing everyday feeding routines.
          </p>
        </div>

        {/* Four Circular Benefit Illustrations (#EEDDE2 circles + Maroon SVG line art) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {POSITIVE_EXPERIENCE_BENEFITS.map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#EEDDE2] border border-[#DFC7CE] shadow-warm-sm flex items-center justify-center transition-transform duration-300 hover:scale-105">
                <CircularFeedingIcon kind={benefit.kind} />
              </div>
              <div className="space-y-1.5 max-w-[240px]">
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#7B1131]">
                  {benefit.title}
                </h3>
                <p className="font-sans text-xs sm:text-[13px] text-[#4A2E33] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 5: LACTATION & FEEDING SUPPORT – RIGHT FOR YOU?
 * ============================================================================ */
const LACTATION_AUDIENCE_LIST = [
  'Breastfeeding for the first time.',
  'Experiencing difficulties with latching or breastfeeding positions.',
  'Experiencing nipple soreness, engorgement or feeding discomfort.',
  "Concerned about breast milk supply or their baby's milk intake.",
  'Looking to introduce pumping or bottle feeding into their daily routine.',
  'Preparing to return to work while continuing breastfeeding.',
  'Looking to involve their partner more actively in the feeding journey.',
];

interface LactationRightForYouSectionProps {
  onBookLactation: () => void;
}

export function LactationRightForYouSection({
  onBookLactation,
}: LactationRightForYouSectionProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Care Image Card */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[420px]">
            <img
              src="/assets4/lactation-care.jpg"
              alt="Mother and Baby Lactation and Feeding Support"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Content Box (No top-right green circle icon) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-xl">
              Lactation &amp; Feeding Support{' '}
              <span
                className="italic font-serif font-bold text-[#F2D59B]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Right for You?
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>
                Every feeding journey comes with its own experiences and challenges. Whether you are preparing to breastfeed, navigating the early days of motherhood or experiencing difficulties with your existing feeding routine, our personalised sessions offer guidance tailored to you and your baby.
              </p>

              <p className="font-semibold text-white">
                Our feeding and lactation support service is ideal for mothers and families who are:
              </p>

              <ul className="space-y-2.5 pl-1">
                {LACTATION_AUDIENCE_LIST.map((item) => (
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
                onClick={onBookLactation}
                className="px-7 py-3 rounded-full border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book Your Lactation &amp; Feeding Support Session</span>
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
 * SECTION 8: EXPLORE RELATED SERVICES & CLASSES (#EEDDE2 BG + 4 CREAM CARDS)
 * ============================================================================ */
const LACTATION_RELATED_ITEMS = [
  {
    id: 'postpartum-massage-wrap',
    title: 'Postpartum Massage & Wrap',
    description:
      'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
    linkHref: '/services/postpartum-massage-and-wrap',
    actionText: 'Explore Service',
    imgSrc: '/assets4/postpartum-massage-wrap.jpg',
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
    id: 'traditional-baby-massage-bath-class',
    title: 'Traditional Baby Massage & Bath Class',
    description:
      'Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.',
    linkHref: '/classes/traditional-baby-massage-and-bath-workshop',
    actionText: 'Explore Class',
    imgSrc: '/assets4/baby massage.JPG',
    imagePos: 'center center',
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

export function LactationRelatedSection() {
  return (
    <section className="w-full bg-[#EEDDE2] text-[#3A1D1D] py-16 sm:py-20 lg:py-24 border-b border-[#E2CCD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#3A1D1D] leading-[1.15] mb-4 tracking-tight">
            Services &amp;{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Classes
            </span>
          </h2>
          <p className="text-[#5C3F44] text-sm sm:text-base leading-[1.8] max-w-2xl mx-auto">
            Discover other services and classes we recommend to complement your care and support your journey.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {LACTATION_RELATED_ITEMS.map((item) => (
            <article
              key={item.id}
              className="bg-[#FAF6EE] rounded-2xl overflow-hidden border border-[#EAE1D5] hover:border-[#7B1131]/40 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div className="relative w-full aspect-[4/3] sm:h-[200px] overflow-hidden bg-[#EFE6D7]">
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  style={{ objectPosition: item.imagePos }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#7B1131] group-hover:text-[#5A0C24] transition-colors leading-snug">
                    <Link href={item.linkHref} className="hover:underline">
                      {item.title}
                    </Link>
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#55403D] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={item.linkHref}
                    className="w-full py-2.5 px-4 rounded-xl bg-white group-hover:bg-[#7B1131] text-[#7B1131] group-hover:text-white font-heading font-bold text-xs tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 border border-[#EAE1D5] group-hover:border-[#7B1131]"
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
