'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Clock, Heart, ShieldCheck, Users } from 'lucide-react';
import prenatalImg from '../../assets4/Prenatal Massage.jpg';
import postpartumImg from '../../assets4/Postpartum Massage & Wrap.JPG';
import babyMassageImg from '../../assets4/baby massage.JPG';

/* ============================================================================
 * SECTION 2: BIRTH DOULA HIGHLIGHTS (MAROON BG + 4 CREAM BOXES)
 * ============================================================================ */
const DOULA_HIGHLIGHTS = [
  {
    title: 'Certified Birth Doulas',
    description:
      'Professional birth support from trained and certified doulas, respecting your individual birth preferences.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: ShieldCheck,
  },
  {
    title: '24/7 On-Call Support',
    description:
      'On-call availability from 37 weeks of pregnancy as you approach your expected delivery date.',
    iconBg: 'bg-[#E2D7FA]',
    iconColor: 'text-[#4C2A85]',
    Icon: Clock,
  },
  {
    title: 'Complete Doula Team',
    description:
      'A primary doula with a backup doula in place to ensure continuity of care in the event of unforeseen circumstances.',
    iconBg: 'bg-[#BCEEEF]',
    iconColor: 'text-[#145C63]',
    Icon: Users,
  },
  {
    title: 'Personalised Birth Support',
    description:
      'Flexible support options with different combinations of birth preparation, early labour support at home, hospital birth support and postpartum care.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Heart,
  },
];

export function DoulaHighlightsSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
      <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {DOULA_HIGHLIGHTS.map((card) => {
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
 * SECTION 3: HOW WE'LL SUPPORT YOUR BIRTH (CREAM BG + ALTERNATING BLOCKS)
 * ============================================================================ */
function PrenatalHomeVisitIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
        fill="#F4E7CF"
      />
      {/* Home Roof & Safe Birth Planning Sanctuary */}
      <path
        d="M52,102 L120,52 L188,102"
        stroke="#7B1131"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Birth Preferences Plan Sheet Inside Home */}
      <rect
        x="76"
        y="88"
        width="88"
        height="94"
        rx="10"
        fill="#FFFDF8"
        stroke="#7B1131"
        strokeWidth="2.4"
      />
      {/* Title Strip */}
      <rect x="88" y="100" width="64" height="12" rx="4" fill="#FAF0E1" />
      <rect x="94" y="104" width="44" height="4" rx="2" fill="#7B1131" />
      {/* Checklist Comfort Items */}
      <circle cx="94" cy="126" r="4" fill="#7B1131" />
      <rect x="104" y="123.5" width="44" height="5" rx="2.5" fill="#D7C3B3" />
      <circle cx="94" cy="142" r="4" fill="#B6495E" />
      <rect x="104" y="139.5" width="40" height="5" rx="2.5" fill="#D7C3B3" />
      <circle cx="94" cy="158" r="4" fill="#C89D4B" />
      <rect x="104" y="155.5" width="46" height="5" rx="2.5" fill="#D7C3B3" />
      {/* Partner & Mother Support Badge */}
      <circle cx="170" cy="162" r="24" fill="#F2CFC0" stroke="#FAF6EE" strokeWidth="3" />
      <path
        d="M170,152 C167,147.5 160.5,148.5 160.5,154 C160.5,160 170,166.5 170,166.5 C170,166.5 179.5,160 179.5,154 C179.5,148.5 173,147.5 170,152 Z"
        fill="#7B1131"
      />
      {/* Clock / 2-Hour Badge */}
      <circle cx="68" cy="162" r="18" fill="#E2D7FA" stroke="#FAF6EE" strokeWidth="3" />
      <circle cx="68" cy="162" r="8" stroke="#4C2A85" strokeWidth="1.8" fill="none" />
      <path
        d="M68,158 L68,162 L71,164"
        stroke="#4C2A85"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function EarlyLabourSupportIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
        fill="#F4E7CF"
      />
      {/* Birth Ball for Labour Comfort Positioning */}
      <circle cx="132" cy="146" r="34" fill="#E5B99B" stroke="#7B1131" strokeWidth="2.2" />
      <path
        d="M102,138 C118,144 146,144 162,138"
        stroke="#FAF6EE"
        strokeWidth="2"
        fill="none"
        opacity="0.7"
      />
      {/* Expectant Mother Leaning / Resting Gently */}
      <circle cx="96" cy="84" r="14" fill="#B88267" />
      <path
        d="M84,82 C86,68 102,65 110,72 C116,78 112,88 105,90 C102,80 91,79 84,82 Z"
        fill="#4A251B"
      />
      <path
        d="M82,116 C82,100 94,94 106,98 C122,104 128,122 124,142 L94,142 C84,136 82,126 82,116 Z"
        fill="#B6495E"
      />
      {/* Gentle Doula Counter-Pressure / Breathing Waves */}
      <path
        d="M54,96 C60,88 60,104 66,96"
        stroke="#C89D4B"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M50,112 C56,104 56,120 62,112"
        stroke="#7B1131"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M54,128 C60,120 60,136 66,128"
        stroke="#C89D4B"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Supportive Hands Warm Accent */}
      <circle cx="170" cy="84" r="20" fill="#FFFDF8" stroke="#C89D4B" strokeWidth="2.2" />
      <path
        d="M170,76 C167.5,72.5 162,73.5 162,78 C162,83 170,88 170,88 C170,88 178,83 178,78 C178,73.5 172.5,72.5 170,76 Z"
        fill="#7B1131"
      />
    </svg>
  );
}

function HospitalBirthSupportIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
        fill="#F4E7CF"
      />
      {/* Supportive Sanctuary Suite Card */}
      <rect
        x="62"
        y="62"
        width="116"
        height="118"
        rx="16"
        fill="#FFFDF8"
        stroke="#7B1131"
        strokeWidth="2.4"
      />
      {/* Warm Birth Crest / Reassurance Emblem */}
      <circle cx="120" cy="96" r="18" fill="#FAF0E1" stroke="#C89D4B" strokeWidth="2" />
      <path
        d="M120,86 L120,106 M110,96 L130,96"
        stroke="#7B1131"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Partner & Doula Continuous Support Arc */}
      <circle cx="96" cy="134" r="10" fill="#B88267" />
      <path
        d="M80,164 C80,151 87,145 96,145 C105,145 112,151 112,164 Z"
        fill="#B6495E"
      />
      <circle cx="144" cy="134" r="10" fill="#8C5843" />
      <path
        d="M128,164 C128,151 135,145 144,145 C153,145 160,151 160,164 Z"
        fill="#7B1131"
      />
      {/* Connecting Heart Between Caregivers */}
      <circle cx="120" cy="144" r="13" fill="#F2CFC0" stroke="#FFFDF8" strokeWidth="2.5" />
      <path
        d="M120,139 C118.2,136.5 114,137.3 114,140.5 C114,144 120,148 120,148 C120,148 126,144 126,140.5 C126,137.3 121.8,136.5 120,139 Z"
        fill="#7B1131"
      />
    </svg>
  );
}

function PostpartumHomeVisitIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
        fill="#F4E7CF"
      />
      {/* Mother Cradling Newborn Safely */}
      <circle cx="108" cy="78" r="16" fill="#A66D54" />
      <path
        d="M92,76 C94,58 112,52 124,60 C130,66 128,80 120,86 C116,74 102,72 92,76 Z"
        fill="#4A251B"
      />
      <path
        d="M78,164 C78,124 94,102 114,102 C136,102 152,122 156,164 Z"
        fill="#7B1131"
      />
      {/* Newborn Bundle in Maternal Arms */}
      <ellipse
        cx="126"
        cy="132"
        rx="26"
        ry="15"
        transform="rotate(-18 126 132)"
        fill="#FFFDF8"
        stroke="#C89D4B"
        strokeWidth="2.2"
      />
      <circle cx="143" cy="122" r="9.5" fill="#C48F73" />
      {/* Nourishing Care & Feeding Support Badge */}
      <circle cx="172" cy="158" r="22" fill="#F2CFC0" stroke="#FAF6EE" strokeWidth="3" />
      <path
        d="M172,148 C169.2,144 163,145 163,150.5 C163,156.5 172,163 172,163 C172,163 181,156.5 181,150.5 C181,145 174.8,144 172,148 Z"
        fill="#B6495E"
      />
    </svg>
  );
}

