'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BadgePercent,
  Calendar,
  ChevronDown,
  Clock,
  DollarSign,
  Globe,
  Layers,
  PhoneCall,
  ShoppingCart,
  Users,
  X,
} from 'lucide-react';
import { CmsClassesFaqData } from '../../context/CmsDynamicContext';
import { useFifteenMinuteCall } from '../../context/FifteenMinuteCallContext';
import { useCart } from '../../context/CartContext';
import { YourFirstSeyolResource } from '../interactive/YourFirstSeyolResource';

const STAGE_OPTIONS = [
  'Planning Before Pregnancy',
  'Currently Pregnant',
  'Preparing for Birth',
  'Already Delivered',
  'Baby Already Born',
  'Others',
];

const COUNTRY_CODES = [
  { code: '+65', label: 'SG (+65)' },
  { code: '+91', label: 'IN (+91)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+60', label: 'MY (+60)' },
  { code: '+61', label: 'AU (+61)' },
  { code: '+1', label: 'US (+1)' },
];

export interface ClassLearnItemConfig {
  id: string;
  title: string;
  description: string;
  linkText?: string;
  linkHref?: string;
}

export interface WhyPackageBenefitConfig {
  id: string;
  title: string;
  description: string;
  iconKey: 'save' | 'comprehensive' | 'flexible';
}

export interface WhyPackageSectionConfig {
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  benefits: WhyPackageBenefitConfig[];
}

export interface ClassRecommendedItemConfig {
  id: string;
  title: string;
  description: string;
  linkHref: string;
  actionText: string;
  imgSrc: string;
  imagePos: string;
}

export interface ClassDetailTemplateConfig {
  classIdSlug: string;
  classTitle: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  learnSubtitle: string;
  learnItems: ClassLearnItemConfig[];
  rightForYouImage: string;
  rightForYouImageAlt: string;
  rightForYouDescription: string;
  rightForYouParagraphs?: string[];
  rightForYouLeadIn: string;
  rightForYouBullets: string[];
  recommendedItems: ClassRecommendedItemConfig[];
  faqData: CmsClassesFaqData;
  isPackage?: boolean;
  whyPackageSection?: WhyPackageSectionConfig;
  inPersonPrice?: number;
  onlinePrice?: number;
  onlineOnly?: boolean;
  durationText?: string;
  formatText?: string;
  learningModeText?: string;
}

const DEFAULT_HIGHLIGHT_CARDS = [
  {
    id: 'class-pricing',
    title: 'Class Pricing',
    lines: ['In-Person: S$175', 'Online: S$110'],
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: DollarSign,
  },
  {
    id: 'class-duration',
    title: 'Class Duration',
    description: '2 Hours',
    iconBg: 'bg-[#E2D7FA]',
    iconColor: 'text-[#4C2A85]',
    Icon: Clock,
  },
  {
    id: 'class-format',
    title: 'Class Format',
    description: 'Private, One-to-One Class',
    iconBg: 'bg-[#BCEEEF]',
    iconColor: 'text-[#145C63]',
    Icon: Users,
  },
  {
    id: 'learning-mode',
    title: 'Learning Mode',
    description: 'In-person in Singapore, Online Worldwide.',
    iconBg: 'bg-[#D9ED82]',
    iconColor: 'text-[#3F5913]',
    Icon: Globe,
  },
];

