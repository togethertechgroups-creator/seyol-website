'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Globe,
  Layers,
  ShieldCheck,
} from 'lucide-react';

/* ============================================================================
 * SECTION 2: CONSULTATION FEATURE CARDS (MAROON BG + 4 CREAM BOXES)
 * ============================================================================ */
const CONSULTATION_HIGHLIGHTS = [
  {
    id: '30-minute-consultation',
    title: '30-Minute Consultation',
    description: 'Focused, one-to-one session to discuss your questions.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Clock,
  },
  {
    id: 'certified-professionals',
    title: 'Certified Professionals',
    description: 'Consultations conducted by certified childbirth educators and doulas.',
    iconBg: 'bg-[#E2D7FA]',
    iconColor: 'text-[#4C2A85]',
    Icon: ShieldCheck,
  },
  {
    id: 'support-across-every-stage',
    title: 'Support Across Every Stage',
    description:
      'Guidance from pregnancy planning and childbirth preparation to postpartum recovery and childcare.',
    iconBg: 'bg-[#BCEEEF]',
    iconColor: 'text-[#145C63]',
    Icon: Layers,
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

export function ConsultationHighlightsSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
      <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {CONSULTATION_HIGHLIGHTS.map((card) => {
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
 * SECTION 3: WHAT CAN WE HELP YOU WITH (CREAM BG + 4 ALTERNATING ROWS)
 * ============================================================================ */
function ConsultationIllustration({ variant }: { variant: number }) {
  if (variant === 0) {
    // Gain Clarity (Discussion & Lightbulb Insight Motif)
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
          fill="#F4E7CF"
        />
        <rect x="64" y="80" width="84" height="58" rx="14" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <path d="M84,138 L78,154 L98,138" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="152" cy="120" r="24" fill="#EEDDE2" stroke="#FAF6EE" strokeWidth="3" />
        <path
          d="M152,107 C146,107 142,111.5 142,116.5 C142,120.5 145,123 147,125.5 L157,125.5 C159,123 162,120.5 162,116.5 C162,111.5 158,107 152,107 Z"
          fill="#7B1131"
        />
        <line x1="148" y1="130" x2="156" y2="130" stroke="#C89D4B" strokeWidth="3" strokeLinecap="round" />
        <line x1="82" y1="100" x2="128" y2="100" stroke="#7B1131" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="82" y1="114" x2="116" y2="114" stroke="#C89D4B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 1) {
    // Receive Practical Guidance (Checklist & Notes Motif)
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
          fill="#F4E7CF"
        />
        <rect x="74" y="66" width="92" height="110" rx="14" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <rect x="94" y="56" width="52" height="16" rx="5" fill="#7B1131" />
        <circle cx="96" cy="98" r="7" fill="#D9ED82" stroke="#3F5913" strokeWidth="1.8" />
        <path d="M93,98 L95,100 L100,95" stroke="#3F5913" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <line x1="112" y1="98" x2="148" y2="98" stroke="#7B1131" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="96" cy="124" r="7" fill="#EEDDE2" stroke="#7B1131" strokeWidth="1.8" />
        <path d="M93,124 L95,126 L100,121" stroke="#7B1131" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <line x1="112" y1="124" x2="144" y2="124" stroke="#7B1131" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="96" cy="150" r="7" fill="#BCEEEF" stroke="#145C63" strokeWidth="1.8" />
        <path d="M93,150 L95,152 L100,147" stroke="#145C63" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <line x1="112" y1="150" x2="140" y2="150" stroke="#7B1131" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 2) {
    // Make Informed Decisions (Balanced Path & Clarity Motif)
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M120,24 C174,24 216,64 216,118 C216,174 172,216 118,216 C64,216 24,174 26,118 C28,64 68,24 120,24 Z"
          fill="#F4E7CF"
        />
        <circle cx="120" cy="120" r="46" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <path d="M120,86 L130,120 L120,154 L110,120 Z" fill="#EEDDE2" stroke="#7B1131" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="120,86 128,120 112,120" fill="#7B1131" />
        <circle cx="120" cy="120" r="6" fill="#C89D4B" />
      </svg>
    );
  }
  // Identify Your Next Steps (Guided Roadmap Motif)
  return (
    <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
      <path
        d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
        fill="#F4E7CF"
      />
      <path
        d="M72,158 C88,122 114,142 132,114 C146,92 156,94 170,78"
        stroke="#7B1131"
        strokeWidth="3.5"
        strokeDasharray="6 5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="72" cy="158" r="12" fill="#EEDDE2" stroke="#7B1131" strokeWidth="2.4" />
      <circle cx="124" cy="122" r="12" fill="#FFFDF8" stroke="#C89D4B" strokeWidth="2.4" />
      <circle cx="170" cy="78" r="15" fill="#7B1131" />
      <path d="M164,78 L168,82 L177,73" stroke="#FAF6EE" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CONSULTATION_HELP_ITEMS = [
  {
    id: 'gain-clarity',
    title: 'Gain Clarity',
    description:
      'Find answers to your questions and better understand the concerns you are experiencing.',
  },
  {
    id: 'receive-practical-guidance',
    title: 'Receive Practical Guidance',
    description:
      'Take away relevant recommendations that you can incorporate into your everyday routine.',
  },
  {
    id: 'make-informed-decisions',
    title: 'Make Informed Decisions',
    description:
      'Understand your available options and make decisions that align with your needs and preferences.',
  },
  {
    id: 'identify-next-steps',
    title: 'Identify Your Next Steps',
    description:
      'Discover suitable care options, resources and further support based on your individual circumstances.',
  },
];

export function ConsultationHelpSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            What Can We{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Help You With
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Our general consultation gives you the opportunity to discuss questions and concerns at any stage of your pregnancy and parenthood journey. Each session is centred around your individual needs and helps you identify the next steps that are right for you.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {CONSULTATION_HELP_ITEMS.map((item, idx) => {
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
                  <div className="text-[11px] font-heading font-bold uppercase tracking-widest text-[#C89D4B]">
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
                  <ConsultationIllustration variant={idx} />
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
 * SECTION 4: IS GENERAL CONSULTATION RIGHT FOR YOU?
 * ============================================================================ */
const CONSULTATION_AUDIENCE_LIST = [
  'Unsure how to prepare for pregnancy or parenthood.',
  'Looking for guidance on pregnancy, childbirth or postpartum care.',
  'Overwhelmed by conflicting advice from family, friends and online sources.',
  'Seeking clarity on traditional Indian mother and baby care practices.',
  "Experiencing uncertainties about their baby's care routine.",
  'Seeking professional guidance before making important care decisions.',
];

export function ConsultationRightForYouSection() {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Consultation Image */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[420px]">
            <img
              src="/assets4/Care Guidance Consultation.JPG"
              alt="SEYOL General Consultation"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Content Box (No green corner circle icon) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-xl">
              Is General Consultation{' '}
              <span
                className="italic font-serif font-bold text-[#F2D59B]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Right for You?
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>
                With so much information available, it can be difficult to determine what is relevant to your individual circumstances. Our 30-minute general consultation provides time to discuss your concerns, clarify uncertainties and receive personalised guidance from experienced professionals.
              </p>

              <p className="font-semibold text-white">
                Our general consultation is ideal for individuals and families who are:
              </p>

              <ul className="space-y-2.5 pl-1">
                {CONSULTATION_AUDIENCE_LIST.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FAF6EE] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Link
                href="/book/general-consultation"
                className="px-7 py-3 rounded-full border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2"
              >
                <span>Book Your General Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 6: RELATED SERVICES & CLASSES (#EEDDE2 BG + 3 CARDS)
 * ============================================================================ */
const CONSULTATION_RELATED_ITEMS = [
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
    id: 'traditional-baby-massage-bath-class',
    title: 'Traditional Baby Massage & Bath Class',
    description:
      'Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.',
    linkHref: '/classes/traditional-baby-massage-and-bath-workshop',
    actionText: 'Explore Class',
    imgSrc: '/assets4/baby massage.JPG',
    imagePos: 'center center',
  },
];

export function ConsultationRelatedSection() {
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
          {CONSULTATION_RELATED_ITEMS.map((item) => (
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
