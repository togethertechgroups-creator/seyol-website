'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Droplets,
  Flame,
  Flower2,
  Heart,
  Layers,
  MapPin,
  Moon,
  ShieldCheck,
  Sparkles,
  Waves,
  Wind,
} from 'lucide-react';

/* ============================================================================
 * SECTION 2: POSTPARTUM INFORMATION CARDS (MAROON BG + 4 CREAM CARDS)
 * ============================================================================ */
const POSTPARTUM_INFO_CARDS = [
  {
    title: '60-Minute Session',
    description:
      'Focused full-body postpartum massage and traditional abdominal wrap session designed to ease muscular tension and support recovery.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Clock,
  },
  {
    title: 'After Vaginal or C-Section Delivery',
    description:
      'Typically available 4–5 days after uncomplicated vaginal birth or 5–7 days following caesarean delivery with medical clearance.',
    iconBg: 'bg-[#E2D7FA]',
    iconColor: 'text-[#4C2A85]',
    Icon: ShieldCheck,
  },
  {
    title: 'Standard & Premium Packages',
    description:
      'Flexible confinement options across Standard (60 mins) and Premium (90 mins) rituals tailored to your postnatal recovery stage.',
    iconBg: 'bg-[#BCEEEF]',
    iconColor: 'text-[#145C63]',
    Icon: Sparkles,
  },
  {
    title: 'In the Comfort of Your Home',
    description:
      'Dedicated in-home postpartum sessions delivered by trained SEYOL care practitioners in Singapore.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: MapPin,
  },
];

