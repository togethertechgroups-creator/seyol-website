'use client';

import React, { useState, useEffect } from 'react';
import { 
  Droplet, 
  Leaf, 
  ShieldCheck, 
  Check, 
  CheckCircle2, 
  Clock, 
  Heart,
  Baby,
  Calendar,
  Layers,
  Bell
} from 'lucide-react';

const ROUTINE_STEPS = [
  {
    name: 'Morning Bath',
    time: '8:30 AM',
    tag: 'Gentle Cleansing',
    ritualTitle: 'Morning Nalangu Maavu Bath',
    ritualDesc: 'Micro-milled cleansing herbs & soothing warm water soak',
  },
  {
    name: 'Evening Massage',
    time: '6:00 PM',
    tag: 'Pre-Bath Abhyanga',
    ritualTitle: 'Daily Evening Baby Massage',
    ritualDesc: 'Cold-pressed sweet almond & virgin coconut oil for deep sleep',
  },
  {
    name: 'Bedtime Comfort',
    time: '8:30 PM',
    tag: 'Tummy Soothing',
    ritualTitle: 'Bedtime Colic & Gas Relief',
    ritualDesc: 'Pure topical Hing & Ajwain roll-on to calm evening fussiness',
  },
];

const SAFETY_CERTIFICATIONS = [
  { standard: 'Clinical Standard', value: '100% Safe', tag: 'Approved', back: 'AYUSH GMP CERTIFIED' },
  { standard: 'Pediatrician Tested', value: '0m+ Newborn', tag: 'Certified', back: 'ZERO MINERAL OIL' },
  { standard: 'Edible Botanical', value: '100% Pure', tag: 'Verified', back: 'ZERO ADDED FRAGRANCE' },
];

