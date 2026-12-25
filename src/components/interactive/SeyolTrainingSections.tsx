'use client';

import React from 'react';
import { 
  BookOpen, 
  Award, 
  Briefcase, 
  Star, 
  ArrowRight 
} from 'lucide-react';

export const TRAINING_PATHWAY_STEPS = [
  {
    stepNum: '01',
    title: "Enrol in SEYOL's Training Course",
    desc: 'Register for the Indian Caregiver (Confinement Nanny) Course to begin structured learning.',
    icon: BookOpen,
  },
  {
    stepNum: '02',
    title: 'Complete Your Training',
    desc: 'Undertake 12 hours of hybrid instruction, mastering newborn handling, mother recovery and hygiene standards.',
    icon: Award,
  },
  {
    stepNum: '03',
    title: 'Apply to Work as a SEYOL Confinement Nanny',
    desc: 'Submit your caregiver profile and assessment results to join SEYOL’s accredited confinement care network.',
    icon: Briefcase,
  },
  {
    stepNum: '04',
    title: 'Receive Priority Consideration When Shortlisting Profiles for Clients',
    desc: 'Gain verified priority status for placement with premium private households in Singapore, Malaysia and beyond.',
    icon: Star,
  },
];

export default function SeyolTrainingSections() {
  const handleGetStarted = (e: React.MouseEvent) => {
    e.preventDefault();
    const formEl =
      document.getElementById('training-registration') ||
      document.getElementById('registration-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = formEl.querySelector('input, select, textarea') as HTMLElement;
        if (input) input.focus();
      }, 400);
    } else {
      window.location.href = '/careers/training#training-registration';
    }
  };

  return (
    <section id="training-pathway" className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-t border-[#EAE1D5]">
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            How to Start with{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              SEYOL
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] max-w-xl mx-auto leading-relaxed">
            From hands-on learning to verified career opportunities, discover how learners progress with SEYOL.
          </p>
        </div>

        {/* 4 Steps Process Container (Horizontal on Desktop, Vertical on Mobile) */}
        <div className="flex flex-col lg:flex-row items-stretch justify-center gap-3 sm:gap-4 lg:gap-5">
          {TRAINING_PATHWAY_STEPS.map((st, idx) => {
            return (
              <React.Fragment key={st.stepNum}>
                {/* Step Card */}
                <div className="flex-1 w-full bg-white rounded-3xl p-6 sm:p-7 border border-[#EAE1D5] shadow-warm-sm hover:shadow-warm-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4 group">
                  {/* Top Row: Step Number */}
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#7B1131] text-white font-serif font-black text-lg sm:text-xl flex items-center justify-center shadow-xs group-hover:bg-[#5A0C24] transition-colors">
                      {st.stepNum}
                    </div>
                  </div>

                  {/* Step Title & Details */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#C8A45D]">
                      Step {st.stepNum}
                    </span>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                      {st.title}
                    </h3>
                    <p className="text-xs text-[#6E5652] leading-relaxed pt-0.5">
                      {st.desc}
                    </p>
                  </div>
                </div>

                {/* Connecting Arrow between cards */}
                {idx < TRAINING_PATHWAY_STEPS.length - 1 && (
                  <div 
                    className="flex items-center justify-center shrink-0 self-center py-1 lg:py-0 px-0.5 text-[#C8A45D]"
                    aria-hidden="true"
                  >
                    {/* Desktop Right Arrow */}
                    <svg 
                      className="hidden lg:block w-6 h-6 text-[#C8A45D] opacity-80" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <path d="M4 12h16" />
                      <path d="m14 6 6 6-6 6" />
                    </svg>

                    {/* Mobile Down Arrow for Vertical Stack */}
                    <svg 
                      className="lg:hidden w-5 h-5 text-[#C8A45D] opacity-80 my-1" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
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

        {/* Action Button: Get started */}
        <div className="text-center pt-2">
          <a
            href="#training-registration"
            onClick={handleGetStarted}
            className="inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>Get started</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </a>
        </div>

      </div>
    </section>
  );
}
