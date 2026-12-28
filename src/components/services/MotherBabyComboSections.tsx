'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Check,
  HeartHandshake,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import postpartumPrepImg from '../../assets4/Parenting Classes.JPEG';
import familyNewbornImg from '../../assets4/new born baby care.jpg';

/* ============================================================================
 * SECTION 2: INFORMATION CARDS (MAROON BG + 4 CREAM BOXES)
 * ============================================================================ */
const COMBO_INFO_CARDS = [
  {
    title: 'Complete Mother & Baby Care',
    description:
      'A combination of postpartum massage and wrapping with our signature infant massage and bath service.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: HeartHandshake,
  },
  {
    title: 'Standard & Premium Options',
    description: 'Choose between Standard and Premium postpartum care.',
    iconBg: 'bg-[#E2D7FA]',
    iconColor: 'text-[#4C2A85]',
    Icon: Sparkles,
  },
  {
    title: 'Flexible Care Packages',
    description:
      "Different combinations of mother and baby care sessions to accommodate your family's individual needs.",
    iconBg: 'bg-[#BCEEEF]',
    iconColor: 'text-[#145C63]',
    Icon: Layers,
  },
  {
    title: 'In the Comfort of Your Home',
    description:
      'Enjoy coordinated care for both mother and baby without the need to travel, anywhere across Singapore.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: MapPin,
  },
];