function LearnItemIllustration({ variant }: { variant: number }) {
  if (variant === 0) {
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
          fill="#F4E7CF"
        />
        <rect x="60" y="96" width="84" height="58" rx="14" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <line x1="72" y1="114" x2="132" y2="114" stroke="#EEDDE2" strokeWidth="6" strokeLinecap="round" />
        <line x1="72" y1="130" x2="116" y2="130" stroke="#C89D4B" strokeWidth="3" strokeLinecap="round" />
        <path d="M132,126 C132,148 180,148 180,126 Z" fill="#EEDDE2" stroke="#7B1131" strokeWidth="2.5" />
        <circle cx="156" cy="96" r="10" fill="#D9ED82" stroke="#3F5913" strokeWidth="2" />
      </svg>
    );
  }
  if (variant === 1) {
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M118,24 C172,22 214,62 214,120 C214,178 170,218 116,216 C60,214 22,172 24,116 C26,64 66,26 118,24 Z"
          fill="#F4E7CF"
        />
        <rect x="96" y="64" width="28" height="20" rx="5" fill="#7B1131" />
        <path
          d="M88,88 C80,96 78,108 78,148 C78,166 90,174 110,174 C130,174 142,166 142,148 C142,108 140,96 132,88 Z"
          fill="#FFFDF8"
          stroke="#7B1131"
          strokeWidth="2.5"
        />
        <path d="M90,122 H130 V148 C130,158 122,162 110,162 C98,162 90,158 90,148 Z" fill="#EEDDE2" />
        <path
          d="M168,124 C168,124 156,142 156,152 C156,160 162,166 168,166 C174,166 180,160 180,152 C180,142 168,124 168,124 Z"
          fill="#C89D4B"
          stroke="#7B1131"
          strokeWidth="2"
        />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M120,24 C174,24 216,64 216,118 C216,174 172,216 118,216 C64,216 24,174 26,118 C28,64 68,24 120,24 Z"
          fill="#F4E7CF"
        />
        <ellipse cx="120" cy="148" rx="64" ry="26" fill="#EEDDE2" stroke="#7B1131" strokeWidth="2.5" />
        <circle cx="96" cy="112" r="20" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <path
          d="M112,118 C132,116 154,122 162,138 C144,144 122,144 106,138"
          fill="#FFFDF8"
          stroke="#7B1131"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="152" cy="86" r="14" fill="#BCEEEF" stroke="#145C63" strokeWidth="2" />
        <path d="M146,86 L150,90 L158,82" stroke="#145C63" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 3) {
    return (
      <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
        <path
          d="M122,22 C175,18 218,58 218,118 C218,176 176,216 118,218 C62,220 22,175 24,118 C26,64 68,26 122,22 Z"
          fill="#F4E7CF"
        />
        <circle cx="120" cy="120" r="46" fill="#FFFDF8" stroke="#7B1131" strokeWidth="2.5" />
        <path d="M90,118 C102,102 120,100 138,112" stroke="#C89D4B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M88,136 C106,120 128,120 148,134" stroke="#7B1131" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <circle cx="154" cy="86" r="14" fill="#EEDDE2" stroke="#7B1131" strokeWidth="2.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 240" className="w-44 h-44 sm:w-52 sm:h-52" aria-hidden="true">
      <path
        d="M120,24 C174,24 216,64 216,118 C216,174 172,216 118,216 C64,216 24,174 26,118 C28,64 68,24 120,24 Z"
        fill="#F4E7CF"
      />
      <path
        d="M64,124 H176 L166,162 C164,168 156,172 148,172 H92 C84,172 76,168 74,162 Z"
        fill="#FFFDF8"
        stroke="#7B1131"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M74,116 C86,108 100,124 114,116 C128,108 142,124 156,116"
        stroke="#7B1131"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="102" cy="88" r="10" fill="#BCEEEF" stroke="#145C63" strokeWidth="2" />
      <circle cx="136" cy="76" r="7" fill="#EEDDE2" stroke="#7B1131" strokeWidth="2" />
      <circle cx="156" cy="94" r="5" fill="#D9ED82" stroke="#3F5913" strokeWidth="1.8" />
    </svg>
  );
}

