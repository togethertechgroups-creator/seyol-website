'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  GraduationCap,
  HeartHandshake,
  Package,
} from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import { TrustBadges } from '../../components/shared/TrustBadges';
import { TestimonialCarousel } from '../../components/shared/TestimonialCarousel';

interface EcosystemNode {
  id: string;
  title: string;
  description: string;
  href: string;
}

const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'services',
    title: 'Services',
    description: 'Being there for mothers and babies when they need us most.',
    href: '/services',
  },
  {
    id: 'classes',
    title: 'Classes',
    description: 'Helping families feel prepared for every new chapter.',
    href: '/classes',
  },
  {
    id: 'products',
    title: 'Products',
    description: 'Bringing the care we practise into the products you use.',
    href: '/products',
  },
  {
    id: 'resources',
    title: 'Resources',
    description: 'Making our knowledge available whenever and wherever you need it.',
    href: '/resources',
  },
  {
    id: 'careers',
    title: 'Careers & Training',
    description: 'Passing on our knowledge to those who share our passion for care.',
    href: '/careers',
  },
];

export default function OurStoryPage() {
  const { herStoryFounderData } = useCmsContent();

  const jemmaItem = herStoryFounderData?.items?.[0];
  const janetItem = herStoryFounderData?.items?.[1];

  const jemmaDesignation =
    jemmaItem?.subtitle ||
    'Founder of SEYOL | Mother of Four | Certified Birth & Postpartum Doula | Certified Childbirth Educator';
  const jemmaParagraphs = (
    jemmaItem?.description ||
    "Before SEYOL, I was a mother of four working in scientific research. Like many mothers, much of what I knew about caring for my children came from personal experience, learning through trial and error.\n\nMy journey into mother and baby care began when a close friend asked me to teach her daughter how to bathe her newborn. It made me realise how many new mothers needed someone to guide them through the early days of motherhood.\n\nOne family led to another, and through word-of-mouth recommendations, I found myself caring for more and more mothers and babies. I wanted to understand not only the traditional practices I had learnt over the years, but also the science behind them. With the encouragement of my family, particularly my husband, I pursued professional training and eventually founded SEYOL.\n\nSEYOL is more than a business to me. It is a part of who I am, where I come from and what I hope to leave behind."
  )
    .split(/\n\n+/)
    .filter(Boolean);
  const jemmaImage = jemmaItem?.media?.trim() || '/images/our-story/founder.png';

  const janetDesignation =
    janetItem?.subtitle || 'Ms Janet Francis | Certified Birth & Postpartum Doula';
  const janetParagraphs = (
    janetItem?.description ||
    'Growing up watching her mother care for mothers and babies, Janet developed an appreciation for maternal and newborn care from a young age. At just 16, she began learning alongside her mother, eventually pursuing professional training as a birth and postpartum doula.\n\nToday, Jemma and Janet bring together two generations of knowledge, experience and fresh perspectives. Their shared passion allows SEYOL to preserve its cultural roots while adapting to the needs of modern families.\n\nMore than a mother-daughter team, they share a purpose: to carry forward a family legacy of care.'
  )
    .split(/\n\n+/)
    .filter(Boolean);
  const janetImage = janetItem?.media?.trim() || '/images/our-story/co-founder.png';

  const scrollToStory = () => {
    const el = document.getElementById('story-behind-seyol');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#FAF6F0] text-[#3A1D1D] antialiased selection:bg-[#7B1131] selection:text-white">
      {/* ========================================================================= */}
      {/* SECTION 1 – HERO SECTION (Centered Maroon Design)                       */}
      {/* ========================================================================= */}
      <section
        style={{ backgroundColor: '#7B1131' }}
        className="w-full bg-[#7B1131] text-white pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 px-4 sm:px-6 lg:px-8 border-b border-[#5A0C24]"
      >
        <div className="max-w-4xl mx-auto text-center space-y-7 sm:space-y-8">
          <h1
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-normal text-white tracking-tight leading-[1.22]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            We&apos;re on a mission to make pregnancy and parenthood a more supported journey.
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1">
            <button
              type="button"
              onClick={scrollToStory}
              className="px-7 sm:px-8 py-3 sm:py-3.5 rounded-md bg-[#4E0B1F] hover:bg-[#3A0716] text-white border border-white/25 font-sans font-semibold text-xs sm:text-sm tracking-wide transition-all cursor-pointer shadow-sm"
            >
              Discover Our Story
            </button>

            <Link
              href="/services"
              className="px-7 sm:px-8 py-3 sm:py-3.5 rounded-md bg-white hover:bg-[#FAF6F0] text-[#7B1131] font-sans font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-sm"
            >
              Explore Our Care
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2 – THE STORY BEHIND SEYOL (Meet Ms Jemma Francis)                */}
      {/* ========================================================================= */}
      <section
        id="story-behind-seyol"
        className="py-16 sm:py-20 lg:py-24 border-b border-[#EAE1D5] bg-[#FAF6F0] scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          {/* Section Title: The Story Behind SEYOL ("SEYOL" bold & italic) */}
          <div className="text-center">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
              The Story Behind{' '}
              <span
                className="italic font-bold font-serif text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                SEYOL
              </span>
            </h2>
          </div>

          {/* Founder Grid: Photo Left, Narrative Right */}
          <div
            id="meet-jemma"
            className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-20"
          >
            <div className="md:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-3xl overflow-hidden shadow-lg border-4 border-white bg-[#F2EAE0]">
                <img
                  src={jemmaImage}
                  alt="Meet Ms Jemma Francis"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-4 text-left">
              <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#7B1131] tracking-tight leading-[1.15]">
                Meet Ms{' '}
                <span
                  className="italic font-bold font-serif"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Jemma Francis
                </span>
              </h3>

              <div className="font-serif italic text-xs sm:text-sm text-[#A87C4F] font-medium leading-relaxed">
                {jemmaDesignation}
              </div>

              <div className="space-y-3.5 font-sans text-xs sm:text-sm md:text-base text-[#5C4541] leading-relaxed pt-1">
                {jemmaParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3 – A MOTHER-DAUGHTER CARE TEAM (Image on Right)                  */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 border-b border-[#EAE1D5] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Narrative Content */}
            <div className="md:col-span-7 md:order-1 space-y-4 text-left">
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-[#7B1131] tracking-tight leading-[1.18]">
                A Mother-Daughter{' '}
                <span className="font-extrabold underline decoration-[#7B1131] underline-offset-4">
                  Care Team
                </span>
              </h2>

              <div className="font-serif italic text-xs sm:text-sm text-[#A87C4F] font-medium">
                {janetDesignation}
              </div>

              <div className="space-y-3.5 font-sans text-xs sm:text-sm md:text-base text-[#5C4541] leading-relaxed pt-1">
                {janetParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Right: Portrait Image */}
            <div className="md:col-span-5 md:order-2 flex justify-center">
              <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-3xl overflow-hidden shadow-lg border-4 border-[#FAF6F0] bg-[#F2EAE0]">
                <img
                  src={janetImage}
                  alt="Ms Janet Francis — A Mother-Daughter Care Team"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4 – WHY SEYOL EXISTS (#EEDDE2 BG)                                 */}
      {/* ========================================================================= */}
      <section
        id="method"
        style={{ backgroundColor: '#EEDDE2' }}
        className="w-full py-16 sm:py-20 lg:py-24 bg-[#EEDDE2] border-b border-[#E2CCD3] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Photo */}
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="w-full max-w-[280px] sm:max-w-[320px] aspect-[4/5] rounded-3xl overflow-hidden shadow-lg border-4 border-white bg-[#F2EAE0] relative">
                <Image
                  src="/images/our-story/why-seyol-care.jpg"
                  alt="Mother gently embracing and comforting sleeping newborn baby"
                  fill
                  unoptimized
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 280px, 320px"
                  priority
                />
              </div>
            </div>

            {/* Right Narrative */}
            <div className="md:col-span-8 space-y-5 text-left">
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[40px] font-bold text-[#7B1131] tracking-tight leading-[1.18]">
                Why SEYOL{' '}
                <span
                  className="italic font-bold font-serif"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Exists
                </span>
              </h2>

              <div className="space-y-3.5 font-sans text-xs sm:text-sm md:text-base text-[#4A2E33] leading-relaxed">
                <p>
                  For generations, knowledge of Indian mother and baby care was passed down within families. Today, changing lifestyles, smaller households and families living far apart mean that many parents no longer have access to the same support.
                </p>
                <p>
                  SEYOL was created to bridge this gap, bringing generations of knowledge together with professional expertise and adapting meaningful cultural practices to modern family life.
                </p>
                <p>
                  At the heart of everything we do is a simple belief: every mother deserves to be cared for, every baby deserves a nurturing beginning, and every family deserves someone to turn to.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5 – FROM SERVICES TO A CARE ECOSYSTEM (Staggered Bento Grid)      */}
      {/* ========================================================================= */}
      <section
        id="ecosystem"
        className="py-16 sm:py-20 lg:py-24 border-b border-[#EAE1D5] bg-[#FAF6F0] relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14 relative z-10">
          {/* Header (Subtitle removed; exact updated description) */}
          <div className="space-y-3 text-center max-w-2xl mx-auto">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#7B1131] tracking-tight leading-[1.16]">
              From Services to a{' '}
              <span
                className="italic font-bold font-serif"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Care Ecosystem
              </span>
            </h2>
            <p className="font-sans text-xs sm:text-sm md:text-base text-[#5C4541] leading-relaxed pt-1">
              What began with caring for mothers and babies has grown into a connected ecosystem, shaped by the needs of the families we serve.
            </p>
          </div>

          {/* 3-Column Staggered Bento Grid (adapted from The SEYOL Method) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-start">
            {/* ==================== COLUMN 1: SHORT TOP + TALL BOTTOM ==================== */}
            <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7">
              {/* Card 1: Services (Short Photo Card -> /services) */}
              <Link
                href={ECOSYSTEM_NODES[0].href}
                className="group relative rounded-3xl overflow-hidden h-[280px] sm:h-[300px] lg:h-[285px] shadow-warm-md border border-[#EAE1D5] block hover:-translate-y-1 hover:shadow-warm-xl transition-all duration-300"
              >
                <Image
                  src="/assets4/birth-doula-support.jpg"
                  alt="Services — Being there for mothers and babies when they need us most"
                  fill
                  unoptimized
                  className="object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1A0308]/90 via-[#1A0308]/50 to-[#1A0308]/25" />

                <div className="relative z-10 p-7 sm:p-8 flex flex-col justify-between h-full text-left">
                  <div className="space-y-2.5 max-w-[280px]">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-xl sm:text-[22px] font-bold text-white tracking-tight leading-snug">
                        {ECOSYSTEM_NODES[0].title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-[#E8C574] opacity-85 group-hover:translate-x-1 transition-transform shrink-0" />
                    </div>
                    <p className="font-sans text-xs sm:text-[13px] text-white/90 leading-relaxed">
                      {ECOSYSTEM_NODES[0].description}
                    </p>
                  </div>
                </div>
              </Link>

              {/* Card 2: Resources (Tall Concentric Arcs Card -> /resources) */}
              <Link
                href={ECOSYSTEM_NODES[3].href}
                className="group relative rounded-3xl overflow-hidden h-[420px] sm:h-[450px] lg:h-[435px] bg-gradient-to-b from-[#24050E] via-[#1A030A] to-[#100206] text-white shadow-warm-lg border border-[#3D1220] p-7 sm:p-8 flex flex-col justify-between hover:-translate-y-1 hover:shadow-warm-xl transition-all duration-300"
              >
                <div className="relative z-10 space-y-2.5 max-w-[280px] text-left">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-xl sm:text-[22px] font-bold text-white tracking-tight leading-snug">
                      {ECOSYSTEM_NODES[3].title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#E8C574] opacity-85 group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                  <p className="font-sans text-xs sm:text-[13px] text-white/80 leading-relaxed">
                    {ECOSYSTEM_NODES[3].description}
                  </p>
                </div>

                {/* Concentric Radar Motif */}
                <div className="relative w-full h-56 sm:h-64 flex items-end justify-center mt-2 pointer-events-none select-none overflow-hidden">
                  <svg viewBox="0 0 300 220" className="w-full h-full overflow-visible">
                    <defs>
                      <radialGradient id="ecosystemRadarGlow" cx="50%" cy="95%" r="60%">
                        <stop offset="0%" stopColor="#7B1131" stopOpacity="0.65" />
                        <stop offset="60%" stopColor="#4A0A1E" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#100206" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    <circle cx="150" cy="210" r="145" fill="url(#ecosystemRadarGlow)" />
                    <circle cx="150" cy="210" r="145" fill="none" stroke="#C8A45D" strokeOpacity="0.16" strokeWidth="1" />
                    <circle cx="150" cy="210" r="112" fill="none" stroke="#C8A45D" strokeOpacity="0.22" strokeWidth="1" />
                    <circle cx="150" cy="210" r="78" fill="none" stroke="#C8A45D" strokeOpacity="0.30" strokeWidth="1" />
                    <circle cx="150" cy="210" r="46" fill="none" stroke="#C8A45D" strokeOpacity="0.45" strokeWidth="1" />
                    <line x1="150" y1="210" x2="215" y2="112" stroke="#E8C574" strokeOpacity="0.6" strokeWidth="1.25" />
                    <circle cx="215" cy="112" r="7" fill="#E8C574" fillOpacity="0.2" />
                    <circle cx="215" cy="112" r="3.5" fill="#FFFDF9" />
                    <circle cx="150" cy="210" r="22" fill="#7B1131" stroke="#C8A45D" strokeOpacity="0.5" strokeWidth="1" />
                  </svg>
                </div>
              </Link>
            </div>

            {/* ==================== COLUMN 2: TALL TOP + SHORT BOTTOM ==================== */}
            <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7">
              {/* Card 3: SEYOL Ecosystem Hub (Tall Rich Maroon Card) */}
              <div className="relative rounded-3xl overflow-hidden h-[420px] sm:h-[450px] lg:h-[435px] bg-gradient-to-br from-[#8C1B3C] via-[#7B1131] to-[#550A1F] text-white shadow-warm-xl border border-[#7B1131] p-7 sm:p-8 flex flex-col justify-between">
                <div
                  className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#C8A45D]/15 blur-3xl pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 space-y-2.5 text-left">
                  <h3 className="font-heading text-xl sm:text-[22px] font-bold text-white tracking-tight leading-snug">
                    Care{' '}
                    <span
                      className="italic font-serif font-bold text-[#F5D793]"
                      style={{ fontFamily: "'Times New Roman', Times, serif" }}
                    >
                      Ecosystem
                    </span>
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-white/85 leading-relaxed">
                    What began with caring for mothers and babies has grown into a connected ecosystem, shaped by the needs of the families we serve.
                  </p>
                </div>

                {/* Stacked Clickable Ecosystem Pill List (matching Method Card 2 motif) */}
                <div className="relative z-10 mt-auto pt-4 flex flex-col items-center space-y-2.5">
                  <Link
                    href="/services"
                    className="w-[88%] flex items-center justify-between gap-2.5 rounded-2xl bg-[#2A0812]/70 border border-white/10 px-4 py-2.5 backdrop-blur-sm hover:bg-[#2A0812]/90 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center shrink-0 text-[#E8C574]">
                        <HeartHandshake className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-heading font-bold text-xs text-white/95">
                        Services
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E8C574]" />
                  </Link>

                  <Link
                    href="/classes"
                    className="w-full flex items-center justify-between gap-2.5 rounded-2xl bg-[#FFFDF9] text-[#3A1D1D] px-4 py-3 shadow-2xl border border-white hover:scale-[1.01] transition-transform"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#7B1131]/10 flex items-center justify-center shrink-0 text-[#7B1131]">
                        <GraduationCap className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-heading font-bold text-xs sm:text-[13px] text-[#3A1D1D]">
                        Classes
                      </span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#7B1131]" />
                  </Link>

                  <div className="w-[90%] grid grid-cols-3 gap-1.5">
                    <Link
                      href="/products"
                      className="flex items-center justify-center gap-1 rounded-xl bg-[#F7F1E8] hover:bg-white text-[#3A1D1D] px-2 py-2 text-[10px] font-heading font-bold transition-colors"
                    >
                      <Package className="w-3 h-3 text-[#7B1131] shrink-0" />
                      <span className="truncate">Products</span>
                    </Link>
                    <Link
                      href="/resources"
                      className="flex items-center justify-center gap-1 rounded-xl bg-[#F7F1E8] hover:bg-white text-[#3A1D1D] px-2 py-2 text-[10px] font-heading font-bold transition-colors"
                    >
                      <BookOpen className="w-3 h-3 text-[#7B1131] shrink-0" />
                      <span className="truncate">Resources</span>
                    </Link>
                    <Link
                      href="/careers"
                      className="flex items-center justify-center gap-1 rounded-xl bg-[#F7F1E8] hover:bg-white text-[#3A1D1D] px-2 py-2 text-[10px] font-heading font-bold transition-colors"
                    >
                      <Briefcase className="w-3 h-3 text-[#7B1131] shrink-0" />
                      <span className="truncate">Careers</span>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Card 4: Classes (Short Cream-Blush Card -> /classes) */}
              <Link
                href={ECOSYSTEM_NODES[1].href}
                className="group relative rounded-3xl overflow-hidden h-[280px] sm:h-[300px] lg:h-[285px] bg-gradient-to-br from-[#FAF2EC] via-[#F6E9DF] to-[#EEDFD2] text-[#3A1D1D] shadow-warm-md border border-[#E6D6C8] p-7 sm:p-8 flex flex-col justify-between hover:-translate-y-1 hover:shadow-warm-xl transition-all duration-300"
              >
                <div className="space-y-2.5 max-w-[280px] relative z-10 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-xl sm:text-[22px] font-bold text-[#7B1131] tracking-tight leading-snug">
                      {ECOSYSTEM_NODES[1].title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#7B1131] group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                  <p className="font-sans text-xs sm:text-[13px] text-[#5C4541] leading-relaxed">
                    {ECOSYSTEM_NODES[1].description}
                  </p>
                </div>

                {/* Stacked Pill Accent Motif */}
                <div className="relative z-10 flex flex-col items-end space-y-2 pt-2">
                  <div className="inline-flex items-center gap-2 bg-[#7B1131] text-white px-4 py-2 rounded-2xl rounded-br-sm shadow-warm-sm">
                    <GraduationCap className="w-3.5 h-3.5 text-[#E8C574] shrink-0" />
                    <span className="font-heading text-xs font-bold">Classes</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 bg-white text-[#7B1131] px-4 py-2 rounded-2xl rounded-tr-sm border border-[#E6D6C8] shadow-sm">
                    <span className="font-sans text-[11px] font-semibold">Explore</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            </div>

            {/* ==================== COLUMN 3: SHORT TOP + TALL BOTTOM ==================== */}
            <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7 md:col-span-2 lg:col-span-1">
              {/* Card 5: Careers & Training (Short Warm Cream Wireframe Globe Card -> /careers) */}
              <Link
                href={ECOSYSTEM_NODES[4].href}
                className="group relative rounded-3xl overflow-hidden h-[280px] sm:h-[300px] lg:h-[285px] bg-gradient-to-br from-[#F5EFE6] via-[#EEE5D8] to-[#E5D9C8] text-[#3A1D1D] shadow-warm-md border border-[#E0D3C3] p-7 sm:p-8 flex flex-col justify-between hover:-translate-y-1 hover:shadow-warm-xl transition-all duration-300"
              >
                <div className="relative z-20 space-y-2.5 max-w-[280px] text-left">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading text-xl sm:text-[22px] font-bold text-[#7B1131] tracking-tight leading-snug">
                      {ECOSYSTEM_NODES[4].title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-[#7B1131] group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                  <p className="font-sans text-xs sm:text-[13px] text-[#5C4541] leading-relaxed">
                    {ECOSYSTEM_NODES[4].description}
                  </p>
                </div>

                {/* Wireframe Globe Motif */}
                <div className="relative w-full h-28 flex items-center justify-center pointer-events-none select-none mt-1">
                  <svg viewBox="0 0 220 120" className="w-48 h-28 opacity-40" aria-hidden="true">
                    <circle cx="110" cy="60" r="46" fill="none" stroke="#C8A45D" strokeWidth="1" />
                    <ellipse cx="110" cy="60" rx="22" ry="46" fill="none" stroke="#C8A45D" strokeWidth="0.9" />
                    <ellipse cx="110" cy="60" rx="46" ry="18" fill="none" stroke="#C8A45D" strokeWidth="0.9" />
                    <line x1="64" y1="60" x2="156" y2="60" stroke="#7B1131" strokeOpacity="0.4" strokeWidth="0.8" />
                  </svg>

                  <div className="absolute left-1 bottom-2 inline-flex items-center gap-1.5 bg-white/95 text-[#3A1D1D] px-3 py-1.5 rounded-full text-[11px] font-heading font-semibold shadow-sm border border-[#E6D9C9]">
                    <span className="w-2 h-2 rounded-full bg-[#C8A45D]" />
                    <span>Careers</span>
                  </div>
                  <div className="absolute right-1 bottom-6 inline-flex items-center gap-1.5 bg-[#7B1131] text-white px-3 py-1.5 rounded-full text-[11px] font-heading font-semibold shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-[#E8C574]" />
                    <span>Training</span>
                  </div>
                </div>
              </Link>

              {/* Card 6: Products (Tall Photo Card -> /products) */}
              <Link
                href={ECOSYSTEM_NODES[2].href}
                className="group relative rounded-3xl overflow-hidden h-[420px] sm:h-[450px] lg:h-[435px] bg-[#FAF6F0] shadow-warm-lg border border-[#EAE1D5] block hover:-translate-y-1 hover:shadow-warm-xl transition-all duration-300"
              >
                <Image
                  src="/images/soothing-baby-massage-oil.png"
                  alt="Products — Bringing the care we practise into the products you use"
                  fill
                  unoptimized
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#1A0308]/90 via-[#1A0308]/40 to-[#1A0308]/25" />

                <div className="relative z-10 p-7 sm:p-8 flex flex-col justify-between h-full text-left">
                  <div className="space-y-2.5 max-w-[280px]">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-xl sm:text-[22px] font-bold text-white tracking-tight leading-snug">
                        {ECOSYSTEM_NODES[2].title}
                      </h3>
                      <ArrowRight className="w-4 h-4 text-[#E8C574] opacity-85 group-hover:translate-x-1 transition-transform shrink-0" />
                    </div>
                    <p className="font-sans text-xs sm:text-[13px] text-white/90 leading-relaxed">
                      {ECOSYSTEM_NODES[2].description}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6 – PRESS STRIP (AS SEEN IN)                                      */}
      {/* ========================================================================= */}
      <TrustBadges
        variant="press"
        pressHeading="AS SEEN IN"
        mewatchUrl="https://www.mewatch.sg/show/Ethiroli-30368"
      />

      {/* ========================================================================= */}
      {/* SECTION 7 – TESTIMONIALS (Families We Have Walked With, No Button)        */}
      {/* ========================================================================= */}
      <TestimonialCarousel
        id="families-walked-with"
        heading={
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            Families We Have{' '}
            <span
              className="italic font-bold font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Walked With
            </span>
          </h2>
        }
        subtitle=""
      />

      {/* ========================================================================= */}
      {/* SECTION 8 – FINAL CTA SECTION                                             */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6F0]">
        <div className="max-w-4xl mx-auto text-center space-y-7 bg-white rounded-3xl border border-[#EAE1D5] shadow-warm-md px-6 sm:px-12 py-12 sm:py-16">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.2]">
            Every family has a story.{' '}
            <span
              className="italic font-bold font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Let us be part of yours.
            </span>
          </h2>

          <div>
            <Link
              href="/#your-stage-next-step"
              className="inline-flex items-center space-x-2 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-[1.02] transition-all"
            >
              <span>Begin Your SEYOL Journey</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