export function DoulaSupportBirthSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        {/* Main Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            How We&apos;ll{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Support Your Birth
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Every birth is different. Our approach focuses on helping you feel physically comfortable, emotionally supported and informed throughout your childbirth experience.
          </p>
        </div>

        {/* 2 Alternating Content + Illustration Rows */}
        <div className="space-y-12 sm:space-y-16">
          {/* 1. Prenatal Home Visit (Text Left, Illustration Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Prenatal Home Visit
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                A 2-hour session to discuss your birth preferences, review your medical history, explore labour comfort measures and pain relief options, and prepare your partner for their supporting role.
              </p>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <PrenatalHomeVisitIllustration />
            </div>
          </div>

          {/* 2. Early Labour Support at Home (Illustration Left, Text Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5 flex justify-center order-2 md:order-1">
              <EarlyLabourSupportIllustration />
            </div>
            <div className="md:col-span-7 space-y-3 order-1 md:order-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Early Labour Support at Home
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Receive physical and emotional support in the comfort of your home during early labour, with guidance on breathing, pain-relief and relaxation before you head to the hospital.
              </p>
            </div>
          </div>

          {/* 3. Hospital Birth Support (Text Left, Illustration Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Hospital Birth Support
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Receive continuous physical and emotional support during labour and childbirth, with comfort measures, encouragement and guidance to support informed decision-making.
              </p>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <HospitalBirthSupportIllustration />
            </div>
          </div>

          {/* 4. Postpartum Home Visit (Illustration Left, Text Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5 flex justify-center order-2 md:order-1">
              <PostpartumHomeVisitIllustration />
            </div>
            <div className="md:col-span-7 space-y-3 order-1 md:order-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Postpartum Home Visit
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                A 2-hour session offering personalised guidance on breastfeeding, newborn care, sleep routines, emotional well-being and adjusting to life as a family just after childbirth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 4: BIRTH DOULA SUPPORT RIGHT FOR YOU? (CREAM BG + MAROON BOX)
 * ============================================================================ */
const DOULA_AUDIENCE_LIST = [
  'Preparing for their first childbirth experience.',
  'Feeling anxious or uncertain about labour and delivery.',
  'Planning for a positive birth experience after a previous difficult birth.',
  'Looking for continuous, personalised support during labour.',
  'Wanting their partner to feel more prepared and involved during childbirth.',
  'Seeking additional guidance beyond their routine maternity appointments.',
];

interface DoulaRightForYouSectionProps {
  onBookDoula: () => void;
}

export function DoulaRightForYouSection({
  onBookDoula,
}: DoulaRightForYouSectionProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Portrait Card */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[420px]">
            <img
              src="/assets4/founder.png"
              alt="SEYOL Certified Birth Doula"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Box (Top-right green circle removed) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-5">
            <h2
              className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-lg"
              style={{ color: '#FFFFFF' }}
            >
              Is Birth Doula Support{' '}
              <span
                className="italic font-serif font-bold text-[#F2D59B]"
                style={{ fontFamily: "'Times New Roman', Times, serif", color: '#F2D59B' }}
              >
                Right for You?
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>
                Preparing for childbirth involves more than understanding the stages of labour. Having the right support can help you feel more prepared, reassured and confident as you approach your delivery.
              </p>

              <p className="font-semibold text-white">
                Our birth doula support is suitable for expectant mothers who are:
              </p>

              <ul className="space-y-2.5 pl-1">
                {DOULA_AUDIENCE_LIST.map((item) => (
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
                onClick={onBookDoula}
                className="px-7 py-3 rounded-full border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book Your Birth Doula</span>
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
 * SECTION 5: EXPLORE OUR PACKAGES (CREAM BG + 3 SBDS CARDS)
 * ============================================================================ */
const SBDS_PACKAGES = [
  {
    id: 'early-labour-postpartum',
    name: 'SBDS Package 1',
    included: [
      '1 Prenatal Home Visit Session',
      'Early Labour Physical Home Support',
      '1 Postpartum Home Visit Session',
    ],
    price: '₹32,000',
    highlighted: false,
  },
  {
    id: 'pregnancy-birth',
    name: 'SBDS Package 2',
    included: [
      '1 Prenatal Home Visit Session',
      'Hospital Physical Birth Support',
    ],
    price: '₹48,000',
    highlighted: false,
  },
  {
    id: 'complete-doula',
    name: 'SBDS Package 3',
    included: [
      '1 Prenatal Home Visit Session',
      'Hospital Physical Birth Support',
      '1 Postpartum Home Visit Session',
    ],
    price: '₹64,000',
    highlighted: true,
  },
];

interface DoulaPackagesSectionProps {
  onBookPackage: (packageId: string) => void;
  onRequestPricing: (packageName: string) => void;
}

export function DoulaPackagesSection({
  onBookPackage,
  onRequestPricing,
}: DoulaPackagesSectionProps) {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#7B1131] tracking-tight">
            Explore Our Packages
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Every family has different needs when preparing for childbirth. Explore our birth doula packages to find the right balance of support before, during and after birth.
          </p>
        </div>

        {/* Strictly 3 Cards in Horizontal Grid on Desktop (3rd Package Highlighted) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch">
          {SBDS_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-3xl p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 relative overflow-hidden ${
                pkg.highlighted
                  ? 'border-2 border-[#7B1131] shadow-warm-xl ring-4 ring-[#7B1131]/10'
                  : 'border border-[#EAE0D0] hover:border-[#7B1131]/40 shadow-warm-sm hover:shadow-warm-lg'
              }`}
            >
              <div className="space-y-5">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#3D1B22] group-hover:text-[#7B1131] transition-colors">
                  {pkg.name}
                </h3>

                <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EAE0D0] space-y-3">
                  <div className="text-xs font-heading font-bold text-[#7B1131]">
                    Included:
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#3D1B22] font-medium">
                    {pkg.included.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#7B1131] shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAF2F4] border border-[#7B1131]/20 flex items-center justify-between">
                  <span className="text-xs text-[#4A2E33] font-medium">
                    Session Rate / Price:
                  </span>
                  <span className="font-heading font-bold text-sm sm:text-base text-[#7B1131]">
                    {pkg.price}
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#EAE0D0]/80 mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onBookPackage(pkg.id)}
                  className="w-full py-3 px-5 rounded-2xl bg-[#7B1131] hover:bg-[#5E0C24] text-white font-bold text-xs flex items-center justify-center gap-2 shadow-warm-sm hover:shadow-warm-md transition-all duration-300 cursor-pointer"
                >
                  <span>Book Package</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F2D59B] group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={() => onRequestPricing(`${pkg.name} — Birth Doula Support`)}
                  className="w-full py-2.5 px-4 rounded-2xl bg-[#FAF6EE] border border-[#EAE0D0] text-[#3D1B22] hover:text-[#7B1131] hover:bg-[#F3E9D8] font-semibold text-xs flex items-center justify-center transition-colors cursor-pointer"
                >
                  <span>Request Pricing</span>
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
 * SECTION 7: EXPLORE RELATED SERVICES & CLASSES (#EEDDE2 BG + 3 CARDS)
 * ============================================================================ */
const DOULA_RELATED_ITEMS = [
  {
    id: 'prenatal-massage',
    title: 'Prenatal Massage',
    description:
      'Gentle massage for the second and third trimester to help ease pregnancy-related tension and support everyday comfort.',
    linkHref: '/services/prenatal-massage-therapy',
    actionText: 'Explore Service',
    imgSrc: prenatalImg,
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
    id: 'baby-massage-bath-class',
    title: 'Traditional Baby Massage & Bath Class',
    description:
      'Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.',
    linkHref: '/classes/traditional-baby-massage-and-bath-workshop',
    actionText: 'Explore Class',
    imgSrc: babyMassageImg,
    imagePos: 'center center',
  },
];

export function DoulaRelatedSection() {
  return (
    <section className="w-full bg-[#EEDDE2] text-[#3A1D1D] py-16 sm:py-20 lg:py-24 border-b border-[#E2CCD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#7B1131] leading-[1.15] mb-4 tracking-tight">
            Explore Related Services &amp; Classes
          </h2>
          <p className="text-[#5C3F44] text-sm sm:text-base leading-[1.8] max-w-2xl mx-auto">
            Explore other services and classes we recommend to complement your care and support your journey.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 max-w-6xl mx-auto items-stretch">
          {DOULA_RELATED_ITEMS.map((item) => (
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
