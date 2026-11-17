'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  Users,
  Star,
  ShieldCheck,
  Award,
  CheckCircle2,
  ArrowRight,
  Sparkles,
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

  const mothers = parseStat(homeSettings?.mothersSupported, 2400);
  const families = parseStat(homeSettings?.familiesSupported, 1800);

  const communityStats = [
    {
      numericValue: 9,
      suffix: '+',
      label: 'Years of Experience',
      desc: 'Delivering trusted, heritage-rooted care to mothers and families across Singapore and beyond.',
      icon: Users,
    },
    {
      numericValue: mothers.val,
      suffix: mothers.suf,
      label: 'Mothers Guided',
      desc: 'Nurtured through pregnancy, postpartum confinement recovery, and newborn early days.',
      icon: Heart,
    },
    {
      numericValue: families.val,
      suffix: families.suf,
      label: 'Families Supported',
      desc: 'Creating lasting generational peace of mind and culturally rooted care in modern homes.',
      icon: Star,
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
        <p className="font-sans text-sm sm:text-base md:text-lg text-[#55403D] max-w-2xl mx-auto leading-relaxed">
          Where sacred ancestral traditions, certified doula leadership, and a thriving community of modern families come together.
        </p>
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
              <span className="text-[11px] font-heading font-extrabold uppercase tracking-widest text-[#7B1131] bg-[#FAF0EB] border border-[#EAC8D2] px-3.5 py-1 rounded-full inline-block">
                Our Sacred Origin &amp; Leadership
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#3A1D1D] tracking-tight leading-snug">
                Guiding New Beginnings with Ancestral Devotion
              </h3>
              <p className="font-sans text-sm sm:text-base md:text-[17px] text-[#55403D] leading-relaxed">
                Derived from an <strong className="text-[#7B1131] font-bold">Ancient Tamil word</strong> signifying the <strong className="text-[#7B1131] font-bold">God of Newborns</strong>, our company name <strong className="font-bold text-[#3A1D1D]">SEYOL</strong> embodies our commitment to guiding parents starting from conception to childbirth.
              </p>
            </div>

            {/* Founder Quote Spotlight Card */}
            <div className="p-5 sm:p-6 rounded-2xl bg-white/90 border border-[#EAE1D5] shadow-warm-xs space-y-3.5 backdrop-blur-sm relative">
              <Quote className="w-8 h-8 text-[#C8A45D]/40 absolute top-4 right-4 pointer-events-none" />
              <p className="text-xs sm:text-sm text-[#55403D] leading-relaxed font-sans">
                Headquartered in Singapore, <strong className="text-[#3A1D1D]">SEYOL</strong> is a family business led by <strong className="text-[#7B1131] font-bold">Mrs. Jemma Francis</strong>, a Certified Birth &amp; Postpartum Doula and Childbirth Educator.
              </p>

              <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#7B1131] font-normal leading-relaxed pt-1">
                &ldquo;Embrace the warmth of Indian tradition coupled with our passion and dedication at SEYOL, your trusted partner in the beautiful journey to parenthood!&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-2 border-t border-[#F1E7DC]">
                <div className="w-9 h-9 rounded-full bg-[#FAF0EB] text-[#7B1131] border border-[#EAC8D2] flex items-center justify-center font-serif text-sm font-bold shrink-0">
                  JF
                </div>
                <div>
                  <div className="font-heading font-bold text-xs sm:text-sm text-[#3A1D1D]">
                    {homeSettings?.founderName || 'Mrs. Jemma Francis'}
                  </div>
                  <div className="text-[11px] text-[#6E5652] font-sans">
                    {homeSettings?.founderTitle || 'Founder, Certified Doula & Childbirth Educator'}
                  </div>
                </div>
              </div>
            </div>

            {/* Credentials Row & CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/our-story"
                className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 transition-all duration-200 inline-flex items-center gap-2 group"
              >
                <span>Read Full Founder Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#55403D] font-medium">
                <span className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7B1131]" />
                  <span>Singapore HQ</span>
                </span>
                <span>•</span>
                <span className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7B1131]" />
                  <span>Certified Doula Led</span>
                </span>
                <span>•</span>
                <span className="flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7B1131]" />
                  <span>MOM Licensed</span>
                </span>
              </div>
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
                alt={homeSettings?.founderName || 'Mrs. Jemma Francis - Founder of SEYOL'}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a0c16]/95 via-[#2a0c16]/30 to-transparent pointer-events-none" />
              
              {/* Overlaid Badges on Image */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md border border-white/50 text-[#7B1131] px-3 py-1 rounded-full text-[10px] font-heading font-bold shadow-sm flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#C8A45D]" />
                <span>Certified Doula Matron</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1.5">
                <div className="text-[11px] font-heading font-bold text-[#E8C574] tracking-wider uppercase">
                  {homeSettings?.founderTitle || 'Founder & Childbirth Educator'}
                </div>
                <h4 className="font-heading text-xl sm:text-2xl font-bold text-white">
                  {homeSettings?.founderName || 'Mrs. Jemma Francis'}
                </h4>
                <p className="text-xs text-white/85 font-sans">
                  {homeSettings?.founderSubtitle || 'Certified Birth & Postpartum Doula • Singapore & India'}
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Part B: Unified Community Impact Shelf */}
        <div className="relative z-10 pt-6 sm:pt-8 border-t border-[#EAE1D5]/80 space-y-8">
          
          {/* Community Shelf Header */}
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-[11px] font-heading font-extrabold uppercase tracking-widest text-[#7B1131] bg-[#FAF0EB] border border-[#EAC8D2] px-3.5 py-1 rounded-full inline-block">
              Our Growing Family Community
            </span>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3A1D1D] tracking-tight">
              Trusted by Thousands of Mothers &amp; Families
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#55403D] leading-relaxed">
              Every milestone represents real families guided with devotion, cultural comfort, and clinical safety.
            </p>
          </div>

          {/* 3 Modern Floating Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
            {communityStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-6 sm:p-7 shadow-[0_8px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.1)] border border-[#EAE1D5] transition-all duration-300 flex flex-col justify-between space-y-3 group hover:-translate-y-1.5 relative overflow-hidden text-left"
                >
                  {/* Top Row: Counter Number + Icon Badge */}
                  <div className="flex items-center justify-between w-full">
                    <div className="font-heading font-black text-4xl sm:text-5xl text-[#7B1131] tracking-tight">
                      <StatsCounter
                        value={stat.numericValue}
                        suffix={stat.suffix}
                        duration={1.8}
                      />
                    </div>

                    <div className="w-12 h-12 rounded-full bg-[#FAF0EB] text-[#7B1131] flex items-center justify-center border border-[#EAC8D2] shadow-2xs group-hover:scale-110 group-hover:bg-[#7B1131] group-hover:text-white transition-all duration-300 shrink-0">
                      <Icon className="w-5 h-5" />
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

                  {/* Description */}
                  <p className="text-xs text-[#6E5652] leading-relaxed font-normal pt-1">
                    {stat.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </section>
  );
};

export default WhyFamiliesBeginWithSeyol;
