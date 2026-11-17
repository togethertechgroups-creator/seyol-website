'use client';

import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Video, 
  Eye, 
  HelpCircle, 
  MessageSquare, 
  Check, 
  CheckCircle2, 
  BookOpen, 
  Heart, 
  Sparkles,
  Users,
  Baby,
  ShieldCheck
} from 'lucide-react';

const SEYOL_METHOD_STEPS = [
  {
    step: 'Step 01',
    title: 'Explain',
    tag: 'Foundational Knowledge',
    desc: 'Physiological foundation, infant anatomy & traditional rationale clearly explained.',
  },
  {
    step: 'Step 02',
    title: 'Demonstrate',
    tag: 'Live Technique',
    desc: 'Live educator step-by-step techniques demonstrated on anatomical dolls & real props.',
  },
  {
    step: 'Step 03',
    title: 'Guide',
    tag: 'Hands-On Practice',
    desc: 'Real-time practice with direct guidance and gentle feedback for both parents.',
  },
];

const SKILL_BENEFITS = [
  { label: 'Clinical Safety', value: '100% Practical', tag: 'Hands-On', back: 'EVIDENCE-BASED CARE' },
  { label: 'Intimate Cohorts', value: 'Small Groups', tag: 'Interactive', back: 'DEDICATED FACILITATOR' },
  { label: 'Parent Confidence', value: 'Zero Anxiety', tag: 'Reassuring', back: 'SENIOR MATRON VETTED' },
];

