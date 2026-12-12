'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, Heart } from 'lucide-react';

const SEYOL_METHOD_TAGS = [
  {
    id: 'traditional',
    title: 'Traditional Care',
    icon: (
      <svg className="w-5 h-5 text-[#C8A45D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L9.5 8.5L3 11L8.5 14.5L11 21L13.5 14.5L20 12L13.5 9.5L12 2Z" fill="currentColor" fillOpacity="0.35" />
      </svg>
    ),
  },
  {
    id: 'standards',
    title: 'Professional Standards',
    icon: (
      <svg className="w-5 h-5 text-[#70152B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="currentColor" fillOpacity="0.35" />
      </svg>
    ),
  },
  {
    id: 'modern',
    title: 'Fitted for Modern Families',
    icon: (
      <svg className="w-5 h-5 text-[#E8C574]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export const SeyolDifferenceSection: React.FC = () => {
  // Rotating index for Block 2 (The SEYOL Method tags)
  const [activeTagIndex, setActiveTagIndex] = useState<number>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveTagIndex((prev) => (prev + 1) % SEYOL_METHOD_TAGS.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2] font-sans border-t border-[#ECE5DD]" id="seyol-difference">
      <div className="site-container mx-auto w-full space-y-10 sm:space-y-12">
        
        {/* Section Header */}
        <header className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[46px] lg:text-5xl font-bold text-[#651F32] tracking-tight leading-[1.18]">
            What Makes SEYOL Support{' '}
            <span
              className="italic font-serif text-[#651F32]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Different
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-[#796A61] leading-relaxed max-w-2xl mx-auto">
            Thoughtful support for mothers and babies, guided by individual needs, clear communication and care with intention.
          </p>
        </header>

        {/* 6-Card Bento Grid Matching Start Here Staggered Heights (Short/Tall rhythm) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-start">

          {/* ========================================================================= */}
          {/* COLUMN 1: Short Card (Top) + Tall Card (Bottom)                            */}
          {/* ========================================================================= */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7">

            {/* BLOCK 1: Traditional Care at the Core (Col 1 Top - SHORT Photo Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[280px] sm:h-[300px] lg:h-[285px] flex flex-col justify-between p-6 sm:p-7 border border-[#2C0711]/20 bg-cream-card">
              <img
                src="/assets4/seyol_difference_family.jpg"
                alt="Traditional Care at the Core"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              {/* Dark gradient overlay for text contrast */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#1A0308]/90 via-[#1A0308]/50 to-[#1A0308]/20 pointer-events-none" />

              {/* Top Content */}
              <div className="relative z-10 space-y-2 max-w-sm">
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug drop-shadow-sm">
                  Traditional Care at the Core
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/90 leading-relaxed drop-shadow-sm">
                  Rooted in familiar Indian mother and baby care practices passed through generations.
                </p>
              </div>
            </div>

            {/* BLOCK 4: Mother & Baby Considered Together (Col 1 Bottom - TALL Radar Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[420px] sm:h-[450px] lg:h-[435px] flex flex-col justify-between p-6 sm:p-7 border border-[#3D0A18] bg-gradient-to-b from-[#24050E] via-[#1A030A] to-[#100206] text-white">
              {/* Top Content */}
              <div className="relative z-10 space-y-2">
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug">
                  Mother &amp; Baby Considered Together
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/80 leading-relaxed max-w-xs">
                  Care that considers the mother’s recovery alongside baby’s everyday needs.
                </p>
              </div>

              {/* Glowing Synchronized Care Arc in SEYOL Warm Gold */}
              <div className="relative z-10 w-full h-56 sm:h-64 flex items-end justify-center overflow-hidden mt-auto">
                <div className="relative w-full max-w-[300px] h-[180px] sm:h-[200px]">
                  <svg className="w-full h-full text-[#E8C574]/25" viewBox="0 0 280 140" fill="none">
                    <path d="M 15 140 A 125 125 0 0 1 265 140" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
                    <path d="M 50 140 A 90 90 0 0 1 230 140" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
                    <path d="M 85 140 A 55 55 0 0 1 195 140" stroke="currentColor" strokeWidth="1.2" />

                    <defs>
                      <linearGradient id="radarSweepGold" x1="0%" y1="100%" x2="70%" y2="0%">
                        <stop offset="0%" stopColor="#E8C574" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#C8A45D" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <path d="M 140 140 L 70 30 A 125 125 0 0 1 140 15 Z" fill="url(#radarSweepGold)" />

                    <line x1="140" y1="140" x2="70" y2="30" stroke="#E8C574" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="70" cy="30" r="3.5" fill="#FFFFFF" />

                    <circle cx="140" cy="138" r="6" fill="#E8C574" />
                    <circle cx="140" cy="138" r="3" fill="#FFFFFF" />
                  </svg>

                  <div className="absolute left-2 bottom-2 text-[10.5px] font-semibold text-[#E8C574] uppercase tracking-wider">
                    Mother&apos;s Healing
                  </div>
                  <div className="absolute right-2 bottom-2 text-[10.5px] font-semibold text-[#E8C574] uppercase tracking-wider">
                    Baby&apos;s Routine
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* COLUMN 2: Tall Card (Top) + Short Card (Bottom)                            */}
          {/* ========================================================================= */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7">

            {/* BLOCK 2: The SEYOL Method (Col 2 Top - TALL 3D Rotating Stacked Tags) */}
            <div
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[420px] sm:h-[450px] lg:h-[435px] flex flex-col justify-between p-6 sm:p-7 border border-[#7B1131]/30 bg-gradient-to-br from-[#8C1B3C] via-[#7B1131] to-[#550A1F] text-white"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {/* Ambient Glow */}
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-gold/15 rounded-full blur-2xl pointer-events-none" />

              {/* Header Content */}
              <div className="relative z-10 space-y-2">
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug">
                  The SEYOL Method
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/85 leading-relaxed max-w-xs">
                  Unified standards tailored for every family.
                </p>
              </div>

              {/* 3 Stacked Interactive Rotating Tags (No Loading Dots) */}
              <div className="relative z-10 my-auto h-[190px] flex items-center justify-center">
                {SEYOL_METHOD_TAGS.map((tag, idx) => {
                  const position = (idx - activeTagIndex + SEYOL_METHOD_TAGS.length) % SEYOL_METHOD_TAGS.length;
                  const isCenter = position === 0;
                  const isTop = position === 2;

                  let slotClasses = '';
                  let transformStyle = '';
                  let zIndex = 10;

                  if (isCenter) {
                    slotClasses = 'bg-white text-[#651F32] border-[#E8DDD3] shadow-[0_16px_36px_rgba(0,0,0,0.45)] py-3 px-4 w-[96%] max-w-[290px]';
                    transformStyle = 'translate3d(0, 0, 0) scale(1.04)';
                    zIndex = 30;
                  } else if (isTop) {
                    slotClasses = 'bg-[#FAF0EB]/95 text-[#3A1D1D] border-white/60 shadow-md py-2.5 px-4 w-[88%] max-w-[270px] backdrop-blur-sm';
                    transformStyle = 'translate3d(0, -52px, 0) scale(0.92)';
                    zIndex = 10;
                  } else {
                    slotClasses = 'bg-[#2B040E]/90 text-[#FAF6EE] border border-[#7B1131]/60 shadow-md py-2.5 px-4 w-[90%] max-w-[275px] backdrop-blur-sm';
                    transformStyle = 'translate3d(0, 52px, 0) scale(0.94)';
                    zIndex = 20;
                  }

                  return (
                    <div
                      key={tag.id}
                      onClick={() => setActiveTagIndex(idx)}
                      style={{ transform: transformStyle, zIndex }}
                      className={`absolute rounded-xl border transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex items-center gap-3 cursor-pointer ${slotClasses}`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-black/5 flex items-center justify-center shrink-0">
                        {tag.icon}
                      </div>
                      <span className="font-heading font-bold text-xs sm:text-[13.5px] tracking-wide whitespace-nowrap">
                        {tag.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BLOCK 5: Care That Works in Real Life (Col 2 Bottom - SHORT Speech Bubbles Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[280px] sm:h-[300px] lg:h-[285px] flex flex-col justify-between p-6 sm:p-7 border border-[#EAD5CD] bg-gradient-to-br from-[#FAF2EC] via-[#F6E9DF] to-[#EEDFD2] text-[#3A1D1D]">
              {/* Top Content */}
              <div className="relative z-10 space-y-2">
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#3A1D1D] tracking-tight leading-snug">
                  Care That Works in Real Life
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#55403D] leading-relaxed max-w-xs">
                  Care designed to be easy to understand, follow and use at home.
                </p>
              </div>

              {/* Overlapping Speech Bubbles Motif (No Loading Dots) */}
              <div className="relative z-10 mt-auto pt-2 flex flex-col items-end gap-2 pr-1 pb-1">
                <div className="bg-[#7B1131] text-white px-3.5 py-2 rounded-2xl rounded-br-xs shadow-md flex items-center gap-2 transform group-hover:-translate-y-1 transition-transform">
                  <MessageSquare className="w-3.5 h-3.5 text-[#E8C574] shrink-0" />
                  <span className="text-[11px] font-heading font-semibold tracking-wide">
                    How did baby sleep today?
                  </span>
                </div>
                <div className="bg-white border border-[#EAC8D2] text-[#3A1D1D] px-3.5 py-1.5 rounded-2xl rounded-bl-xs shadow-lg flex items-center gap-2 transform translate-x-2 group-hover:translate-x-1 transition-transform">
                  <Heart className="w-3.5 h-3.5 fill-[#7B1131] text-[#7B1131] shrink-0" />
                  <span className="text-[11px] font-heading font-bold text-[#7B1131]">
                    Gentle, supported &amp; calm
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* COLUMN 3: Short Card (Top) + Tall Card (Bottom)                            */}
          {/* ========================================================================= */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7 md:col-span-2 lg:col-span-1">

            {/* BLOCK 3: Safety First, Always (Col 3 Top - SHORT Safety Sphere Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[280px] sm:h-[300px] lg:h-[285px] flex flex-col justify-between p-6 sm:p-7 border border-[#70152B]/40 bg-gradient-to-b from-[#70152B] via-[#8E2841] to-[#EBD5DA] text-white">
              {/* Top Content */}
              <div className="relative z-10 space-y-1.5">
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug drop-shadow-xs">
                  Safety First, Always
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#FAF0EB] leading-relaxed max-w-xs">
                  Safety, hygiene and clear boundaries are built into every step of how SEYOL services are delivered.
                </p>
              </div>

              {/* Safety Wireframe Sphere Graphic */}
              <div className="relative z-10 w-full h-28 sm:h-32 flex items-center justify-center mt-auto">
                <svg className="w-full h-full max-w-[230px] text-white/60 transition-transform duration-700 ease-out group-hover:scale-105" viewBox="0 0 200 130" fill="none">
                  <ellipse cx="100" cy="65" rx="58" ry="58" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                  <ellipse cx="100" cy="65" rx="58" ry="22" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
                  <ellipse cx="100" cy="65" rx="24" ry="58" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
                  <line x1="42" y1="65" x2="158" y2="65" stroke="currentColor" strokeWidth="1" />
                  <line x1="100" y1="7" x2="100" y2="123" stroke="currentColor" strokeWidth="1" />

                  <circle cx="62" cy="46" r="3.5" fill="#FFFFFF" />
                  <rect x="20" y="37" width="80" height="18" rx="9" fill="rgba(255,255,255,0.95)" />
                  <text x="60" y="49" fill="#70152B" fontSize="8" fontWeight="bold" textAnchor="middle">Hygiene Protocol</text>

                  <circle cx="140" cy="78" r="3.5" fill="#FFFFFF" />
                  <rect x="106" y="69" width="74" height="18" rx="9" fill="rgba(255,255,255,0.95)" />
                  <text x="143" y="81" fill="#70152B" fontSize="8" fontWeight="bold" textAnchor="middle">Safe Handling</text>

                  <circle cx="100" cy="65" r="5" fill="#E8C574" />
                  <circle cx="100" cy="65" r="2.5" fill="#70152B" />
                </svg>
              </div>
            </div>

            {/* BLOCK 6: From Booking to Ongoing Care (Col 3 Bottom - TALL Photo Card, No Care Portal Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[420px] sm:h-[450px] lg:h-[435px] flex flex-col justify-between p-6 sm:p-7 border border-[#2C0711]/20 bg-[#2C0711]">
              <img
                src="/images/why-families-begin-jemma.jpg"
                alt="From Booking to Ongoing Care"
                className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              {/* Dark gradient overlay for text contrast */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#1A0308]/90 via-[#1A0308]/40 to-[#1A0308]/75 pointer-events-none" />

              {/* Top Content */}
              <div className="relative z-10 space-y-2 max-w-sm">
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug drop-shadow-sm">
                  From Booking to Ongoing Care
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/90 leading-relaxed drop-shadow-sm">
                  Transparent booking process, preparation guidance, session updates and dedicated support.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default SeyolDifferenceSection;
