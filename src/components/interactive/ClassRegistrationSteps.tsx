'use client';

import React from 'react';
import { 
  BookOpen, 
  CreditCard, 
  LayoutDashboard, 
  ArrowRight 
} from 'lucide-react';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';

export const ClassRegistrationSteps: React.FC = () => {
  const { openEnquiry } = useQuickEnquiry();

  // 3-Step Journey in the exact requested order
  const STEPS = [
    {
      stepNum: '01',
      title: 'Choose your class or package',
      desc: 'Browse our class catalog or curated packages and select the cohort or schedule that fits your family’s journey.',
      icon: BookOpen,
    },
    {
      stepNum: '02',
      title: 'Register and complete payment if required',
      desc: 'Enter your learner details, reserve your couple pass, and complete secure payment with instant booking confirmation.',
      icon: CreditCard,
    },
    {
      stepNum: '03',
      title: 'Access everything in your Care Portal',
      desc: 'Instantly unlock your live session links, calendar invites, prep workbooks, and lifetime replay recordings.',
      icon: LayoutDashboard,
    },
  ];

  // ‘Get started’ button leads to registration form
  const handleGetStarted = (e: React.MouseEvent) => {
    e.preventDefault();
    const formEl = document.getElementById('registration-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = formEl.querySelector('input, select, textarea') as HTMLElement;
        if (input) input.focus();
      }, 500);
    } else {
      openEnquiry({ classTitle: 'Class Registration' });
    }
  };

  return (
    <div className="w-full space-y-10 sm:space-y-12 font-sans">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#2D2422] tracking-tight leading-[1.18]">
          How Class Registration <span className="font-serif italic font-normal text-[#7B1131]" style={{ fontFamily: '"Times New Roman", Times, serif' }}>Works</span>
        </h2>
        <p className="font-sans text-xs sm:text-sm md:text-base text-[#5C504D] max-w-xl mx-auto leading-relaxed">
          Simple visual journey explaining the class registration process
        </p>
      </div>

      {/* 3 Steps Process Container with Perfectly Centered Non-Overlapping Arrows */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-stretch justify-center gap-3 sm:gap-4 lg:gap-6">
        {STEPS.map((st, idx) => {
          const Icon = st.icon;
          return (
            <React.Fragment key={st.stepNum}>
              {/* Step Card */}
              <div className="flex-1 w-full bg-white rounded-3xl p-6 sm:p-7 md:p-8 border border-[#EAE1D5] shadow-warm-sm hover:shadow-warm-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-5 group">
                {/* Top Row: Step Number & Icon */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#7B1131] text-white font-serif font-black text-xl flex items-center justify-center shadow-sm group-hover:bg-[#600D26] transition-colors">
                    {st.stepNum}
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-[#FAF7F2] border border-[#EAE1D5] flex items-center justify-center text-[#7B1131] group-hover:border-[#7B1131]/30 transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Step Title & Description */}
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-lg sm:text-xl text-[#2D2422] group-hover:text-[#7B1131] transition-colors leading-snug">
                    {st.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#5C504D] leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>

              {/* Clean, Perfectly Centered Arrow Icon in the Gap Between Cards (Matching Reference Layout) */}
              {idx < STEPS.length - 1 && (
                <div 
                  className="flex items-center justify-center shrink-0 self-center py-2 md:py-0 px-1 text-[#C49A45]"
                  aria-hidden="true"
                >
                  {/* Desktop Right Arrow (Zero overlap, perfectly centered in gap) */}
                  <svg 
                    className="hidden md:block w-7 h-7 text-[#C49A45] opacity-80" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.75" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M4 12h16" />
                    <path d="m14 6 6 6-6 6" />
                  </svg>

                  {/* Mobile Down Arrow for Vertical Stack */}
                  <svg 
                    className="md:hidden w-6 h-6 text-[#C49A45] opacity-80 my-1" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="1.75" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M12 4v16" />
                    <path d="m6 14 6 6 6-6" />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Quick Action CTA: ‘Get started’ button leads to registration form */}
      <div className="text-center pt-2">
        <a
          href="#registration-form"
          onClick={handleGetStarted}
          className="inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-full bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <span>Get started</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </a>
      </div>
    </div>
  );
};

export default ClassRegistrationSteps;