export const ClassMethodDifference: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(1);
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-switch timers
  useEffect(() => {
    if (isPaused) return;

    const stepTimer = setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % SEYOL_METHOD_STEPS.length);
    }, 2800);

    const skillTimer = setInterval(() => {
      setActiveSkillIndex((prev) => (prev + 1) % SKILL_BENEFITS.length);
    }, 3400);

    return () => {
      clearInterval(stepTimer);
      clearInterval(skillTimer);
    };
  }, [isPaused]);

  const currentStep = SEYOL_METHOD_STEPS[activeStepIndex];
  const currentSkill = SKILL_BENEFITS[activeSkillIndex];

  return (
    <div 
      className="w-full font-sans"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ========================================================================= */}
      {/* 6-CARD BENTO GRID (IN SEYOL MAROON SHADES WITH AUTO-SWITCHING TIMERS)     */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
        
        {/* ======================================================================= */}
        {/* CARD 1 (TOP LEFT, TALL: Spans 1 Col, 2 Rows) – SILK ROSE-MAROON        */}
        {/* ======================================================================= */}
        <div className="lg:col-span-1 lg:row-span-2 rounded-[32px] sm:rounded-[36px] bg-[#E8D5DD] p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_8px_30px_rgba(123,17,49,0.06)] border border-[#D9BDC9] min-h-[580px] sm:min-h-[640px] group text-left">
          
          {/* Title at Top Left */}
          <div className="space-y-1 relative z-10">
            <h3 className="font-serif font-bold text-2xl sm:text-[30px] text-[#3B0615] tracking-tight">
              Learn by Seeing
            </h3>
          </div>

          {/* Floating Tilted Cards (Technique Demonstrations) */}
          <div className="relative my-auto py-6 sm:py-8 flex items-center justify-center">
            
            {/* Tilted Card A (Left) */}
            <div className="w-[175px] sm:w-[190px] bg-white rounded-2xl p-3 shadow-[0_16px_36px_rgba(123,17,49,0.14)] -rotate-6 transform group-hover:-rotate-3 transition-transform duration-500 border border-[#E8CDD6] -mr-6 relative z-10">
              <div className="h-28 sm:h-32 rounded-xl overflow-hidden bg-[#FAF2F5] relative mb-2.5">
                <img
                  src="/assets4/seyol_difference_family.jpg"
                  alt="Live Practical Demonstrations"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-1.5 left-1.5 bg-[#7B1131] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                  Real Technique
                </div>
              </div>
              <div className="space-y-0.5 text-left">
                <div className="font-heading font-extrabold text-xs text-[#3B0615]">Infant Bodywork</div>
                <div className="text-[10px] text-[#6E424F] leading-tight">Step-by-step doll holds</div>
              </div>
            </div>

            {/* Tilted Card B (Right) */}
            <div className="w-[175px] sm:w-[190px] bg-white rounded-2xl p-3 shadow-[0_16px_36px_rgba(123,17,49,0.14)] rotate-6 transform group-hover:rotate-3 transition-transform duration-500 border border-[#E8CDD6] relative z-20">
              <div className="h-28 sm:h-32 rounded-xl overflow-hidden bg-[#FAF2F5] relative mb-2.5">
                <img
                  src="/images/training-baby-bathing.jpg"
                  alt="Bathing & Swaddling Demonstration"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-1.5 left-1.5 bg-[#7B1131] text-white text-[9px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                  Demonstration
                </div>
              </div>
              <div className="space-y-0.5 text-left">
                <div className="font-heading font-extrabold text-xs text-[#3B0615]">Bathing &amp; Swaddling</div>
                <div className="text-[10px] text-[#6E424F] leading-tight">Safe holds &amp; temperature</div>
              </div>
            </div>

          </div>

          {/* Floating Bottom Toolbar Pill */}
          <div className="relative z-10 space-y-4">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl p-2.5 shadow-[0_8px_24px_rgba(123,17,49,0.08)] border border-[#E8CDD6] flex items-center justify-around">
              <div className="flex flex-col items-center gap-1 group/tool cursor-pointer">
                <div className="w-7 h-7 rounded-lg bg-[#FAF0EB] flex items-center justify-center text-[#7B1131]">
                  <Video className="w-3.5 h-3.5" />
                </div>
                <span className="text-[9px] font-bold text-[#552734]">1080p HD</span>
              </div>
              <div className="flex flex-col items-center gap-1 group/tool cursor-pointer">
                <div className="w-7 h-7 rounded-lg bg-[#FAF0EB] flex items-center justify-center text-[#7B1131]">
                  <Baby className="w-3.5 h-3.5" />
                </div>
                <span className="text-[9px] font-bold text-[#552734]">Doll Practice</span>
              </div>
              <div className="flex flex-col items-center gap-1 group/tool cursor-pointer">
                <div className="w-7 h-7 rounded-lg bg-[#FAF0EB] flex items-center justify-center text-[#7B1131]">
                  <Eye className="w-3.5 h-3.5" />
                </div>
                <span className="text-[9px] font-bold text-[#552734]">Real Demos</span>
              </div>
              <div className="flex flex-col items-center gap-1 group/tool cursor-pointer">
                <div className="w-7 h-7 rounded-lg bg-[#FAF0EB] flex items-center justify-center text-[#7B1131]">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <span className="text-[9px] font-bold text-[#552734]">Hands-On</span>
              </div>
            </div>

            {/* Description */}
            <p className="font-sans text-xs sm:text-[13px] text-[#4A202D] leading-relaxed text-left">
              Real demonstrations help you understand techniques, positioning and care routines far more clearly than written instructions alone.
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
              The SEYOL Method
            </h3>
            <p className="font-sans text-xs sm:text-[13.5px] text-[#420D1B] leading-relaxed">
              Our signature 3-phase pedagogical sequence ensures parents don&apos;t just listen—they master each technique with hands-on confidence.
            </p>
          </div>

          {/* Right Mockup: AUTO-SWITCHING 3-Step SEYOL Method Card */}
          <div className="relative z-10 flex items-center justify-center w-full md:w-auto shrink-0 pr-0 sm:pr-4">
            
            {/* Peeking background step card (Smoothly updates with active step) */}
            <div className="absolute -top-3 -right-2 sm:-right-4 w-48 sm:w-56 h-36 sm:h-44 bg-gradient-to-br from-[#7B1131] to-[#550A1F] text-white rounded-2xl rotate-6 shadow-lg border border-white/30 p-3 hidden sm:flex flex-col justify-between pointer-events-none transition-all duration-500">
              <div className="flex justify-between items-center text-[10px] font-bold text-[#E8C574]">
                <span>TEACHING SEQUENCE</span>
                <span className="text-[9px] uppercase tracking-wider bg-white/15 px-1.5 py-0.5 rounded">
                  {currentStep.step}
                </span>
              </div>
              <div className="space-y-1 text-left">
                <div className="font-serif italic font-bold text-base text-white leading-tight">
                  {currentStep.title}
                </div>
                <div className="text-[10px] text-white/80 leading-snug line-clamp-2">
                  {currentStep.desc}
                </div>
              </div>
            </div>

            {/* White iOS-style Method Card in front */}
            <div className="relative w-full max-w-[260px] sm:w-[250px] bg-white rounded-2xl p-4 shadow-[0_16px_36px_rgba(74,8,22,0.25)] border border-white/90 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-heading font-extrabold text-[#7A6363] text-left">
                  Explain • Demonstrate • Guide
                </span>
                <span className="w-2 h-2 rounded-full bg-[#7B1131] animate-pulse" title="Auto-switching" />
              </div>
              
              {/* Method Steps (AUTO-SWITCHING HIGHLIGHT) */}
              <div className="space-y-1.5 text-left text-xs font-sans">
                {SEYOL_METHOD_STEPS.map((item, idx) => {
                  const isActive = activeStepIndex === idx;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveStepIndex(idx)}
                      className={`w-full p-2 rounded-xl transition-all duration-300 flex items-center justify-between text-left cursor-pointer ${
                        isActive
                          ? 'bg-[#FAF0EB] text-[#7B1131] font-bold border border-[#EAC8D2] shadow-xs scale-[1.02]'
                          : 'text-[#8E7873] hover:text-[#55403D] hover:bg-[#FAF6EE]/70'
                      }`}
                    >
                      <span className={`text-[11.5px] ${isActive ? 'font-bold text-[#7B1131]' : ''}`}>
                        {item.title}
                      </span>
                      <span className={`text-[10px] ${isActive ? 'font-heading font-bold uppercase' : 'text-[#A28F8B]'}`}>
                        {item.step}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => setActiveStepIndex((prev) => (prev + 1) % SEYOL_METHOD_STEPS.length)}
                className="w-full py-2 bg-[#7B1131] text-white text-[11px] font-heading font-bold rounded-xl hover:bg-[#5C0A21] transition-all cursor-pointer text-center shadow-xs flex items-center justify-center gap-1.5"
              >
                <span>Current Phase: {currentStep.title}</span>
              </button>
            </div>

          </div>

        </div>

        {/* ======================================================================= */}
        {/* CARD 3 (MIDDLE CENTER, 1 Col, 1 Row) – DEEP SIGNATURE SEYOL MAROON     */}
        {/* ======================================================================= */}
        <div className="rounded-[32px] sm:rounded-[36px] bg-gradient-to-br from-[#871A3B] via-[#7B1131] to-[#5C0A21] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden shadow-[0_8px_30px_rgba(123,17,49,0.18)] border border-[#9A294A] min-h-[300px] sm:min-h-[320px] group text-left text-white">
          
          {/* Top: Auto-Switching Skills & Reassurance Cards */}
          <div className="relative pt-2 pb-4 flex flex-col items-center justify-center">
            {/* Back Card */}
            <div className="w-[88%] bg-[#FAF6EE] text-[#7B1131] rounded-xl py-2 px-3.5 shadow-sm text-[10px] font-bold uppercase tracking-wider -mb-3 flex items-center justify-between border border-white transition-all duration-500">
              <span>{currentSkill.back}</span>
            </div>
            
            {/* Front Card */}
            <div className="w-full bg-[#3B0513] text-white rounded-2xl p-4 shadow-[0_12px_28px_rgba(0,0,0,0.35)] border border-white/20 relative z-10 flex items-center justify-between transition-all duration-500">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-[#E8C574] font-semibold">
                  {currentSkill.label}
                </div>
                <div className="font-heading font-extrabold text-xl sm:text-2xl text-white mt-0.5">
                  {currentSkill.value}
                </div>
              </div>
              <div className="bg-[#E8C574] text-[#3B0513] px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide">
                {currentSkill.tag}
              </div>
            </div>
          </div>

          {/* Bottom Content */}
          <div className="space-y-1 relative z-10 pt-2">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-white tracking-tight">
              Practical Skills, Not Just Theory
            </h3>
            <p className="font-sans text-xs sm:text-[13px] text-white/85 leading-relaxed">
              Classes are built around skills parents actually use—from newborn handling and feeding to massage, bathing and physiological birth preparation.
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
              Ask Questions as You Learn
            </h3>
            <p className="font-sans text-xs sm:text-[13px] text-[#552734] leading-relaxed">
              Interactive sessions with real-time reassurance tailored to your family&apos;s unique circumstances.
            </p>
          </div>

          {/* Bottom: Floating Q&A Reassurance Widget */}
          <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-[0_12px_28px_rgba(123,17,49,0.08)] border border-[#E8CDD6] space-y-2 mt-4">
            <div className="flex items-center gap-2.5 text-left">
              <div className="w-6 h-6 rounded-full bg-[#FAF0EB] text-[#7B1131] flex items-center justify-center font-bold text-[10px] shrink-0 border border-[#EAC8D2]">
                <Users className="w-3 h-3 text-[#7B1131]" />
              </div>
              <div className="text-[11px] leading-tight flex-1">
                <div className="font-bold text-[#3A0817]">Intimate Cohort Sizes</div>
                <div className="text-[9.5px] text-[#6E424F]">Plenty of time for personal questions</div>
              </div>
              <span className="text-[9px] font-bold text-[#7B1131] bg-[#FAF0EB] px-1.5 py-0.5 rounded border border-[#EAC8D2]/60">Small Group</span>
            </div>

            <div className="h-px bg-neutral-100" />

            <div className="flex items-center gap-2.5 text-left">
              <div className="w-6 h-6 rounded-full bg-[#7B1131] text-white flex items-center justify-center font-bold text-[10px] shrink-0">
                <MessageSquare className="w-3 h-3 text-white" />
              </div>
              <div className="text-[11px] leading-tight flex-1">
                <div className="font-bold text-[#3A0817]">Live Matron Guidance</div>
                <div className="text-[9.5px] text-[#6E424F]">Personalized latch &amp; comfort advice</div>
              </div>
              <span className="text-[9px] font-bold text-[#7B1131] bg-[#FAF0EB] px-1.5 py-0.5 rounded border border-[#EAC8D2]/60">Real-Time</span>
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
              Traditional Knowledge, Made Practical
            </h3>
            <p className="font-sans text-xs sm:text-[13.5px] text-white/90 leading-relaxed">
              Traditional South Indian mother and baby care practices taught clearly and adapted so modern families feel confident using them in everyday life.
            </p>
          </div>

          {/* Right: Fan / Grid of Practical Class Skills */}
          <div className="relative z-10 grid grid-cols-3 gap-2 sm:gap-2.5 w-full md:w-auto shrink-0 max-w-xs sm:max-w-sm">
            
            {/* Skill Badge 1 */}
            <div className="bg-[#4F071C] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform -rotate-3 hover:rotate-0 transition-transform border border-white/15">
              <div className="text-[8px] uppercase tracking-wider text-[#E8C574]">Heirloom</div>
              <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Baby Abhyanga</div>
            </div>

            {/* Skill Badge 2 */}
            <div className="bg-[#7B1131] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform rotate-2 hover:rotate-0 transition-transform border border-white/20">
              <div className="text-[8px] uppercase tracking-wider text-pink-200">Sacred 40d</div>
              <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Belly Binding</div>
            </div>

            {/* Skill Badge 3 */}
            <div className="bg-[#3B0513] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform -rotate-2 hover:rotate-0 transition-transform border border-white/15">
              <div className="text-[8px] uppercase tracking-wider text-amber-200">Confinement</div>
              <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Vethu Kuli Bath</div>
            </div>

            {/* Skill Badge 4 */}
            <div className="bg-[#610E24] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform rotate-3 hover:rotate-0 transition-transform border border-white/15">
              <div className="text-[8px] uppercase tracking-wider text-amber-200">Physiological</div>
              <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Birth Positions</div>
            </div>

            {/* Skill Badge 5 */}
            <div className="bg-[#A43B5A] text-white p-2.5 sm:p-3 rounded-xl shadow-md text-left transform -rotate-1 hover:rotate-0 transition-transform border border-white/20">
              <div className="text-[8px] uppercase tracking-wider text-pink-100">Comfort</div>
              <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Colic Relief</div>
            </div>

            {/* Skill Badge 6 */}
            <div className="bg-white text-[#7B1131] p-2.5 sm:p-3 rounded-xl shadow-md text-left transform rotate-2 hover:rotate-0 transition-transform border border-[#7B1131]/20">
              <div className="text-[8px] uppercase tracking-wider text-[#7B1131]/70">Lactation</div>
              <div className="font-heading font-extrabold text-[11px] leading-tight mt-1">Latch &amp; Hold</div>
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
              Learning That Continues
            </h3>
            <p className="font-sans text-xs sm:text-[13px] text-white/85 leading-relaxed">
              Supporting resources, class replays and your Care Portal help you revisit every lesson anytime you need reassurance.
            </p>
          </div>

          {/* Bottom: Floating Portal Notification Banner */}
          <div className="relative z-10 mt-4 pt-1 flex flex-col items-center">
            
            <div className="w-full bg-[#1F020A] text-white rounded-2xl p-3 shadow-[0_16px_36px_rgba(0,0,0,0.35)] border border-white/20">
              {/* Floating Notification Banner */}
              <div className="bg-white text-[#2C1810] rounded-xl p-2.5 shadow-md flex items-start gap-2 border border-white text-left">
                <div className="w-6 h-6 rounded-lg bg-[#7B1131] text-white flex items-center justify-center font-serif font-bold text-xs shrink-0 mt-0.5">
                  S
                </div>
                <div className="text-[10.5px] leading-snug flex-1">
                  <div className="font-bold flex items-center justify-between text-[#3B0615]">
                    <span>My Care Portal</span>
                    <span className="text-[9px] text-[#A28F8B] font-normal">active</span>
                  </div>
                  <div className="text-[#55403D] text-[10px] mt-0.5">
                    Class replays, step-by-step guides &amp; checklists unlocked for lifetime review.
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ClassMethodDifference;
