'use client';

import React, { useState, useEffect } from 'react';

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
      <div className="max-w-[1240px] mx-auto space-y-10 sm:space-y-12">
        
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

        {/* 6-Card Bento Grid in SEYOL Brand Color Theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          
          {/* ========================================================================= */}
          {/* BLOCK 1: Traditional Care at the Core (Family Photo with Maroon Vignette) */}
          {/* ========================================================================= */}
          <div className="relative rounded-[26px] sm:rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[360px] flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 group border border-[#2C0711]/20">
            {/* Background Image */}
            <img
              src="/assets4/seyol_difference_family.jpg"
              alt="Traditional Care at the Core"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Rich Wine Maroon Gradient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C0711]/95 via-[#2C0711]/50 to-[#2C0711]/25 pointer-events-none" />

            {/* Top Content */}
            <div className="relative z-10 p-6 sm:p-7 space-y-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug drop-shadow-sm">
                Traditional Care at the Core
              </h3>
              <p className="font-sans text-xs sm:text-[13.5px] text-[#FAF0EB] leading-relaxed max-w-[280px] drop-shadow-xs">
                Rooted in familiar Indian mother and baby care practices passed through generations
              </p>
            </div>

            {/* Bottom SEYOL Pill Badge */}
            <div className="relative z-10 p-6 pt-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#70152B]/85 backdrop-blur-md text-[#F7F4EF] text-[11px] font-semibold tracking-wide border border-[#F3C49F]/30 shadow-xs">
                <span className="text-[#E8C574]">✦</span> Generations of Nurturing
              </span>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* BLOCK 2: The SEYOL Method (3 Stacked Rotating Tags in Deep SEYOL Maroon)  */}
          {/* ========================================================================= */}
          <div 
            className="relative rounded-[26px] sm:rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[360px] bg-gradient-to-br from-[#4A0A1C] via-[#3E0716] to-[#24030B] text-white p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 border border-[#7B1131]/60"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Ambient Gold & Maroon Glow */}
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#C8A45D]/15 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#7B1131]/40 rounded-full blur-2xl pointer-events-none" />

            {/* Header Text */}
            <div className="relative z-10 text-center space-y-1">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                The SEYOL Method
              </h3>
              <p className="text-[12px] text-[#E8C574]/80 font-sans">
                Unified standards tailored for every family
              </p>
            </div>

            {/* 3 Stacked Interactive Rotating Tags */}
            <div className="relative z-10 my-auto h-[160px] flex items-center justify-center">
              {SEYOL_METHOD_TAGS.map((tag, idx) => {
                const position = (idx - activeTagIndex + SEYOL_METHOD_TAGS.length) % SEYOL_METHOD_TAGS.length;
                const isCenter = position === 0;
                const isBottom = position === 1;
                const isTop = position === 2;

                let slotClasses = '';
                let transformStyle = '';
                let zIndex = 10;

                if (isCenter) {
                  // Active center tag: Clean White card with Maroon text & elevated shadow
                  slotClasses = 'bg-white text-[#651F32] border-[#E8DDD3] shadow-[0_16px_36px_rgba(0,0,0,0.45)] py-3 px-4 w-[96%] max-w-[290px]';
                  transformStyle = 'translate3d(0, 0, 0) scale(1.04)';
                  zIndex = 30;
                } else if (isTop) {
                  // Top tag: Warm Soft Cream card with dark text
                  slotClasses = 'bg-[#FAF0EB]/95 text-[#3A1D1D] border-white/60 shadow-md py-2.5 px-4 w-[88%] max-w-[270px] backdrop-blur-sm';
                  transformStyle = 'translate3d(0, -48px, 0) scale(0.92)';
                  zIndex = 10;
                } else {
                  // Bottom tag: Deep Wine translucent card
                  slotClasses = 'bg-[#2B040E]/90 text-[#FAF6EE] border border-[#7B1131]/60 shadow-md py-2.5 px-4 w-[90%] max-w-[275px] backdrop-blur-sm';
                  transformStyle = 'translate3d(0, 48px, 0) scale(0.94)';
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

            {/* Rotation Dots Indicator in Warm Gold */}
            <div className="relative z-10 flex justify-center items-center gap-1.5 pt-2">
              {SEYOL_METHOD_TAGS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveTagIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeTagIndex === i ? 'w-6 bg-[#E8C574]' : 'w-1.5 bg-white/40'
                  }`}
                  aria-label={`Select tag ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* ========================================================================= */}
          {/* BLOCK 3: Safety First, Always (Warm Rose-Maroon Gradient with Sphere)     */}
          {/* ========================================================================= */}
          <div className="relative rounded-[26px] sm:rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[360px] bg-gradient-to-b from-[#70152B] via-[#8E2841] to-[#EBD5DA] text-white p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 border border-[#70152B]/40">
            {/* Header Content */}
            <div className="relative z-10 space-y-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug drop-shadow-xs">
                Safety First, Always
              </h3>
              <p className="font-sans text-xs sm:text-[13.5px] text-[#FAF0EB] leading-relaxed max-w-[300px]">
                Safety, hygiene and clear boundaries are built into every step of how SEYOL services are delivered
              </p>
            </div>

            {/* Safety Wireframe Sphere Graphic in SEYOL Tones */}
            <div className="relative z-10 w-full h-[145px] flex items-center justify-center mt-2">
              <svg className="w-full h-full max-w-[240px] text-white/60" viewBox="0 0 200 130" fill="none">
                {/* Concentric latitude & longitude wireframe ellipses */}
                <ellipse cx="100" cy="65" rx="60" ry="60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                <ellipse cx="100" cy="65" rx="60" ry="24" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
                <ellipse cx="100" cy="65" rx="26" ry="60" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
                <line x1="40" y1="65" x2="160" y2="65" stroke="currentColor" strokeWidth="1" />
                <line x1="100" y1="5" x2="100" y2="125" stroke="currentColor" strokeWidth="1" />

                {/* Floating Node 1: Hygiene Protocol in Maroon */}
                <circle cx="62" cy="46" r="3.5" fill="#FFFFFF" />
                <rect x="22" y="38" width="76" height="18" rx="9" fill="rgba(255,255,255,0.92)" />
                <text x="60" y="50" fill="#70152B" fontSize="8" fontWeight="bold" textAnchor="middle">Hygiene Protocol</text>

                {/* Floating Node 2: Safe Handling in Maroon */}
                <circle cx="140" cy="78" r="3.5" fill="#FFFFFF" />
                <rect x="108" y="70" width="70" height="18" rx="9" fill="rgba(255,255,255,0.92)" />
                <text x="143" y="82" fill="#70152B" fontSize="8" fontWeight="bold" textAnchor="middle">Safe Handling</text>

                {/* Center Core Shield Dot in Gold */}
                <circle cx="100" cy="65" r="5" fill="#E8C574" />
                <circle cx="100" cy="65" r="2.5" fill="#70152B" />
              </svg>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* BLOCK 4: Mother & Baby Considered Together (Midnight Wine with Gold Radar)*/}
          {/* ========================================================================= */}
          <div className="relative rounded-[26px] sm:rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[360px] bg-gradient-to-br from-[#2D050F] via-[#20030A] to-[#140106] text-white p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 border border-[#4A0A1C]">
            {/* Header Content */}
            <div className="relative z-10 space-y-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug drop-shadow-xs">
                Mother &amp; Baby Considered Together
              </h3>
              <p className="font-sans text-xs sm:text-[13.5px] text-[#FAF0EB]/90 leading-relaxed max-w-[300px]">
                Care that considers the mother’s recovery alongside baby’s everyday needs
              </p>
            </div>

            {/* Glowing Synchronized Care Arc in SEYOL Warm Gold */}
            <div className="relative z-10 w-full h-[150px] flex items-end justify-center overflow-hidden">
              <div className="relative w-[280px] h-[140px]">
                {/* Concentric Arc Rings in Gold tint */}
                <svg className="w-full h-full text-[#E8C574]/25" viewBox="0 0 280 140" fill="none">
                  <path d="M 15 140 A 125 125 0 0 1 265 140" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 4" />
                  <path d="M 50 140 A 90 90 0 0 1 230 140" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
                  <path d="M 85 140 A 55 55 0 0 1 195 140" stroke="currentColor" strokeWidth="1.2" />

                  {/* Gradient Radar Wedge in Warm Gold */}
                  <defs>
                    <linearGradient id="radarSweepGold" x1="0%" y1="100%" x2="70%" y2="0%">
                      <stop offset="0%" stopColor="#E8C574" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#C8A45D" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  <path d="M 140 140 L 70 30 A 125 125 0 0 1 140 15 Z" fill="url(#radarSweepGold)" />

                  {/* Radar Scanning Line in Gold */}
                  <line x1="140" y1="140" x2="70" y2="30" stroke="#E8C574" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="70" cy="30" r="3.5" fill="#FFFFFF" />

                  {/* Origin Pulse Dot */}
                  <circle cx="140" cy="138" r="6" fill="#E8C574" />
                  <circle cx="140" cy="138" r="3" fill="#FFFFFF" />
                </svg>

                {/* Subtitle Labels for synchronized care in Gold */}
                <div className="absolute left-3 bottom-2 text-[10.5px] font-semibold text-[#E8C574] uppercase tracking-wider">
                  Mother&apos;s Healing
                </div>
                <div className="absolute right-3 bottom-2 text-[10.5px] font-semibold text-[#E8C574] uppercase tracking-wider">
                  Baby&apos;s Routine
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* BLOCK 5: Care That Works in Real Life (Warm Rose-Blush with Maroon Heart) */}
          {/* ========================================================================= */}
          <div className="relative rounded-[26px] sm:rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[360px] bg-gradient-to-b from-[#8C3449] via-[#B2576C] to-[#FCEAEF] text-white p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 border border-[#8C3449]/40">
            {/* Header Content */}
            <div className="relative z-10 space-y-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug drop-shadow-xs">
                Care That Works in Real Life
              </h3>
              <p className="font-sans text-xs sm:text-[13.5px] text-[#FAF0EB] leading-relaxed max-w-[300px]">
                Care designed to be easy to understand, follow and use at home
              </p>
            </div>

            {/* Stylized Speech Bubbles with Maroon Heart */}
            <div className="relative z-10 w-full h-[150px] flex items-center justify-center">
              <div className="relative w-[180px] h-[120px]">
                {/* Back Dark Maroon Bubble */}
                <div className="absolute left-2 top-2 w-[85px] h-[65px] rounded-[18px] rounded-bl-xs bg-[#4A0A1C] shadow-md flex items-center justify-center border border-white/20">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#E8C574]" />
                    <span className="w-2 h-2 rounded-full bg-[#E8C574]" />
                    <span className="w-2 h-2 rounded-full bg-[#E8C574]" />
                  </div>
                </div>

                {/* Front Light Cream Bubble with SEYOL Maroon Heart */}
                <div className="absolute right-3 bottom-1 w-[100px] h-[80px] rounded-[22px] rounded-br-xs bg-[#FFFFFF] shadow-xl flex items-center justify-center border border-[#F0DCD5]">
                  <svg className="w-10 h-10 text-[#70152B]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* BLOCK 6: From Booking to Ongoing Care (Parent with SEYOL Care Portal Mock)*/}
          {/* ========================================================================= */}
          <div className="relative rounded-[26px] sm:rounded-[28px] overflow-hidden min-h-[340px] sm:min-h-[360px] flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300 group border border-[#2C0711]/20 bg-[#2C0711]">
            {/* Background Lifestyle Image */}
            <img
              src="/images/why-families-begin-jemma.jpg"
              alt="Parent with My Care Portal"
              className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Rich Wine Maroon Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2C0711]/95 via-[#2C0711]/60 to-[#2C0711]/35 pointer-events-none" />

            {/* Header Content */}
            <div className="relative z-10 p-6 sm:p-7 space-y-2">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white leading-snug drop-shadow-sm">
                From Booking to Ongoing Care
              </h3>
              <p className="font-sans text-xs sm:text-[13.5px] text-[#FAF0EB] leading-relaxed max-w-[290px] drop-shadow-xs">
                Transparent booking process, preparation guidance, session updates and support through My Care Portal
              </p>
            </div>

            {/* Floating Smartphone Mockup Overlay in Lower Corner */}
            <div className="relative z-10 p-5 pt-0 flex justify-end">
              <div className="w-[185px] bg-white rounded-2xl p-3 shadow-2xl border border-[#F0DCD5] text-[#3A1D1D] transform group-hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center justify-between pb-1.5 border-b border-[#F0E6DE]">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#70152B]">My Care Portal</span>
                  <span className="w-2 h-2 rounded-full bg-[#70152B] animate-pulse" />
                </div>
                <div className="pt-1.5 space-y-0.5">
                  <div className="text-[10.5px] font-bold text-[#3A1D1D] leading-tight">Postpartum Care Session</div>
                  <div className="text-[9px] text-[#706560]">Confirmed • Traditional SEYOL Matron</div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default SeyolDifferenceSection;
