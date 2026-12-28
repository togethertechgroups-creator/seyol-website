'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Calendar, Clock, MapPin, Sparkles } from 'lucide-react';
import birthDoulaImg from '../../assets4/Birth Doula Support.JPG';
import birthPrepImg from '../../assets4/preganancy care .jpg';
import newbornClassImg from '../../assets4/new born baby care.jpg';

/* ============================================================================
 * SECTION 2: PRENATAL SERVICE HIGHLIGHTS (MAROON BG + 4 CREAM BOXES)
 * ============================================================================ */
const PRENATAL_HIGHLIGHTS = [
  {
    title: '60-Minute Session',
    description:
      'Full-body massage session focusing on areas of tension and discomfort commonly experienced during pregnancy.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Clock,
  },
  {
    title: 'From 16 Weeks of Pregnancy',
    description:
      'Available from the second trimester, subject to individual pregnancy health.',
    iconBg: 'bg-[#E2D7FA]',
    iconColor: 'text-[#4C2A85]',
    Icon: Calendar,
  },
  {
    title: 'Personalised Massage Routine',
    description:
      'Massage techniques, pressure and positioning adapted to your stage of pregnancy and comfort.',
    iconBg: 'bg-[#BCEEEF]',
    iconColor: 'text-[#145C63]',
    Icon: Sparkles,
  },
  {
    title: 'In the Comfort of Your Home',
    description:
      'Professional prenatal massage services at your preferred location within Singapore.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: MapPin,
  },
];

export function PrenatalHighlightsSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
      <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {PRENATAL_HIGHLIGHTS.map((card) => {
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
 * SECTION 3: HOW WE'LL SUPPORT YOUR BODY (CREAM BG + 4 ALTERNATING ROWS)
 * ============================================================================ */
function BackComfortIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
        fill="#F4E7CF"
      />
      {/* Massage Oil Botanical Bottle & Warm Hands Relief Motif */}
      <path
        d="M72,166 C74,128 96,102 126,96 C152,92 174,112 176,144 C177,164 164,178 144,180 L94,180 C80,180 71,174 72,166 Z"
        fill="#FFFDF8"
        stroke="#7B1131"
        strokeWidth="2.4"
      />
      {/* Pregnant Belly & Curved Spine Relaxation Line */}
      <circle cx="118" cy="70" r="14" fill="#B88267" />
      <path
        d="M107,66 C110,54 126,52 134,60 C138,66 135,76 128,79 C125,68 114,66 107,66 Z"
        fill="#4A251B"
      />
      <path
        d="M96,118 C96,100 112,92 124,96 C140,101 148,118 144,136 C140,152 124,160 106,158 C97,154 96,136 96,118 Z"
        fill="#B6495E"
      />
      {/* Gentle Relief Arcs Along Lower Back & Shoulders */}
      <path
        d="M84,114 C78,126 78,140 84,152"
        stroke="#C89D4B"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M75,120 C70,128 70,138 75,146"
        stroke="#C89D4B"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Herbal Massage Oil Dropper Accent */}
      <circle cx="168" cy="160" r="22" fill="#F2CFC0" stroke="#FAF6EE" strokeWidth="3" />
      <path
        d="M168,146 C168,146 158,158 158,164 C158,169.5 162.5,174 168,174 C173.5,174 178,169.5 178,164 C178,158 168,146 168,146 Z"
        fill="#7B1131"
      />
    </svg>
  );
}

function HeavyLegsReliefIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
        fill="#F4E7CF"
      />
      {/* Supportive Ergonomic Bolster Cushion */}
      <ellipse cx="122" cy="168" rx="64" ry="18" fill="#E5B99B" />
      <rect x="64" y="150" width="116" height="24" rx="12" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.2" />
      {/* Elevated Legs Resting Comfortably */}
      <path
        d="M66,136 C96,120 132,126 166,144 C174,148 176,156 170,160 C158,158 122,146 82,152 Z"
        fill="#B6495E"
      />
      {/* Circulation Flow Arrows */}
      <path
        d="M156,116 C140,106 118,104 98,110"
        stroke="#7B1131"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M104,104 L96,111 L106,115"
        stroke="#7B1131"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M148,96 C134,89 116,89 102,94"
        stroke="#C89D4B"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Lavender / Botanical Sprig Badge */}
      <circle cx="80" cy="88" r="20" fill="#E2D7FA" stroke="#FAF6EE" strokeWidth="3" />
      <path d="M80,99 L80,78" stroke="#4C2A85" strokeWidth="2" strokeLinecap="round" />
      <circle cx="75" cy="84" r="3" fill="#4C2A85" />
      <circle cx="85" cy="84" r="3" fill="#4C2A85" />
      <circle cx="80" cy="78" r="3" fill="#4C2A85" />
    </svg>
  );
}

function RestfulSleepIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M120,26 C174,26 216,66 216,120 C216,174 172,216 118,216 C64,216 24,174 26,120 C28,66 68,26 120,26 Z"
        fill="#F4E7CF"
      />
      {/* Crescent Moon & Calm Stars */}
      <path
        d="M158,64 C146,66 140,78 144,90 C148,101 160,106 170,101 C156,112 136,105 132,88 C128,72 141,57 158,64 Z"
        fill="#C89D4B"
      />
      <circle cx="176" cy="76" r="3" fill="#7B1131" />
      <circle cx="164" cy="54" r="2.2" fill="#C89D4B" />
      {/* Side-Lying Pregnancy Bolster Pillow & Peaceful Resting Silhouette */}
      <path
        d="M66,158 C66,142 82,136 106,136 L162,136 C176,136 184,146 184,158 L184,168 L66,168 Z"
        fill="#FFFDF8"
        stroke="#7B1131"
        strokeWidth="2.3"
      />
      <circle cx="88" cy="126" r="14" fill="#B88267" />
      <path
        d="M78,120 C84,110 98,112 102,124 C95,120 84,122 78,128 Z"
        fill="#4A251B"
      />
      <path
        d="M100,134 C118,122 148,124 166,142 C172,148 168,158 156,158 L104,158 Z"
        fill="#7B1131"
      />
      {/* Soft Belly Pillow */}
      <ellipse cx="130" cy="147" rx="18" ry="12" fill="#F2CFC0" />
    </svg>
  );
}

function EmotionalWellbeingIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M118,24 C174,22 216,64 214,120 C212,174 172,216 116,216 C62,216 24,174 24,118 C24,64 66,26 118,24 Z"
        fill="#F4E7CF"
      />
      {/* Blooming Wellness Lotus */}
      <circle cx="120" cy="112" r="46" fill="#FAF6EE" opacity="0.75" />
      <path
        d="M120,68 C134,88 134,112 120,126 C106,112 106,88 120,68 Z"
        fill="#7B1131"
      />
      <path
        d="M120,126 C96,120 82,102 88,82 C104,90 116,106 120,126 Z"
        fill="#B6495E"
      />
      <path
        d="M120,126 C144,120 158,102 152,82 C136,90 124,106 120,126 Z"
        fill="#B6495E"
      />
      <path
        d="M120,128 C88,128 70,118 68,102 C86,106 106,116 120,128 Z"
        fill="#E5B99B"
      />
      <path
        d="M120,128 C152,128 170,118 172,102 C154,106 134,116 120,128 Z"
        fill="#E5B99B"
      />
      {/* Calm Maternal Heart Badge Below */}
      <rect x="74" y="146" width="92" height="32" rx="16" fill="#FFFDF8" stroke="#C89D4B" strokeWidth="2" />
      <path
        d="M120,156 C117.5,152.5 112,153.5 112,158 C112,163 120,168 120,168 C120,168 128,163 128,158 C128,153.5 122.5,152.5 120,156 Z"
        fill="#7B1131"
      />
    </svg>
  );
}