export function PostpartumHighlightsSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
      <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {POSTPARTUM_INFO_CARDS.map((card) => {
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
 * SECTION 3: INSIDE YOUR POSTPARTUM CARE ROUTINE (8 ITEMS + ILLUSTRATIONS)
 * ============================================================================ */
function RoutineIllustrationBadge({
  Icon,
  accentLabel,
}: {
  Icon: React.ElementType;
  accentLabel: string;
}) {
  return (
    <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
      {/* Soft Organic #EEDDE2 Blob Backdrop */}
      <svg viewBox="0 0 220 220" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <path
          d="M112,20 C162,18 202,56 202,110 C202,164 162,200 108,202 C56,204 18,162 20,108 C22,56 62,22 112,20 Z"
          fill="#EEDDE2"
        />
        <circle cx="172" cy="54" r="14" fill="#FAF6EE" opacity="0.8" />
        <circle cx="48" cy="166" r="10" fill="#D9B8C2" opacity="0.7" />
      </svg>

      {/* Inner Framed Botanical Emblem */}
      <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FAF6EE] border-2 border-[#7B1131]/25 shadow-md flex flex-col items-center justify-center gap-1.5 p-3 text-center">
        <div className="w-11 h-11 rounded-full bg-[#7B1131] text-[#FAF6EE] flex items-center justify-center shadow-xs">
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-[#7B1131] leading-tight">
          {accentLabel}
        </span>
      </div>
    </div>
  );
}

interface RoutineStep {
  title: string;
  premiumOnly: boolean;
  accentLabel: string;
  Icon: React.ElementType;
  renderDescription: () => React.ReactNode;
}

const POSTPARTUM_ROUTINE_STEPS: RoutineStep[] = [
  {
    title: 'Full-Body Ayurvedic Oil Massage',
    premiumOnly: false,
    accentLabel: 'Warm Oil Care',
    Icon: Droplets,
    renderDescription: () => (
      <>
        Slow, rhythmic head-to-toe warm herbal massage prepared with{' '}
        <Link
          href="/products/restorative-mother-postpartum-massage-oil"
          className="underline decoration-[#7B1131] underline-offset-2 font-semibold text-[#7B1131] hover:text-[#5E0C24] transition-colors"
        >
          SEYOL&rsquo;s Restorative Mother Massage Oil
        </Link>{' '}
        to ease muscle soreness, improve circulation, and deeply nourish the healing body.
      </>
    ),
  },
  {
    title: 'Abdominal Wrapping',
    premiumOnly: false,
    accentLabel: 'Belly Binding',
    Icon: Layers,
    renderDescription: () =>
      'Traditional soft cotton postpartum belly binding wrapped firmly yet comfortably around the torso to support posture, abdominal stability, and postnatal comfort.',
  },
  {
    title: 'Breast Massage',
    premiumOnly: false,
    accentLabel: 'Gentle Relief',
    Icon: Heart,
    renderDescription: () =>
      'Gentle, compassionate massage focused on relieving chest tightness, supporting comfort during breastfeeding, and easing early nursing fullness.',
  },
  {
    title: 'Hot Compress Massage',
    premiumOnly: true,
    accentLabel: 'Herbal Kizhi',
    Icon: Flame,
    renderDescription: () =>
      'Warm herbal cloth compress fomentation pressed gently over tired lower back, hip, and shoulder muscles to melt deep postpartum tension.',
  },
  {
    title: 'Full-Body Herbal Scrub',
    premiumOnly: true,
    accentLabel: 'Nalangu Scrub',
    Icon: Sparkles,
    renderDescription: () =>
      'Micro-milled traditional botanical bath powder exfoliation to cleanse gently, invigorate tired skin, and support healthy circulation.',
  },
  {
    title: 'Full-Body Herbal Bath',
    premiumOnly: true,
    accentLabel: 'Herbal Soak',
    Icon: Waves,
    renderDescription: () =>
      'Comforting warm bath prepared with soothing traditional leaves and botanicals to relax aching muscles and refresh the postpartum body.',
  },
  {
    title: 'Herbal Smoke (Sambirani) Therapy',
    premiumOnly: true,
    accentLabel: 'Sambirani Warmth',
    Icon: Wind,
    renderDescription: () =>
      'Aromatic natural resin smoke ritual used safely after bathing to gently dry hair and impart soothing traditional warmth.',
  },
  {
    title: 'Vaginal Steam Therapy',
    premiumOnly: true,
    accentLabel: 'Herbal Steam',
    Icon: Flower2,
    renderDescription: () =>
      'Gentle, guided warm botanical steam ritual offered after suitable healing milestones to promote perineal comfort and calm.',
  },
];

export function PostpartumRoutineSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
        {/* Heading & Intro */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
            Inside Your{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Postpartum Care Routine
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Every step of our confinement massage routine combines time-honoured South Indian maternal care with gentle hygiene and individual comfort.
          </p>
        </div>

        {/* 8 Alternating Routine Blocks */}
        <div className="space-y-10 sm:space-y-14">
          {POSTPARTUM_ROUTINE_STEPS.map((step, index) => {
            const imageLeft = index % 2 === 1;
            return (
              <div
                key={step.title}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center"
              >
                <div
                  className={`md:col-span-7 space-y-3 ${
                    imageLeft ? 'order-1 md:order-2' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#7B1131]">
                      {step.title}
                    </h3>
                    {step.premiumOnly && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EEDDE2] text-[#7B1131] font-heading font-bold text-[11px] tracking-wide">
                        Exclusive to Premium Packages
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-xs sm:text-sm md:text-[15px] text-[#4A2E33] leading-relaxed">
                    {step.renderDescription()}
                  </p>
                </div>

                <div
                  className={`md:col-span-5 flex justify-center ${
                    imageLeft ? 'order-2 md:order-1' : ''
                  }`}
                >
                  <RoutineIllustrationBadge Icon={step.Icon} accentLabel={step.accentLabel} />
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
 * SECTION 4: HOW WE'LL SUPPORT YOUR RECOVERY (CREAM BG + #EEDDE2 CIRCLES)
 * ============================================================================ */
function CircularRecoveryIcon({ kind }: { kind: 'pelvic' | 'uterus' | 'lactation' | 'body' }) {
  return (
    <svg viewBox="0 0 64 64" className="w-10 h-10 text-[#7B1131]" aria-hidden="true">
      {kind === 'pelvic' && (
        <>
          <path
            d="M14 26c4-8 14-10 18-4 4-6 14-4 18 4 3 6 0 18-8 22-4 2-7-2-10-2s-6 4-10 2c-8-4-11-16-8-22Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="34" r="4" fill="currentColor" />
        </>
      )}
      {kind === 'uterus' && (
        <>
          <path
            d="M18 22c-3 0-6 2.5-6 6s3 6 6 6M46 22c3 0 6 2.5 6 6s-3 6-6 6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M21 21c0-3 5-5 11-5s11 2 11 5c0 9-4 17-8 21v7h-6v-7c-4-4-8-12-8-21Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </>
      )}
      {kind === 'lactation' && (
        <>
          <circle cx="24" cy="22" r="6" fill="none" stroke="currentColor" strokeWidth="2.8" />
          <path
            d="M15 44c0-7 4-11 10-11 4 0 7 2 10 6l5-3c3-2 7 1 5 5l-5 8H15v-5Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="30" r="4.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
        </>
      )}
      {kind === 'body' && (
        <>
          <path
            d="M32 14c7 8 9 18 0 26-9-8-7-18 0-26Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <path
            d="M32 40c-9-2-15-8-16-16 7 2 13 7 16 16Zm0 0c9-2 15-8 16-16-7 2-13 7-16 16Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path d="M22 48h20" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

const CIRCULAR_RECOVERY_BENEFITS: Array<{
  title: string;
  description: string;
  kind: 'pelvic' | 'uterus' | 'lactation' | 'body';
}> = [
  {
    title: 'Pelvic Floor Weakness',
    description:
      'Gentle supportive warmth, posture alignment, and comforting bodywork that eases lower-pelvic heaviness after childbirth.',
    kind: 'pelvic',
  },
  {
    title: 'Abdominal & Uterus Recovery',
    description:
      'Measured massage strokes paired with traditional cotton wrapping to support abdominal tone and gentle recovery.',
    kind: 'uterus',
  },
  {
    title: 'Breastfeeding & Lactation Challenges',
    description:
      'Upper back, chest, and neck relaxation designed to ease feeding strain and support comfortable lactation.',
    kind: 'lactation',
  },
  {
    title: 'Postpartum Body Recovery',
    description:
      'Whole-body restorative therapy to nourish tissues, boost circulation, and rebuild everyday vitality during confinement.',
    kind: 'body',
  },
];

const ADDITIONAL_RECOVERY_BENEFITS = [
  {
    title: 'Relieve Body Aches & Pain',
    description:
      'Release built-up tension across the lower back, hips, shoulders, and wrists from delivery and holding your newborn.',
    Icon: Sparkles,
  },
  {
    title: 'Promote Rest & Relaxation',
    description:
      'Calm an overtired nervous system so new mothers can enjoy deeper, higher-quality rest between feeds.',
    Icon: Moon,
  },
  {
    title: 'Reduce Swelling & Fluid Retention',
    description:
      'Gentle upward strokes assist lymphatic flow and ease uncomfortable post-birth fluid retention in legs and feet.',
    Icon: Waves,
  },
];

export function PostpartumRecoverySection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto space-y-12 sm:space-y-14">
        {/* Heading + Approved Intro */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#7B1131] tracking-tight leading-tight">
            How We&apos;ll Support Your Recovery
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
            Targeted postnatal care tailored to address common recovery concerns while supporting physical comfort and overall healing.
          </p>
        </div>

        {/* Four Circular Benefit Cards (#EEDDE2 Circle BG + Maroon Illustrations) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-7">
          {CIRCULAR_RECOVERY_BENEFITS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center text-center space-y-4"
            >
              <div className="w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#EEDDE2] border border-[#DFC7CE] shadow-warm-sm flex items-center justify-center transition-transform duration-300 hover:scale-105">
                <CircularRecoveryIcon kind={item.kind} />
              </div>
              <div className="space-y-1.5 max-w-[240px]">
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#7B1131]">
                  {item.title}
                </h3>
                <p className="font-sans text-xs sm:text-[13px] text-[#4A2E33] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Three Additional Recovery Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pt-2">
          {ADDITIONAL_RECOVERY_BENEFITS.map((benefit) => {
            const IconComponent = benefit.Icon;
            return (
              <div
                key={benefit.title}
                className="rounded-2xl bg-white border border-[#EAE0D0] p-6 shadow-xs flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-full bg-[#EEDDE2] text-[#7B1131] flex items-center justify-center shrink-0">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-heading text-sm sm:text-base font-bold text-[#7B1131]">
                    {benefit.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-[#55403D] leading-relaxed">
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
 * SECTION 5: IS POSTPARTUM MASSAGE RIGHT FOR YOU? (CREAM BG + MAROON BOX)
 * ============================================================================ */
const POSTPARTUM_AUDIENCE_LIST = [
  'Recovering from vaginal birth or caesarean delivery and seeking gentle home support.',
  'Experiencing lower back tightness, hip discomfort, or nursing neck & shoulder stiffness.',
  'Looking for traditional Indian abdominal binding and warm oil therapy.',
  'Managing post-birth fluid retention, fatigue, or disrupted rest.',
  'Wanting dedicated time to heal physically and unwind during the confinement period.',
];

interface PostpartumRightForYouSectionProps {
  onBookPostpartum: () => void;
}

export function PostpartumRightForYouSection({
  onBookPostpartum,
}: PostpartumRightForYouSectionProps) {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Care Image Card */}
          <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[420px]">
            <img
              src="/assets4/Postpartum Care.jpg"
              alt="Postpartum Massage and Traditional Recovery Care"
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Right Maroon Box (Top-right green circle omitted) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-5">
            <h2
              className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-lg"
              style={{ color: '#FFFFFF' }}
            >
              Is Postpartum Massage{' '}
              <span
                className="italic font-serif font-bold text-[#F2D59B]"
                style={{ fontFamily: "'Times New Roman', Times, serif", color: '#F2D59B' }}
              >
                Right for You?
              </span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
              <p>
                Whether you delivered naturally or by caesarean section, giving your body intentional restorative care during the confinement period supports physical recovery, comfort, and emotional calm.
              </p>

              <p className="font-semibold text-white">
                Our postpartum care is designed for mothers who are:
              </p>

              <ul className="space-y-2.5 pl-1">
                {POSTPARTUM_AUDIENCE_LIST.map((item) => (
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
                onClick={onBookPostpartum}
                className="px-7 py-3 rounded-full border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Book Your Postpartum Massage</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