export function WhatGoesIntoSeyProducts() {
  const [activeRoutineIndex, setActiveRoutineIndex] = useState(1);
  const [activeSafetyIndex, setActiveSafetyIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-switch timers
  useEffect(() => {
    if (isPaused) return;

    const routineTimer = setInterval(() => {
      setActiveRoutineIndex((prev) => (prev + 1) % ROUTINE_STEPS.length);
    }, 2800);

    const safetyTimer = setInterval(() => {
      setActiveSafetyIndex((prev) => (prev + 1) % SAFETY_CERTIFICATIONS.length);
    }, 3400);

    return () => {
      clearInterval(routineTimer);
      clearInterval(safetyTimer);
    };
  }, [isPaused]);

  const currentRoutine = ROUTINE_STEPS[activeRoutineIndex];
  const currentSafety = SAFETY_CERTIFICATIONS[activeSafetyIndex];

  return (
    <section 
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] relative overflow-hidden font-sans border-b border-[#EAE1D5]/60" 
      id="what-goes-into-sey"
    >
      <div className="site-container mx-auto space-y-12 sm:space-y-16 relative z-10 max-w-[1360px]">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.14]">
            What Goes Into{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              SEY Products
            </span>
          </h2>
          <p className="font-sans text-sm sm:text-base md:text-lg text-[#55403D] max-w-xl mx-auto leading-relaxed">
            Thoughtful details matter. Understand what&apos;s inside, how to use it and how to care for every product.
          </p>
        </div>

        {/* ========================================================================= */}
        {/* BENTO GRID (ALL CARDS HARMONIZED IN SEYOL MAROON SHADES WITH AUTO-SWITCH) */}
        {/* ========================================================================= */}
        <div 
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          
          {/* ======================================================================= */}
          {/* CARD 1 (TOP LEFT, TALL: Spans 1 Col, 2 Rows) – SILK ROSE-MAROON        */}
          {/* ======================================================================= */}
          <div className="lg:col-span-1 lg:row-span-2 rounded-[32px] sm:rounded-[36px] bg-[#E8D5DD] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_8px_30px_rgba(123,17,49,0.06)] border border-[#D9BDC9] min-h-[580px] sm:min-h-[640px] group">
            
            {/* Title at Top Left */}
            <div className="space-y-1 relative z-10 text-left">
              <h3 className="font-serif font-bold text-2xl sm:text-[30px] text-[#3B0615] tracking-tight">
                Ingredients You Can See
              </h3>
            </div>

            {/* Floating Tilted Cards */}
            <div className="relative my-auto py-6 sm:py-8 flex items-center justify-center">
              
              {/* Tilted Card A (Left) */}
              <div className="w-[175px] sm:w-[190px] bg-white rounded-2xl p-3 shadow-[0_16px_36px_rgba(123,17,49,0.14)] -rotate-6 transform group-hover:-rotate-3 transition-transform duration-500 border border-[#E8CDD6] -mr-6 relative z-10">
                <div className="h-28 sm:h-32 rounded-xl overflow-hidden bg-[#FAF2F5] relative mb-2.5">
                  <img
                    src="/images/soothing-baby-massage-oil.png"
                    alt="Soothing Baby Massage Oil"
                    className="w-full h-full object-contain p-2"
                  />
                  <div className="absolute top-1.5 left-1.5 bg-[#7B1131] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                    100% Pure
                  </div>
                </div>
                <div className="space-y-0.5 text-left">
                  <div className="font-heading font-extrabold text-xs text-[#3B0615]">Sweet Almond Oil</div>
                  <div className="text-[10px] text-[#6E424F] leading-tight">Cold-pressed Chekku process</div>
                </div>
              </div>

              {/* Tilted Card B (Right) */}
              <div className="w-[175px] sm:w-[190px] bg-[#FAF3F6] rounded-2xl p-3 shadow-[0_16px_36px_rgba(123,17,49,0.12)] rotate-6 transform group-hover:rotate-3 transition-transform duration-500 border border-[#E8CDD6] relative z-20">
                <div className="h-28 sm:h-32 rounded-xl overflow-hidden bg-gradient-to-br from-[#F5D8E2] to-[#E9BFCE] p-3 flex flex-col justify-between mb-2.5">
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-[#7B1131] bg-white/90 px-2 py-0.5 rounded-md shadow-2xs">
                      Botanical
                    </span>
                  </div>
                  <div className="text-left">
                    <div className="font-serif italic font-bold text-sm text-[#3B0615]">Nalangu Maavu</div>
                    <div className="text-[10px] text-[#552734]">Wild turmeric &amp; green gram</div>
                  </div>
                </div>
                <div className="space-y-0.5 text-left">
                  <div className="font-heading font-extrabold text-xs text-[#3B0615]">Micro-Milled Herbs</div>
                  <div className="text-[10px] text-[#6E424F] leading-tight">Zero chemicals or talc</div>
                </div>
              </div>

            </div>

            {/* Floating Bottom Toolbar Pill */}
            <div className="relative z-10 space-y-4">
              <div className="bg-white/95 backdrop-blur-md rounded-2xl p-2.5 shadow-[0_8px_24px_rgba(123,17,49,0.08)] border border-[#E8CDD6] flex items-center justify-around">
                <div className="flex flex-col items-center gap-1 group/tool cursor-pointer">
                  <div className="w-7 h-7 rounded-lg bg-[#FAF0EB] flex items-center justify-center text-[#7B1131]">
                    <Droplet className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9px] font-bold text-[#552734]">Cold-Pressed</span>
                </div>
                <div className="flex flex-col items-center gap-1 group/tool cursor-pointer">
                  <div className="w-7 h-7 rounded-lg bg-[#FAF0EB] flex items-center justify-center text-[#7B1131]">
                    <Leaf className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9px] font-bold text-[#552734]">Botanical</span>
                </div>
                <div className="flex flex-col items-center gap-1 group/tool cursor-pointer">
                  <div className="w-7 h-7 rounded-lg bg-[#FAF0EB] flex items-center justify-center text-[#7B1131]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9px] font-bold text-[#552734]">No Additives</span>
                </div>
                <div className="flex flex-col items-center gap-1 group/tool cursor-pointer">
                  <div className="w-7 h-7 rounded-lg bg-[#FAF0EB] flex items-center justify-center text-[#7B1131]">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-[9px] font-bold text-[#552734]">Edible Grade</span>
                </div>
              </div>

              {/* Description */}
              <p className="font-sans text-xs sm:text-[13px] text-[#4A202D] leading-relaxed text-left">
                Every product clearly lists the ingredients used, with zero artificial fragrances, parabens, or mineral oils, so families understand exactly what touches their baby&apos;s skin.
              </p>
            </div>

          </div>

          {/* ======================================================================= */}
          {/* CARD 2 (TOP RIGHT, WIDE: Spans 2 Cols, 1 Row) – DUSTY ROSEWOOD MAROON   */}
          {/* ======================================================================= */}
          <div className="lg:col-span-2 rounded-[32px] sm:rounded-[36px] bg-[#CE7E95] p-6 sm:p-8 sm:pr-6 flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-[0_8px_30px_rgba(123,17,49,0.08)] border border-[#BD6A81] gap-6 group">
            
            {/* Left Content */}
            <div className="space-y-2.5 max-w-sm text-left relative z-10">
              <h3 className="font-serif font-bold text-2xl sm:text-[30px] text-[#2C040E] tracking-tight">
                Everyday Routines
              </h3>
              <p className="font-sans text-xs sm:text-[13.5px] text-[#420D1B] leading-relaxed">
                Slot each product seamlessly into your daily rhythm—from morning bath time to afternoon colic relief and soothing bedtime baby massage.
              </p>
            </div>

            {/* Right Mockup: AUTO-SWITCHING Routine Schedule Card */}
            <div className="relative z-10 flex items-center justify-center w-full md:w-auto shrink-0 pr-0 sm:pr-4">
              
              {/* Peeking background ritual card (Smoothly updates with active routine) */}
              <div className="absolute -top-3 -right-2 sm:-right-4 w-48 sm:w-56 h-36 sm:h-44 bg-gradient-to-br from-[#7B1131] to-[#550A1F] text-white rounded-2xl rotate-6 shadow-lg border border-white/30 p-3 hidden sm:flex flex-col justify-between pointer-events-none transition-all duration-500">
                <div className="flex justify-between items-center text-[10px] font-bold text-[#E8C574]">
                  <span>DAILY SEY RITUAL</span>
                  <span className="text-[9px] uppercase tracking-wider bg-white/15 px-1.5 py-0.5 rounded">
                    {currentRoutine.tag}
                  </span>
                </div>
                <div className="space-y-1 text-left">
                  <div className="font-serif italic font-bold text-base text-white leading-tight">
                    {currentRoutine.ritualTitle}
                  </div>
                  <div className="text-[10px] text-white/80 leading-snug line-clamp-2">
                    {currentRoutine.ritualDesc}
                  </div>
                </div>
              </div>

              {/* White iOS-style Routine Card in front */}
              <div className="relative w-full max-w-[260px] sm:w-[250px] bg-white rounded-2xl p-4 shadow-[0_16px_36px_rgba(74,8,22,0.25)] border border-white/90 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-heading font-extrabold text-[#7A6363] text-left">
                    When to use in your daily routine?
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#7B1131] animate-pulse" title="Auto-switching" />
                </div>
                
                {/* Routine Wheel / Items (AUTO-SWITCHING HIGHLIGHT) */}
                <div className="space-y-1.5 text-left text-xs font-sans">
                  {ROUTINE_STEPS.map((step, idx) => {
                    const isActive = activeRoutineIndex === idx;
                    return (
                      <button
                        key={step.name}
                        type="button"
                        onClick={() => setActiveRoutineIndex(idx)}
                        className={`w-full p-2 rounded-xl transition-all duration-300 flex items-center justify-between text-left cursor-pointer ${
                          isActive
                            ? 'bg-[#FAF0EB] text-[#7B1131] font-bold border border-[#EAC8D2] shadow-xs scale-[1.02]'
                            : 'text-[#8E7873] hover:text-[#55403D] hover:bg-[#FAF6EE]/70'
                        }`}
                      >
                        <span className={`text-[11.5px] ${isActive ? 'font-bold text-[#7B1131]' : ''}`}>
                          {step.name}
                        </span>
                        <span className={`text-[11px] ${isActive ? 'font-heading font-bold' : 'text-[#A28F8B]'}`}>
                          {step.time}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Apply Routine Pill Button */}
                <button
                  type="button"
                  onClick={() => setActiveRoutineIndex((prev) => (prev + 1) % ROUTINE_STEPS.length)}
                  className="w-full py-2 bg-[#7B1131] text-white text-[11px] font-heading font-bold rounded-xl hover:bg-[#5C0A21] transition-all cursor-pointer text-center shadow-xs flex items-center justify-center gap-1.5"
                >
                  <span>Apply Routine</span>
                  <span className="text-[9.5px] opacity-75">({currentRoutine.name})</span>
                </button>
              </div>

            </div>

          </div>

          {/* ======================================================================= */}
          {/* CARD 3 (MIDDLE CENTER, 1 Col, 1 Row) – DEEP SIGNATURE SEYOL MAROON     */}
          {/* ======================================================================= */}
          <div className="rounded-[32px] sm:rounded-[36px] bg-gradient-to-br from-[#871A3B] via-[#7B1131] to-[#5C0A21] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden shadow-[0_8px_30px_rgba(123,17,49,0.18)] border border-[#9A294A] min-h-[300px] sm:min-h-[320px] group text-left text-white">
            
            {/* Top: Auto-Switching Sleek Certification Cards */}
            <div className="relative pt-2 pb-4 flex flex-col items-center justify-center">
              {/* Back Card */}
              <div className="w-[88%] bg-[#FAF6EE] text-[#7B1131] rounded-xl py-2 px-3.5 shadow-sm text-[10px] font-bold uppercase tracking-wider -mb-3 flex items-center justify-between border border-white transition-all duration-500">
                <span>{currentSafety.back}</span>
              </div>
              
              {/* Front Card (Auto-switching Clinical Standard) */}
              <div className="w-full bg-[#3B0513] text-white rounded-2xl p-4 shadow-[0_12px_28px_rgba(0,0,0,0.35)] border border-white/20 relative z-10 flex items-center justify-between transition-all duration-500">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-[#E8C574] font-semibold">
                    {currentSafety.standard}
                  </div>
                  <div className="font-heading font-extrabold text-xl sm:text-2xl text-white mt-0.5">
                    {currentSafety.value}
                  </div>
                </div>
                <div className="bg-[#E8C574] text-[#3B0513] px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">
                  {currentSafety.tag}
                </div>
              </div>
            </div>

            {/* Bottom Content */}
            <div className="space-y-1 relative z-10 pt-2">
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-white tracking-tight">
                Safety &amp; Suitability
              </h3>
              <p className="font-sans text-xs sm:text-[13px] text-white/85 leading-relaxed">
                Clear precautions and suitability guidance help families understand when, where and how each product is safely applied.
              </p>
            </div>

          </div>

          {/* ======================================================================= */}
          {/* CARD 4 (MIDDLE RIGHT, 1 Col, 1 Row) – LIGHT PEARL BLUSH MAROON         */}
          {/* ======================================================================= */}
          <div className="rounded-[32px] sm:rounded-[36px] bg-[#F5E4EA] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden shadow-[0_8px_30px_rgba(123,17,49,0.06)] border border-[#E8CDD6] min-h-[300px] sm:min-h-[320px] group text-left">
            
            {/* Top Content */}
            <div className="space-y-1 relative z-10">
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#3A0817] tracking-tight">
                Patch Test &amp; First Use
              </h3>
              <p className="font-sans text-xs sm:text-[13px] text-[#552734] leading-relaxed">
                Clear 24-hour guidance for peace of mind before full application.
              </p>
            </div>

            {/* Bottom: Floating Chat / Step List Widget */}
            <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-[0_12px_28px_rgba(123,17,49,0.08)] border border-[#E8CDD6] space-y-2 mt-4">
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-6 h-6 rounded-full bg-[#FAF0EB] text-[#7B1131] flex items-center justify-center font-bold text-[10px] shrink-0 border border-[#EAC8D2]">
                  1
                </div>
                <div className="text-[11px] leading-tight flex-1">
                  <div className="font-bold text-[#3A0817]">Apply behind baby&apos;s ear</div>
                  <div className="text-[9.5px] text-[#6E424F]">Dime-sized drop on inner elbow</div>
                </div>
                <span className="text-[9px] font-bold text-[#7B1131] bg-[#FAF0EB] px-1.5 py-0.5 rounded border border-[#EAC8D2]/60">24h</span>
              </div>

              <div className="h-px bg-neutral-100" />

              <div className="flex items-center gap-2.5 text-left">
                <div className="w-6 h-6 rounded-full bg-[#7B1131] text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                  ✓
                </div>
                <div className="text-[11px] leading-tight flex-1">
                  <div className="font-bold text-[#3A0817]">Proceed with daily care</div>
                  <div className="text-[9.5px] text-[#6E424F]">Gentle and nourishing abhyanga</div>
                </div>
                <span className="text-[9px] font-bold text-[#7B1131] bg-[#FAF0EB] px-1.5 py-0.5 rounded border border-[#EAC8D2]/60">Safe</span>
              </div>
            </div>

          </div>

          {/* ======================================================================= */}
          {/* CARD 5 (BOTTOM LEFT, WIDE: Spans 2 Cols, 1 Row) – RICH SPICED WINE      */}
          {/* ======================================================================= */}
          <div className="lg:col-span-2 rounded-[32px] sm:rounded-[36px] bg-gradient-to-r from-[#8E2644] to-[#9C3251] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between relative overflow-hidden shadow-[0_8px_30px_rgba(123,17,49,0.12)] border border-[#A83D5C] gap-6 group text-white">
            
            {/* Left Content */}
            <div className="space-y-2 max-w-sm text-left relative z-10">
              <h3 className="font-serif font-bold text-2xl sm:text-[30px] text-white tracking-tight">
                Made for a Clear Purpose
              </h3>
              <p className="font-sans text-xs sm:text-[13.5px] text-white/90 leading-relaxed">
                Baby Care, Mother Care, Traditional Care. Each formulation is developed for a clear role—from infant massage to maternal postpartum recovery.
              </p>
            </div>

            {/* Right: Fan / Grid of Branded Maroon Product Cards */}
            <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-2.5 w-full md:w-auto shrink-0 max-w-xs sm:max-w-sm">
              
              {/* Product Badge 1 */}
              <div className="bg-[#4F071C] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform -rotate-3 hover:rotate-0 transition-transform border border-white/15">
                <div className="text-[8px] uppercase tracking-wider text-[#E8C574]">Newborn</div>
                <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Baby Oil</div>
              </div>

              {/* Product Badge 2 */}
              <div className="bg-[#7B1131] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform rotate-2 hover:rotate-0 transition-transform border border-white/20">
                <div className="text-[8px] uppercase tracking-wider text-pink-200">Sacred 40d</div>
                <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Mother Oil</div>
              </div>

              {/* Product Badge 3 */}
              <div className="bg-[#3B0513] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform -rotate-2 hover:rotate-0 transition-transform border border-white/15">
                <div className="text-[8px] uppercase tracking-wider text-amber-200">Soap-Free</div>
                <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Bath Ubtan</div>
              </div>

              {/* Product Badge 4 */}
              <div className="bg-[#610E24] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform rotate-3 hover:rotate-0 transition-transform border border-white/15">
                <div className="text-[8px] uppercase tracking-wider text-amber-200">Pure Hing</div>
                <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Colic Roll-On</div>
              </div>

              {/* Product Badge 5 */}
              <div className="bg-[#A43B5A] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform -rotate-1 hover:rotate-0 transition-transform border border-white/20">
                <div className="text-[8px] uppercase tracking-wider text-pink-100">Vethu Kuli</div>
                <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Bath Sachet</div>
              </div>

              {/* Product Badge 6 */}
              <div className="bg-white text-[#7B1131] p-2.5 sm:p-3 rounded-xl shadow-md text-left transform rotate-2 hover:rotate-0 transition-transform border border-[#7B1131]/20">
                <div className="text-[8px] uppercase tracking-wider text-[#7B1131]/70">Suite</div>
                <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Full Bundle</div>
              </div>

            </div>

          </div>

          {/* ======================================================================= */}
          {/* CARD 6 (BOTTOM RIGHT, 1 Col, 1 Row) – DEEP MIDNIGHT CHERRY MAROON      */}
          {/* ======================================================================= */}
          <div className="rounded-[32px] sm:rounded-[36px] bg-gradient-to-br from-[#4E0B1D] via-[#430818] to-[#2E030F] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.18)] border border-[#661229] min-h-[300px] sm:min-h-[320px] group text-left text-white">
            
            {/* Top Content */}
            <div className="space-y-1 relative z-10">
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-white tracking-tight">
                Storage &amp; Care Notes
              </h3>
              <p className="font-sans text-xs sm:text-[13px] text-white/85 leading-relaxed">
                Simple notes on storage and handling to keep each botanical blend at peak purity.
              </p>
            </div>

            {/* Bottom: Floating Notification Banner */}
            <div className="relative z-10 mt-4 pt-1 flex flex-col items-center">
              
              <div className="w-full bg-[#1F020A] text-white rounded-2xl p-3 shadow-[0_16px_36px_rgba(0,0,0,0.35)] border border-white/20">
                {/* Floating Notification Banner */}
                <div className="bg-white text-[#2C1810] rounded-xl p-2.5 shadow-md flex items-start gap-2 border border-white text-left">
                  <div className="w-6 h-6 rounded-lg bg-[#7B1131] text-white flex items-center justify-center font-serif font-bold text-xs shrink-0 mt-0.5">
                    S
                  </div>
                  <div className="text-[10.5px] leading-snug flex-1">
                    <div className="font-bold flex items-center justify-between text-[#3B0615]">
                      <span>Care &amp; Storage Tip</span>
                      <span className="text-[9px] text-[#A28F8B] font-normal">now</span>
                    </div>
                    <div className="text-[#55403D] text-[10px] mt-0.5">
                      Store in a cool, dry place. Close bottle cap tightly after baby&apos;s massage.
                    </div>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default WhatGoesIntoSeyProducts;
