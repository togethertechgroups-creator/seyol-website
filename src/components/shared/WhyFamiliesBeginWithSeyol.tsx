'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Quote
} from 'lucide-react';
import StatsCounter from '../ui/StatsCounter';
import communityBgSrc from '../../assets4/community-bg.png';
import { useAdminData } from '../../context/AdminDataContext';

export const WhyFamiliesBeginWithSeyol: React.FC = () => {
  const { homeSettings } = useAdminData();

  // Helper to parse numeric string like "2,400+" or "300+"
  const parseStat = (str?: string, defaultVal: number = 300) => {
    if (!str) return { val: defaultVal, suf: '+' };
    const num = parseInt(str.replace(/[^0-9]/g, ''), 10);
    const suf = str.includes('+') ? '+' : (str.match(/[^0-9, ]+$/)?.[0] || '+');
    return { val: isNaN(num) ? defaultVal : num, suf: suf || '+' };
  };

  const babies = parseStat(homeSettings?.mothersSupported, 2400);
  const families = parseStat(homeSettings?.familiesSupported, 1800);

  const rawFounderName = homeSettings?.founderName?.trim() || '';
  const displayFounderName =
    !rawFounderName || rawFounderName.toLowerCase() === 'founder, seyol'
      ? 'Ms Jemma Francis'
      : rawFounderName;
  const rawFounderTitle = homeSettings?.founderTitle?.trim() || '';
  const displayFounderTitle =
    !rawFounderTitle ||
    rawFounderTitle.toLowerCase().includes('childbirth educator') ||
    rawFounderTitle.toLowerCase().includes('jemma')
      ? 'Founder, SEYOL'
      : rawFounderTitle;
  const rawFounderSubtitle = homeSettings?.founderSubtitle?.trim() || '';
  const displayFounderSubtitle =
    !rawFounderSubtitle ||
    rawFounderSubtitle.includes('Singapore & India') ||
    rawFounderSubtitle.toLowerCase().includes('founder & childbirth educator') ||
    rawFounderSubtitle.toLowerCase().includes('founder &amp; childbirth educator')
      ? 'Certified Birth & Postpartum Doula · Childbirth Educator'
      : rawFounderSubtitle;

  const communityStats = [
    {
      numericValue: 9,
      suffix: '+',
      label: 'Years of Experience',
    },
    {
      numericValue: babies.val,
      suffix: babies.suf,
      label: 'Babies Supported',
    },
    {
      numericValue: families.val,
      suffix: families.suf,
      label: 'Families Supported',
    },
  ];

  return (
    <section id="why-families-begin" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full space-y-12 sm:space-y-16 border-b border-cream-border/60 font-sans">
      
      {/* 1. Master Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.14]">
          Why Families Begin{' '}
          <span
            className="italic font-serif text-[#7B1131]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            with SEYOL
          </span>
        </h2>
      </div>

      {/* 2. Unified Card: Founder Story, Sacred Origin & Community Impact */}
      <div className="relative rounded-3xl sm:rounded-[36px] bg-gradient-to-br from-[#FCFAF7] via-[#FAF6EE] to-[#F3EBE0] border border-[#EAE1D5] p-7 sm:p-10 lg:p-14 shadow-warm-lg overflow-hidden space-y-12 sm:space-y-14">
        {/* Subtle Watermark */}
        <div className="absolute -right-16 -top-16 opacity-[0.03] pointer-events-none select-none">
          <span className="font-serif text-[220px] font-black text-[#7B1131]">SEYOL</span>
        </div>

        {/* Ambient Warm Radial Scrim */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#C8A45D]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#7B1131]/10 rounded-full blur-3xl pointer-events-none" />

        {/* Part A: Founder Story & Sacred Origin Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
          
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h3 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#3A1D1D] tracking-tight leading-snug">
                From One Mother to Another
              </h3>
              <p className="font-sans text-sm sm:text-base md:text-[17px] text-[#55403D] leading-relaxed">
                SEYOL was built from my experience as a mother of four and a simple wish to support other families. What started with helping just one friend bathe her newborn grandchild grew into years of hands-on care, professional learning and adapting traditional Indian mother and baby care for modern families.
              </p>
            </div>

            {/* Founder Quote Spotlight Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/90 border border-[#EAE1D5] shadow-warm-xs space-y-3.5 backdrop-blur-sm relative">
              <Quote className="w-8 h-8 text-[#C8A45D]/40 absolute top-4 right-4 pointer-events-none" />
              <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#7B1131] font-normal leading-relaxed pt-1">
                &ldquo;Every family is different. My aim has always been to understand what each mother and baby needs, and support them in a way that feels practical, respectful and personal.&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-2">
                <div className="space-y-0.5">
                  <div className="font-heading font-bold text-sm sm:text-base text-[#3A1D1D]">
                    {displayFounderName}
                  </div>
                  <div className="font-heading font-bold text-xs sm:text-sm text-[#3A1D1D]">
                    {displayFounderTitle}
                  </div>
                  <div className="text-[11px] text-[#6E5652] font-sans">
                    {displayFounderSubtitle}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/our-story"
                className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 transition-all duration-200 inline-flex items-center gap-2 group"
              >
                <span>Read Her Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Founder Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden shadow-warm-lg border-2 border-[#EAE1D5] aspect-[4/5] bg-[#3A1D1D] group">
              <img
                src={
                  homeSettings?.founderStoryImage && !homeSettings.founderStoryImage.includes('unsplash')
                    ? homeSettings.founderStoryImage
                    : '/images/founder-jemma-francis.jpg'
                }
                alt="Founder, SEYOL"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </div>

        </div>

        {/* Part B: Unified Community Impact Shelf */}
        <div className="relative z-10 pt-2 space-y-8">

          {/* 3 Modern Floating Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
            {communityStats.map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.1)] border border-[#EAE1D5] transition-all duration-300 flex flex-col justify-between space-y-3 group hover:-translate-y-1.5 relative overflow-hidden text-left"
                >
                  {/* Top Row: Counter Number */}
                  <div className="flex items-center justify-between w-full">
                    <div className="font-heading font-black text-4xl sm:text-5xl text-[#7B1131] tracking-tight">
                      <StatsCounter
                        value={stat.numericValue}
                        suffix={stat.suffix}
                        duration={1.8}
                      />
                    </div>
                  </div>

                  {/* Stat Title */}
                  <h4 className="font-heading font-bold text-sm sm:text-base text-[#3A1D1D] tracking-tight pt-1">
                    {stat.label}
                  </h4>

                  {/* Decorative Mini Gold Line with Maroon Dot */}
                  <div className="w-12 h-[2px] bg-[#7B1131] relative my-0.5">
                    <div className="w-2 h-2 rounded-full bg-[#7B1131] absolute -top-[3px] right-0 ring-2 ring-white" />
                  </div>
                </div>
              ))}
          </div>

        </div>

      </div>

    </section>
  );
};

export default WhyFamiliesBeginWithSeyol;