export default function ClassDetailTemplate({
  config,
}: {
  config: ClassDetailTemplateConfig;
}) {
  const { openCallBooking } = useFifteenMinuteCall();
  const { addToCart, openCart } = useCart();

  const [openFaqIds, setOpenFaqIds] = useState<string[]>([]);
  const [regModalOpen, setRegModalOpen] = useState(false);
  const [learningMode, setLearningMode] = useState<'in-person' | 'online'>(
    config.onlineOnly ? 'online' : 'in-person',
  );
  const [stage, setStage] = useState('');
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+65');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [learningGoal, setLearningGoal] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const inPersonPrice = config.inPersonPrice ?? 175;
  const onlinePrice = config.onlinePrice ?? 110;
  const effectiveMode: 'in-person' | 'online' = config.onlineOnly ? 'online' : learningMode;
  const durationLabel = config.durationText || '2 Hours';
  const formatLabel = config.formatText || 'Private, One-to-One Class';
  const learningModeLabel =
    config.learningModeText || 'In-person in Singapore, Online Worldwide.';

  const highlightCards: Array<{
    id: string;
    title: string;
    iconBg: string;
    iconColor: string;
    Icon: React.ElementType;
    lines?: string[];
    description?: string;
  }> = [
    config.onlineOnly
      ? {
          id: 'class-pricing',
          title: config.isPackage ? 'Package Pricing' : 'Class Pricing',
          description: `Online: S$${onlinePrice.toLocaleString('en-US')}`,
          iconBg: 'bg-[#D9ED82]',
          iconColor: 'text-[#3F5913]',
          Icon: DollarSign,
        }
      : {
          ...DEFAULT_HIGHLIGHT_CARDS[0],
          title: config.isPackage ? 'Package Pricing' : 'Class Pricing',
          lines: [
            `In-Person: S$${inPersonPrice.toLocaleString('en-US')}`,
            `Online: S$${onlinePrice.toLocaleString('en-US')}`,
          ],
        },
    {
      ...DEFAULT_HIGHLIGHT_CARDS[1],
      title: config.isPackage ? 'Package Duration' : 'Class Duration',
      description: durationLabel,
    },
    {
      ...DEFAULT_HIGHLIGHT_CARDS[2],
      title: config.isPackage ? 'Package Format' : 'Class Format',
      description: formatLabel,
    },
    {
      ...DEFAULT_HIGHLIGHT_CARDS[3],
      description: learningModeLabel,
    },
  ];

  const openRegistrationModal = () => {
    setSubmitError(null);
    setRegModalOpen(true);
  };

  const closeRegistrationModal = () => {
    setRegModalOpen(false);
    setSubmitError(null);
  };

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!stage) {
      setSubmitError('Please select which option best describes your stage now.');
      return;
    }
    if (!termsAccepted) {
      setSubmitError('Please agree to the Terms & Conditions and Privacy Policy.');
      return;
    }

    setIsSubmitting(true);
    const modeLabel =
      effectiveMode === 'in-person'
        ? `In-Person (Singapore) — S$${inPersonPrice}`
        : `Online — S$${onlinePrice}`;
    const priceAmount = effectiveMode === 'in-person' ? inPersonPrice : onlinePrice;

    try {
      const res = await fetch('/api/classes/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'paid',
          classTitle: `${config.classTitle} (${modeLabel})`,
          timezone: 'SGT',
          fullName: fullName.trim(),
          countryCode,
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          city: city.trim(),
          learningGoal: learningGoal.trim(),
          stage,
          termsAccepted,
          marketingConsent,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit registration.');
      }

      addToCart({
        id: `${config.classIdSlug}-${effectiveMode}`,
        title: config.classTitle,
        price: priceAmount,
        currency: 'SGD',
        volumeOrType: `Private 1-to-1 • ${modeLabel}`,
        image: config.heroImage,
        isDigital: effectiveMode === 'online',
      });

      closeRegistrationModal();
      openCart();
    } catch (err: any) {
      setSubmitError(err.message || 'Unable to complete registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const faqTitle = config.faqData?.sectionTitle || 'Quick Answers Before You Register';
  const faqs = config.faqData?.faqs || [];

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown overflow-x-hidden">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO SECTION                                                   */}
      {/* ========================================================================= */}
      <div className="w-full bg-white">
        <section className="px-2 sm:px-4 lg:px-6 pt-20 sm:pt-24 lg:pt-26 pb-4 sm:pb-6 max-w-[98%] 2xl:max-w-[1780px] mx-auto w-full">
          <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] bg-[#FAF6EE] text-[#3A1D1D] flex flex-col justify-center p-6 sm:p-12 lg:p-16 shadow-warm-lg border border-[#EAE1D5]">
            <div className="absolute inset-y-0 right-0 z-0 overflow-hidden pointer-events-none select-none w-full lg:w-[58%] xl:w-[55%]">
              <Image
                src={config.heroImage}
                alt={config.heroImageAlt}
                fill
                priority
                unoptimized
                style={{ objectPosition: 'center 15%' }}
                className="w-full h-full object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/85 lg:via-[#FAF6EE]/28 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE]/85 via-transparent to-transparent lg:hidden" />
            </div>

            <div className="relative z-10 max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6 text-left">
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold leading-[1.14] tracking-tight text-[#3A1D1D]">
                {config.heroTitlePrefix}
                <br />
                <span
                  className="italic font-serif font-bold text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                >
                  {config.heroTitleHighlight}
                </span>
              </h1>

              <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-lg">
                {config.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={openRegistrationModal}
                  className="px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Register Now</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>

                <button
                  type="button"
                  onClick={() => openCallBooking()}
                  className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-white text-[#7B1131] border border-[#EAE1D5] hover:border-[#7B1131]/40 font-heading font-bold text-xs sm:text-sm tracking-wide shadow-2xs hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-[#7B1131]" />
                  <span>Book a 15-Minute Call</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 2: CLASS INFORMATION CARDS (MAROON BG + 4 CREAM BOXES)            */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
        <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {highlightCards.map((card) => {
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
                  <h2 className="font-heading text-base sm:text-lg font-bold text-[#3D1B22] mb-2.5">
                    {card.title}
                  </h2>
                  {card.lines ? (
                    <ul className="font-sans text-xs sm:text-sm text-[#4A2E33] leading-relaxed space-y-1">
                      {card.lines.map((line) => (
                        <li key={line} className="font-semibold">
                          • {line}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="font-sans text-xs sm:text-sm text-[#4A2E33] leading-relaxed">
                      {card.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: WHAT YOU'LL LEARN WITH US (CREAM BG + 5 ILLUSTRATED ROWS)      */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
        <div className="max-w-5xl mx-auto space-y-14 sm:space-y-16">
          <div className="text-center max-w-2xl mx-auto space-y-3.5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
              What You’ll{' '}
              <span
                className="italic font-serif font-bold text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Learn With Us
              </span>
            </h2>
            <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
              {config.learnSubtitle}
            </p>
          </div>

          <div className="space-y-12 sm:space-y-16">
            {config.learnItems.map((item, idx) => {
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
                    {item.linkHref && item.linkText && (
                      <div className="pt-1">
                        <Link
                          href={item.linkHref}
                          className="inline-flex items-center gap-1.5 font-heading font-bold text-xs sm:text-sm text-[#7B1131] underline underline-offset-4 hover:text-[#5A0C24] transition-colors"
                        >
                          <span>{item.linkText}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    )}
                  </div>

                  <div
                    className={`md:col-span-5 flex justify-center ${
                      textFirst ? '' : 'order-2 md:order-1'
                    }`}
                  >
                    <LearnItemIllustration variant={idx % 5} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* OPTIONAL SECTION 4: WHY LEARN WITH A PACKAGE? (#EEDDE2 CIRCLES + MAROON)  */}
      {/* ========================================================================= */}
      {config.whyPackageSection && (
        <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
          <div className="max-w-5xl mx-auto space-y-12 sm:space-y-14">
            <div className="text-center max-w-2xl mx-auto space-y-3.5">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
                {config.whyPackageSection.titlePrefix}{' '}
                <span
                  className="italic font-serif font-bold text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  {config.whyPackageSection.titleHighlight}
                </span>
              </h2>
              <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
                {config.whyPackageSection.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10">
              {config.whyPackageSection.benefits.map((benefit) => {
                const IconComponent =
                  benefit.iconKey === 'save'
                    ? BadgePercent
                    : benefit.iconKey === 'comprehensive'
                      ? Layers
                      : Calendar;
                return (
                  <div
                    key={benefit.id}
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
      )}

      {/* ========================================================================= */}
      {/* SECTION 4: IS THIS CLASS / PACKAGE RIGHT FOR YOU? (CREAM + MAROON BOX)    */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
            <div className="lg:col-span-5 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-md border border-[#EAE0D0] bg-[#EFE6D7] min-h-[340px] sm:min-h-[420px]">
              <img
                src={config.rightForYouImage}
                alt={config.rightForYouImageAlt}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="lg:col-span-7 rounded-2xl sm:rounded-3xl bg-[#7B1131] text-white p-8 sm:p-10 lg:p-12 shadow-lg flex flex-col justify-center space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight tracking-tight max-w-xl">
                {config.isPackage ? 'Is This Package ' : 'Is This Class '}
                <span
                  className="italic font-serif font-bold text-[#F2D59B]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Right for You?
                </span>
              </h2>

              <div className="space-y-4 text-xs sm:text-sm md:text-[15px] text-white/95 leading-relaxed font-sans">
                {(config.rightForYouParagraphs && config.rightForYouParagraphs.length > 0
                  ? config.rightForYouParagraphs
                  : [config.rightForYouDescription]
                ).map((para) => (
                  <p key={para}>{para}</p>
                ))}

                <p className="font-semibold text-white">{config.rightForYouLeadIn}</p>

                <ul className="space-y-2.5 pl-1">
                  {config.rightForYouBullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FAF6EE] mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={openRegistrationModal}
                  className="px-7 py-3 rounded-full border border-[#FAF6EE] text-[#FAF6EE] hover:bg-[#FAF6EE] hover:text-[#7B1131] font-heading font-bold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Register Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: FAQ SECTION (CMS-EDITABLE, NO SUBTITLE)                        */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE0D0]">
        <div className="max-w-4xl mx-auto space-y-10">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#3A1D1D] tracking-tight text-center leading-tight">
            {faqTitle.includes('Before You Register') ? (
              <>
                {faqTitle.replace('Before You Register', '')}
                <span
                  className="italic font-serif font-bold text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Before You Register
                </span>
              </>
            ) : (
              faqTitle
            )}
          </h2>

          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE0D0] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-[#7B1131]/30 transition-all duration-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="font-heading font-semibold text-sm sm:text-base text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-[#6E5652] group-hover:text-[#7B1131] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#7B1131]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 pt-0 text-xs sm:text-sm text-[#55403D] leading-relaxed font-sans">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: RECOMMENDED FOR YOU (#EEDDE2 BG + 3 CARDS)                     */}
      {/* ========================================================================= */}
      <section className="w-full bg-[#EEDDE2] text-[#3A1D1D] py-16 sm:py-20 lg:py-24 border-b border-[#E2CCD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="text-center max-w-[760px] mx-auto mb-12 sm:mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#3A1D1D] leading-[1.15] mb-4 tracking-tight">
              Recommended for{' '}
              <span
                className="italic font-serif font-bold text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                You
              </span>
            </h2>
            <p className="text-[#5C3F44] text-sm sm:text-base leading-[1.8] max-w-2xl mx-auto">
              Discover other services and classes we recommend to complement your care and support your journey.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 max-w-6xl mx-auto items-stretch">
            {config.recommendedItems.map((item) => (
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

      {/* ========================================================================= */}
      {/* SECTION 7: YOUR FIRST SEYOL RESOURCE (Free New Parent Starter Pack)       */}
      {/* ========================================================================= */}
      <YourFirstSeyolResource />

      {/* ========================================================================= */}
      {/* CLASS REGISTRATION MODAL                                                  */}
      {/* ========================================================================= */}
      {regModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
          <div
            className="fixed inset-0 bg-[#2D0411]/65 backdrop-blur-sm"
            onClick={closeRegistrationModal}
          />

          <div className="min-h-full flex items-center justify-center p-4 sm:p-6">
            <div
              className="relative bg-[#FAF6EE] rounded-3xl max-w-xl w-full p-6 sm:p-8 text-left shadow-2xl border border-[#EAE1D5] animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeRegistrationModal}
                aria-label="Close Registration Form"
                className="absolute top-5 right-5 p-2 rounded-full text-[#6E5652] hover:text-[#7B1131] hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-5">
                <div className="space-y-1 pr-8">
                  <h3 className="font-heading text-2xl font-extrabold text-[#3A1D1D]">
                    {config.isPackage ? 'Register for Your Package' : 'Register for Your Class'}
                  </h3>
                </div>

                {/* Soft Pink Class Summary Box */}
                <div className="rounded-2xl bg-[#F5E4EA] border border-[#E2CCD3] p-4 space-y-1 text-xs text-[#3A1D1D]">
                  <div className="font-heading font-extrabold text-sm text-[#7B1131]">
                    {config.classTitle}
                  </div>
                  <div className="font-sans text-[#552734] font-medium">
                    {formatLabel} • {durationLabel} •{' '}
                    {effectiveMode === 'in-person'
                      ? `In-Person: S$${inPersonPrice.toLocaleString('en-US')}`
                      : `Online: S$${onlinePrice.toLocaleString('en-US')}`}
                  </div>
                </div>

                <form onSubmit={handleRegistrationSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-heading font-bold text-[11px] uppercase tracking-wider text-[#3A1D1D] mb-2">
                      SELECT LEARNING MODE *
                    </label>
                    <div
                      className={`grid ${config.onlineOnly ? 'grid-cols-1' : 'grid-cols-2'} gap-2.5`}
                    >
                      {!config.onlineOnly && (
                        <button
                          type="button"
                          onClick={() => setLearningMode('in-person')}
                          className={`p-3 rounded-xl border text-left transition-colors font-semibold cursor-pointer ${
                            effectiveMode === 'in-person'
                              ? 'bg-[#7B1131] text-white border-[#7B1131]'
                              : 'bg-white text-[#3A1D1D] border-[#EAE1D5] hover:border-[#7B1131]/50'
                          }`}
                        >
                          <div>In-Person (Singapore)</div>
                          <div className="text-[11px] opacity-90 font-bold mt-0.5">
                            S${inPersonPrice.toLocaleString('en-US')}
                          </div>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setLearningMode('online')}
                        className={`p-3 rounded-xl border text-left transition-colors font-semibold cursor-pointer ${
                          effectiveMode === 'online'
                            ? 'bg-[#7B1131] text-white border-[#7B1131]'
                            : 'bg-white text-[#3A1D1D] border-[#EAE1D5] hover:border-[#7B1131]/50'
                        }`}
                      >
                        <div>Online (Worldwide)</div>
                        <div className="text-[11px] opacity-90 font-bold mt-0.5">
                          S${onlinePrice.toLocaleString('en-US')}
                        </div>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block font-heading font-bold text-[11px] uppercase tracking-wider text-[#3A1D1D] mb-2">
                      WHICH BEST DESCRIBES YOUR STAGE NOW? *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {STAGE_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setStage(opt)}
                          className={`py-2 px-3 rounded-xl border text-left transition-colors font-medium text-xs cursor-pointer ${
                            stage === opt
                              ? 'bg-[#7B1131] text-white border-[#7B1131] font-bold'
                              : 'bg-white text-[#3A1D1D] border-[#EAE1D5] hover:border-[#7B1131]/50'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-[#3A1D1D] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-[#3A1D1D] mb-1">
                        WhatsApp *
                      </label>
                      <div className="flex gap-1.5">
                        <select
                          aria-label="Country code"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="px-2 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] text-xs focus:outline-none focus:ring-1 focus:ring-[#7B1131] shrink-0"
                        >
                          {COUNTRY_CODES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.label}
                            </option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          required
                          value={whatsapp}
                          onChange={(e) => setWhatsapp(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-semibold text-[#3A1D1D] mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-semibold text-[#3A1D1D] mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-[#3A1D1D] mb-1">
                        What Would You Like to Learn?
                      </label>
                      <input
                        type="text"
                        value={learningGoal}
                        onChange={(e) => setLearningGoal(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#3A1D1D] leading-snug">
                      <input
                        type="checkbox"
                        required
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                        className="mt-0.5 rounded border-[#EAE1D5] text-[#7B1131] focus:ring-[#7B1131]"
                      />
                      <span>I agree to the Terms &amp; Conditions and Privacy Policy.</span>
                    </label>

                    <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#5C504D] leading-snug">
                      <input
                        type="checkbox"
                        checked={marketingConsent}
                        onChange={(e) => setMarketingConsent(e.target.checked)}
                        className="mt-0.5 rounded border-[#EAE1D5] text-[#7B1131] focus:ring-[#7B1131]"
                      />
                      <span>
                        I would like to receive updates about future SEYOL classes and resources. (Optional)
                      </span>
                    </label>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                      {submitError}
                    </div>
                  )}

                  <div className="pt-2 space-y-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-5 rounded-xl bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4 text-[#E8C574]" />
                      <span>{isSubmitting ? 'Processing...' : 'Add to Cart'}</span>
                    </button>

                    <p className="text-[11px] text-[#6E5652] text-center leading-relaxed">
                      Your registration confirmation and class access details will be shared via WhatsApp and email.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