export function ComboHighlightsSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
      <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {COMBO_INFO_CARDS.map((card) => {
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
 * SECTION 3: PERSONALISED CARE FOR BOTH OF YOU (CREAM BG + ALTERNATING)
 * ============================================================================ */
function PostpartumWrapCareIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
        fill="#F4E7CF"
      />
      {/* Traditional Abdominal Binding & Warm Maternal Wellness Motif */}
      <circle cx="118" cy="70" r="16" fill="#A66D54" />
      <path
        d="M102,68 C105,52 124,48 134,58 C139,65 136,78 128,82 C124,70 110,68 102,68 Z"
        fill="#4A251B"
      />
      <path
        d="M84,168 C84,126 100,104 120,104 C140,104 156,126 156,168 Z"
        fill="#7B1131"
      />
      {/* Cotton Belly Binding Ribbon Layer */}
      <rect x="92" y="132" width="56" height="20" rx="5" fill="#FFFDF8" stroke="#C89D4B" strokeWidth="2" />
      <line x1="94" y1="142" x2="146" y2="142" stroke="#EEDDE2" strokeWidth="2.5" />
      {/* Oil Dropper Accent */}
      <circle cx="170" cy="158" r="22" fill="#EEDDE2" stroke="#FAF6EE" strokeWidth="3" />
      <path
        d="M170,145 C170,145 161,156 161,162 C161,167 165,171 170,171 C175,171 179,167 179,162 C179,156 170,145 170,145 Z"
        fill="#7B1131"
      />
    </svg>
  );
}

function BabyDualCareIllustration() {
  return (
    <svg viewBox="0 0 240 240" className="w-48 h-48 sm:w-56 sm:h-56" aria-hidden="true">
      <path
        d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
        fill="#F4E7CF"
      />
      {/* Baby Swaddle & Warm Bath Motif */}
      <ellipse cx="120" cy="154" rx="54" ry="24" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.4" />
      <circle cx="98" cy="116" r="18" fill="#C48F73" />
      <ellipse cx="128" cy="144" rx="34" ry="18" fill="#F2CFC0" />
      <path
        d="M108,136 L148,154"
        stroke="#7B1131"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="166" cy="84" r="20" fill="#BCEEEF" stroke="#FAF6EE" strokeWidth="3" />
      <path
        d="M166,72 C166,72 158,82 158,87.5 C158,91.9 161.6,95.5 166,95.5 C170.4,95.5 174,91.9 174,87.5 C174,82 166,72 166,72 Z"
        fill="#145C63"
      />
    </svg>
  );
}

export function ComboCareSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            Personalised Care for{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Both of You
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            While your body recovers from childbirth, your baby is adapting to life outside the womb. Our combined packages bring together two care routines, giving both mother and baby the attention they deserve.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {/* 1. Postpartum Massage & Wrap (Text Left, Illustration Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-7 space-y-3.5">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Postpartum Massage &amp; Wrap
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Give your body the care and attention it deserves after childbirth. Rooted in traditional Indian postpartum practices, our personalised massage and wrapping services help relieve muscular tension, support physical recovery and promote relaxation during your confinement period.
              </p>
              <div className="pt-1">
                <Link
                  href="/services/postpartum-massage-and-wrap"
                  className="inline-flex items-center gap-1.5 font-heading font-bold text-xs sm:text-sm text-[#7B1131] underline decoration-[#7B1131] underline-offset-4 hover:text-[#5E0C24] transition-colors"
                >
                  <span>Explore Service →</span>
                </Link>
              </div>
            </div>
            <div className="md:col-span-5 flex justify-center">
              <PostpartumWrapCareIllustration />
            </div>
          </div>

          {/* 2. Signature Infant Massage & Bath (Illustration Left, Text Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
            <div className="md:col-span-5 flex justify-center order-2 md:order-1">
              <BabyDualCareIllustration />
            </div>
            <div className="md:col-span-7 space-y-3.5 order-1 md:order-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                Signature Infant Massage &amp; Bath
              </h3>
              <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                Bring the warmth of traditional Indian baby care into your home with SEYOL&apos;s signature and most-booked service. From a soothing full-body oil massage to a traditional baby bath, we give your baby the nurturing care that generations of Indian families have cherished.
              </p>
              <div className="pt-1">
                <Link
                  href="/services/infant-massage-and-bath"
                  className="inline-flex items-center gap-1.5 font-heading font-bold text-xs sm:text-sm text-[#7B1131] underline decoration-[#7B1131] underline-offset-4 hover:text-[#5E0C24] transition-colors"
                >
                  <span>Explore Service →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
 * SECTION 4: ARE OUR COMBO PACKAGES RIGHT FOR YOU?
 * ============================================================================ */
const COMBO_AUDIENCE_LIST = [
  'Preparing for the confinement period.',
  'Looking for complete care for both mother and baby.',
  'Seeking professional support with postpartum recovery and infant care.',
  'Looking to establish a consistent daily care routine.',
  'Preferring coordinated appointments with a dedicated care team.',
  'Looking to incorporate traditional Indian care into their modern lifestyle.',
];

interface ComboRightForYouSectionProps {
  onBookCombo: () => void;
}

export function ComboRightForYouSection({
  onBookCombo,
}: ComboRightForYouSectionProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Mother & Baby Consultation Image Card */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[420px]">
            <img
              src="/assets4/mother care.jpg"
              alt="Mother and Baby Care Consultation"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Content Box (Top-right green circle removed) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-5">
            <h2
              className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-lg"
              style={{ color: '#FFFFFF' }}
            >
              Are Our Combo Packages{' '}
              <span
                className="italic font-serif font-bold text-[#F2D59B]"
                style={{ fontFamily: "'Times New Roman', Times, serif", color: '#F2D59B' }}
              >
                Right for You?
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>
                The confinement period is an important time for both maternal recovery and newborn development. Our combined packages bring both care routines together, allowing you to focus on recovering and bonding with your baby.
              </p>

              <p className="font-semibold text-white">
                Our Mother &amp; Baby Combo Packages are ideal for families who are:
              </p>

              <ul className="space-y-2.5 pl-1">
                {COMBO_AUDIENCE_LIST.map((item) => (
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
                onClick={onBookCombo}
                className="px-7 py-3 rounded-full bg-[#7B1131] border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book Your Mother &amp; Baby Combo</span>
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
 * SECTION 5: EXPLORE OUR PACKAGES (STANDARD & PREMIUM TABS + CMS BACKED)
 * ============================================================================ */
interface ComboPackagesSectionProps {
  onRequestPricing: (packageName: string) => void;
}

export function ComboPackagesSection({
  onRequestPricing,
}: ComboPackagesSectionProps) {
  const { comboPackagesData } = useCmsContent();
  const [activeTab, setActiveTab] = useState<'standard' | 'premium'>('standard');

  const packages = comboPackagesData.packages.filter((p) => p.tier === activeTab);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#7B1131] tracking-tight">
            {comboPackagesData.sectionTitle || 'Explore Our Packages'}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            {comboPackagesData.sectionSubtitle ||
              'Every mother and baby has different care needs. Our combined packages offer flexible combinations of postpartum massage and infant massage and bath sessions, allowing you to choose what best suits your family.'}
          </p>
        </div>

        {/* Selectable Package Category Tabs */}
        <div className="flex justify-center">
          <div className="inline-flex rounded-2xl bg-white border border-[#EAE0D0] p-1.5 shadow-xs gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('standard')}
              className={`px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl font-heading font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                activeTab === 'standard'
                  ? 'bg-[#7B1131] text-white shadow-sm'
                  : 'text-[#4A2E33] hover:text-[#7B1131]'
              }`}
            >
              Standard Packages
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('premium')}
              className={`px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl font-heading font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                activeTab === 'premium'
                  ? 'bg-[#7B1131] text-white shadow-sm'
                  : 'text-[#4A2E33] hover:text-[#7B1131]'
              }`}
            >
              Premium Packages
            </button>
          </div>
        </div>

        {/* 3-Column Package Grid on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-3xl p-7 sm:p-8 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 relative overflow-hidden ${
                pkg.isPopular
                  ? 'border-2 border-[#7B1131] shadow-warm-xl ring-4 ring-[#7B1131]/10'
                  : 'border border-[#EAE0D0] hover:border-[#7B1131]/40 shadow-warm-sm hover:shadow-warm-lg'
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute top-0 right-0 bg-[#7B1131] text-[#F2D59B] text-[10px] font-extrabold uppercase tracking-widest py-1 px-4 rounded-bl-2xl shadow-sm flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F2D59B]" />
                  <span>Most Popular</span>
                </div>
              )}

              <div className="space-y-4">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#3D1B22] group-hover:text-[#7B1131] transition-colors pr-16">
                  {pkg.name}
                </h3>

                {/* Included block */}
                <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EAE0D0] space-y-2.5">
                  <div className="text-xs font-heading font-bold text-[#7B1131]">
                    Included:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#3D1B22] font-medium">
                    {pkg.included.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#7B1131] shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {pkg.description && (
                    <p className="text-xs text-[#6E5652] pt-1 leading-relaxed">
                      {pkg.description}
                    </p>
                  )}
                </div>

                {/* Premium Postpartum Care Details Breakdown */}
                {pkg.postpartumDetails && pkg.postpartumDetails.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#EAE0D0] space-y-2">
                    <div className="text-[11px] font-heading font-bold text-[#7B1131] uppercase tracking-wider">
                      Postpartum Care Details:
                    </div>
                    <ul className="space-y-2 text-xs text-[#4A2E33] leading-relaxed">
                      {pkg.postpartumDetails.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#7B1131] mt-1.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-[#EAE0D0]/80 mt-6">
                <button
                  type="button"
                  onClick={() =>
                    onRequestPricing(
                      `${pkg.name} — Mother & Baby Combo (${
                        activeTab === 'standard' ? 'Standard' : 'Premium'
                      })`,
                    )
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
const COMBO_RELATED_ITEMS = [
  {
    id: 'confinement-nanny',
    title: 'Stay-In Confinement Nanny',
    description:
      'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
    linkHref: '/services/stay-in-confinement-nanny-support',
    actionText: 'Explore Service',
    imgSrc: '/assets4/stay-in-confinement-nanny.jpg',
    imagePos: '55% 47%',
  },
  {
    id: 'postpartum-prep-class',
    title: 'Postpartum & Confinement Preparation Class',
    description:
      'Learn how to prepare for postpartum recovery, traditional mother care, confinement routines, nutrition, rest and everyday recovery support.',
    linkHref: '/classes/postpartum-and-confinement-preparation',
    actionText: 'Explore Class',
    imgSrc: postpartumPrepImg,
    imagePos: 'center center',
  },
  {
    id: 'family-helper-class',
    title: 'Family & Helper Newborn Care Class',
    description:
      'Newborn care training for family members and helpers, covering safe handling, swaddling, burping, soothing and everyday baby-care routines.',
    linkHref: '/classes/partner-and-family-preparation-for-baby',
    actionText: 'Explore Class',
    imgSrc: familyNewbornImg,
    imagePos: 'center center',
  },
];

export function ComboRelatedSection() {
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
          {COMBO_RELATED_ITEMS.map((item) => (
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