export function PrenatalSupportBodySection() {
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
              Support Your Body
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Pregnancy asks a lot of your body, from carrying extra weight to adapting to a changing centre of gravity. Discover how the right care can make these changes a little more comfortable.
          </p>
        </div>

        {/* 4 Alternating Content Rows */}
        <div className="space-y-12 sm:space-y-16">
          {/* 1. Ease Pregnancy-Related Discomfort (Text Left, Illustration Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Ease Pregnancy-Related Discomfort
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Relieve muscular tension, lower back aches and discomfort in the hips and shoulders as your body adapts to the physical changes of pregnancy.
              </p>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <BackComfortIllustration />
            </div>
          </div>

          {/* 2. Relieve Tired & Heavy Legs (Illustration Left, Text Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5 flex justify-center order-2 md:order-1">
              <HeavyLegsReliefIllustration />
            </div>
            <div className="md:col-span-7 space-y-3 order-1 md:order-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Relieve Tired &amp; Heavy Legs
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Ease muscle fatigue, reduce feelings of heaviness and relieve discomfort in the legs caused by the additional physical demands of pregnancy.
              </p>
            </div>
          </div>

          {/* 3. Encourage Restful Sleep (Text Left, Illustration Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-7 space-y-3">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Encourage Restful Sleep
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Release physical tension, encourage deeper relaxation and improve overall comfort, helping your body settle into a more restful sleep routine.
              </p>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <RestfulSleepIllustration />
            </div>
          </div>

          {/* 4. Support Emotional Well-being (Illustration Left, Text Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5 flex justify-center order-2 md:order-1">
              <EmotionalWellbeingIllustration />
            </div>
            <div className="md:col-span-7 space-y-3 order-1 md:order-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Support Emotional Well-being
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Create time for yourself, ease everyday stress and promote a sense of calm as you navigate the physical and emotional changes of pregnancy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 4: IS PRENATAL MASSAGE RIGHT FOR YOU? (CREAM BG + MAROON BOX)
 * ============================================================================ */
const PRENATAL_AUDIENCE_LIST = [
  'Experiencing lower back, hip or shoulder discomfort.',
  'Experiencing tired, aching or heavy legs.',
  'Finding it difficult to relax or sleep comfortably.',
  'Managing the physical demands of work and everyday activities.',
  'Looking to incorporate regular self-care into their pregnancy routine.',
];

interface PrenatalRightForYouSectionProps {
  onBookPrenatal: () => void;
}

export function PrenatalRightForYouSection({
  onBookPrenatal,
}: PrenatalRightForYouSectionProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Mother & Pregnancy Care Image Card */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[400px]">
            <img
              src="/assets4/pregnancy-servicepg.jpg"
              alt="Prenatal Massage Support for Expectant Mothers"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Content Box (Top-right green circle removed) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-5">
            <h2
              className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-lg"
              style={{ color: '#FFFFFF' }}
            >
              Is Prenatal Massage{' '}
              <span
                className="italic font-serif font-bold text-[#F2D59B]"
                style={{ fontFamily: "'Times New Roman', Times, serif", color: '#F2D59B' }}
              >
                Right for You?
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>
                From the second trimester onwards, your growing baby brings changes to your posture, mobility and physical comfort. Prenatal massage is designed to support your body as these changes progress.
              </p>

              <p className="font-semibold text-white">
                Our prenatal massage is suitable for expectant mothers who are:
              </p>

              <ul className="space-y-2.5 pl-1">
                {PRENATAL_AUDIENCE_LIST.map((item) => (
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
                onClick={onBookPrenatal}
                className="px-7 py-3 rounded-full border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book Your Prenatal Massage</span>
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
const PRENATAL_RELATED_ITEMS = [
  {
    id: 'birth-doula-support',
    title: 'Birth Doula Support',
    description:
      'Personalised support before, during and after birth, including comfort measures, partner support and continuous labour presence.',
    linkHref: '/services/birth-doula-support',
    actionText: 'Explore Service',
    imgSrc: birthDoulaImg,
    imagePos: 'center top',
  },
  {
    id: 'birth-preparation-class',
    title: 'Birth Preparation Class',
    description:
      'Learn about labour stages, birth options, partner support, comfort techniques, hospital preparation and practical ways to prepare for birth.',
    linkHref: '/classes/preparing-for-birth-with-seyol',
    actionText: 'Explore Class',
    imgSrc: birthPrepImg,
    imagePos: 'center center',
  },
  {
    id: 'newborn-care-class',
    title: 'Newborn Care Class',
    description:
      'Develop practical skills in newborn feeding, diapering, bathing, soothing and everyday care to confidently navigate the early days of parenthood.',
    linkHref: '/classes/newborn-care-essentials-for-modern-parents',
    actionText: 'Explore Class',
    imgSrc: newbornClassImg,
    imagePos: 'center center',
  },
];

export function PrenatalRelatedSection() {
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
          {PRENATAL_RELATED_ITEMS.map((item) => (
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
