'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Heart, 
  Sparkles, 
  Award, 
  ShieldCheck, 
  TrendingUp, 
  Star,
  Users,
  Compass,
  CheckCircle2
} from 'lucide-react';
import RotatingPracticePills from './RotatingPracticePills';

export default function SeyolCareersDifferent() {
  return (
    <section id="seyol-careers-different" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] relative overflow-hidden font-sans border-t border-[#EAE1D5]/60">
      <div className="site-container mx-auto space-y-12 sm:space-y-16 relative z-10 max-w-[1360px]">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.14]">
            What Makes SEYOL Careers &amp; Training{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Different
            </span>
          </h2>
          <p className="font-sans text-sm sm:text-base md:text-lg text-[#55403D] max-w-2xl mx-auto leading-relaxed">
            A caregiving journey shaped around real-world practical mastery, professional values and lifelong growth.
          </p>
        </div>

        {/* 6-Card Bento Grid Matching Homepage Format (Staggered Short/Tall Rhythm) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7 items-start">

          {/* ========================================================================= */}
          {/* COLUMN 1: Short Card (Top) + Tall Card (Bottom)                            */}
          {/* ========================================================================= */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7">

            {/* Block 1: Training Based on Real Care (Col 1 Top - SHORT Photo Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[280px] sm:h-[300px] lg:h-[285px] flex flex-col justify-between p-6 sm:p-7 border border-[#EAE1D5]/70 bg-cream-card">
              <Image
                src="/assets4/careers_training_hero.jpg"
                alt="Training Based on Real Care"
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#1A0308]/90 via-[#1A0308]/60 to-[#1A0308]/25 pointer-events-none" />

              <div className="relative z-10 space-y-2 max-w-sm">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8C574]">
                  Block 01
                </span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug drop-shadow-sm">
                  Training Based on Real Care
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/90 leading-relaxed drop-shadow-sm">
                  SEYOL training is shaped around the practical responsibilities involved in supporting mothers, newborns and families during the confinement period.
                </p>
              </div>
            </div>

            {/* Block 4: Priority Consideration (Col 1 Bottom - TALL Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[420px] sm:h-[450px] lg:h-[435px] flex flex-col justify-between p-6 sm:p-7 border border-[#3D0A18] bg-gradient-to-b from-[#24050E] via-[#1A030A] to-[#100206] text-white">
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8C574]">
                  Block 04
                </span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug">
                  Priority Consideration
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/80 leading-relaxed max-w-xs">
                  SEYOL-trained applicants will receive priority consideration when suitable profiles are shortlisted for client assignments.
                </p>
              </div>

              {/* Concentric Radar Rings & Sweeping Beam in Maroon/Gold */}
              <div className="relative w-full h-56 sm:h-64 overflow-hidden mt-auto">
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full border border-[#C8A45D]/15" />
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full border border-[#E8C574]/20" />
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full border border-[#C8A45D]/25" />
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 h-32 rounded-full border border-[#E8C574]/40" />
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full border border-[#E8C574]/60 bg-[#7B1131]/40" />
                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#E8C574] shadow-[0_0_12px_#E8C574]" />

                <div
                  className="absolute -bottom-10 left-1/2 origin-bottom -translate-x-1/2 w-64 h-64 pointer-events-none transition-transform duration-1000 ease-out group-hover:rotate-45"
                  style={{
                    background: 'conic-gradient(from 180deg at 50% 100%, rgba(232,197,116,0.35) 0deg, rgba(123,17,49,0.2) 28deg, transparent 60deg)',
                    borderRadius: '50% 50% 0 0'
                  }}
                />

                <div className="absolute -bottom-10 left-1/2 origin-bottom w-[1.5px] h-44 bg-gradient-to-t from-[#7B1131] via-[#E8C574]/70 to-transparent rotate-[32deg] group-hover:rotate-[65deg] transition-transform duration-1000 ease-out">
                  <div className="absolute top-6 -left-1 w-2.5 h-2.5 rounded-full bg-[#E8C574] shadow-[0_0_10px_#E8C574]" />
                </div>
              </div>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* COLUMN 2: Tall Card (Top) + Short Card (Bottom)                            */}
          {/* ========================================================================= */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7">

            {/* Block 2: Learn Through Practice (Col 2 Top - TALL Rotating Practice Pills) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[420px] sm:h-[450px] lg:h-[435px] flex flex-col justify-between p-6 sm:p-7 border border-[#7B1131]/30 bg-gradient-to-br from-[#8C1B3C] via-[#7B1131] to-[#550A1F] text-white">
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[#C8A45D]/15 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#E8C574]">
                  Block 02
                </span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug">
                  Learn Through Practice
                </h3>
                <p className="font-sans text-xs sm:text-sm text-white/85 leading-relaxed max-w-xs">
                  Explain, Demonstrate, Practise — structured hands-on coaching where theory directly translates into calm, capable care.
                </p>
              </div>

              {/* Rotating 3D Stacked Floating Pills (Explain, Demonstrate, Practise) */}
              <div className="my-auto py-4 w-full flex items-center justify-center">
                <RotatingPracticePills />
              </div>
            </div>

            {/* Block 5: Professional Standards from the Start (Col 2 Bottom - SHORT Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[280px] sm:h-[300px] lg:h-[285px] flex flex-col justify-between p-6 sm:p-7 border border-[#EAD5CD] bg-gradient-to-br from-[#FAF2EC] via-[#F6E9DF] to-[#EEDFD2] text-[#3A1D1D]">
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#7B1131]">
                  Block 05
                </span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#3A1D1D] tracking-tight leading-snug">
                  Professional Standards from the Start
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#55403D] leading-relaxed max-w-xs">
                  Training includes clear expectations around communication, responsibility, family privacy, professional conduct and care boundaries.
                </p>
              </div>

              {/* Standard Badges */}
              <div className="relative z-10 mt-auto pt-2 flex flex-wrap gap-2 pr-1 pb-1">
                <div className="bg-[#7B1131] text-white px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 shadow-sm">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#E8C574]" />
                  <span>Privacy &amp; Boundaries</span>
                </div>
                <div className="bg-white border border-[#EAE1D5] text-[#3A1D1D] px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 shadow-xs">
                  <Award className="w-3.5 h-3.5 text-[#7B1131]" />
                  <span>Professional Conduct</span>
                </div>
              </div>
            </div>

          </div>

          {/* ========================================================================= */}
          {/* COLUMN 3: Short Card (Top) + Tall Card (Bottom)                            */}
          {/* ========================================================================= */}
          <div className="flex flex-col gap-5 sm:gap-6 lg:gap-7 md:col-span-2 lg:col-span-1">

            {/* Block 3: A Path Beyond Training (Col 3 Top - SHORT Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[280px] sm:h-[300px] lg:h-[285px] flex flex-col justify-between p-6 sm:p-7 border border-[#DDD0BF] bg-gradient-to-br from-[#F5EFE6] via-[#EEE5D8] to-[#E5D9C8] text-[#3A1D1D]">
              <div className="relative z-10 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#7B1131]">
                  Block 03
                </span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#3A1D1D] tracking-tight leading-snug">
                  A Path Beyond Training
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#55403D] leading-relaxed max-w-xs">
                  Suitable graduates can apply to join SEYOL and progress through our recruitment and assessment process for future confinement nanny opportunities.
                </p>
              </div>

              {/* Visual Decorative Accent */}
              <div className="relative z-10 mt-auto pt-2 flex items-center space-x-2 text-xs font-bold text-[#7B1131]">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-xs">
                  <Compass className="w-4 h-4 text-[#7B1131]" />
                </div>
                <span>Recruitment &amp; Assessment Track</span>
              </div>
            </div>

            {/* Block 6: Continue Growing with SEYOL (Col 3 Bottom - TALL Card) */}
            <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-warm-md hover:shadow-warm-xl transition-all duration-300 h-[420px] sm:h-[450px] lg:h-[435px] flex flex-col justify-between p-6 sm:p-7 border border-[#C8A45D]/40 bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EE] to-[#F2E8DC] text-[#3A1D1D]">
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#7B1131]">
                  Block 06
                </span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-[#3A1D1D] tracking-tight leading-snug">
                  Continue Growing with SEYOL
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#55403D] leading-relaxed max-w-xs">
                  Suitable care providers can continue building practical experience through assignments, feedback and future opportunities within the SEYOL care team.
                </p>
              </div>

              {/* Floating Value Cards */}
              <div className="space-y-3 pt-6 relative z-10 mt-auto">
                <div className="p-3.5 rounded-2xl bg-white border border-[#EAE1D5] shadow-xs flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF0EB] text-[#7B1131] flex items-center justify-center shrink-0">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-heading font-bold text-xs text-[#3A1D1D]">Continuous Experience</div>
                    <div className="text-[11px] text-[#6E5652]">Multi-household placements</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white border border-[#EAE1D5] shadow-xs flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FAF0EB] text-[#7B1131] flex items-center justify-center shrink-0">
                    <Star className="w-4 h-4" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-heading font-bold text-xs text-[#3A1D1D]">Matron Mentorship</div>
                    <div className="text-[11px] text-[#6E5652]">Guidance on every assignment</div>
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

