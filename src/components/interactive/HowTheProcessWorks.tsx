'use client';

import React from 'react';
import { 
  FileText, 
  Search, 
  UserCheck, 
  Award, 
  CheckCircle2, 
  Briefcase, 
  Users, 
  ThumbsUp, 
  ClipboardCheck, 
  GraduationCap, 
  HeartHandshake,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

const PROCESS_STEPS = [
  {
    stepNum: '01',
    title: 'Submit Your SCN Application',
    desc: 'Complete the online application form with your details, category interest and care experience.',
    icon: FileText,
  },
  {
    stepNum: '02',
    title: 'Pass Application Review',
    desc: 'Our admissions and recruitment matrons verify your background, suitability and prerequisites.',
    icon: Search,
  },
  {
    stepNum: '03',
    title: 'Complete Your First Interview',
    desc: 'Attend a preliminary discussion to assess communication, values and understanding of family care.',
    icon: UserCheck,
  },
  {
    stepNum: '04',
    title: 'Complete Founder Interview & Assessment',
    desc: 'Meet with SEYOL leadership for a practical assessment and alignment on care philosophy.',
    icon: Award,
  },
  {
    stepNum: '05',
    title: 'Receive Your Selection Outcome',
    desc: 'Receive confirmation of your acceptance into SEYOL’s active caregiver talent roster.',
    icon: CheckCircle2,
  },
  {
    stepNum: '06',
    title: 'Receive Assignment Opportunities',
    desc: 'Receive tailored client opportunities matching your schedule, skills and preferred locations.',
    icon: Briefcase,
  },
  {
    stepNum: '07',
    title: 'Attend Client Interview',
    desc: 'Meet the prospective family virtually or in person to confirm expectations and fit.',
    icon: Users,
  },
  {
    stepNum: '08',
    title: 'Receive Client Selection Outcome',
    desc: 'Receive family confirmation and mutual agreement for the confinement period.',
    icon: ThumbsUp,
  },
  {
    stepNum: '09',
    title: 'Confirm Your Assignment',
    desc: 'Lock in assignment dates, client household terms, insurance and travel arrangements.',
    icon: ClipboardCheck,
  },
  {
    stepNum: '10',
    title: 'Complete Required SEYOL Training',
    desc: 'Undergo assigned module refreshers and specific household briefing before placement.',
    icon: GraduationCap,
  },
  {
    stepNum: '11',
    title: 'Begin Your Assignment',
    desc: 'Arrive at the client’s home with full 24/7 senior matron clinical backup and support.',
    icon: HeartHandshake,
  },
];

export default function HowTheProcessWorks() {
  const handleGetStarted = (e: React.MouseEvent) => {
    e.preventDefault();
    const formEl = document.getElementById('apply-to-join') || document.getElementById('apply-wizard');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = formEl.querySelector('input, select, textarea') as HTMLElement;
        if (input) input.focus();
      }, 400);
    } else {
      window.location.hash = '#apply-to-join';
    }
  };

  return (
    <section id="how-process-works" className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-cream text-[#3A1D1D] border-t border-[#EAE1D5]">
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-14 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            How the Process{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Works
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
            From initial application to active home placement — a clear, step-by-step journey designed for professional success.
          </p>
        </div>

        {/* 11 Steps Grid Following Service/Class Page Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {PROCESS_STEPS.map((st, idx) => {
            const isLast = idx === PROCESS_STEPS.length - 1;

            return (
              <div
                key={st.stepNum}
                className={`bg-white rounded-3xl p-5 sm:p-6 border border-[#EAE1D5] shadow-warm-sm hover:shadow-warm-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4 group relative ${
                  isLast ? 'border-2 border-[#7B1131] bg-gradient-to-br from-[#FFFDF9] to-[#FAF2EE]' : ''
                }`}
              >
                {/* Top Row: Step Number */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-[#7B1131] text-white font-serif font-black text-base flex items-center justify-center shadow-xs group-hover:bg-[#5A0C24] transition-colors">
                    {st.stepNum}
                  </div>
                </div>

                {/* Step Title & Details */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C8A45D]">
                    Step {st.stepNum}
                  </span>
                  <h3 className="font-heading font-bold text-sm sm:text-base text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#6E5652] leading-relaxed pt-0.5">
                    {st.desc}
                  </p>
                </div>

                {/* Sub-divider */}
                <div className="pt-2 border-t border-[#EAE1D5]/60 flex items-center justify-between text-[11px] font-bold text-[#7B1131]">
                  <span>{isLast ? 'Care Assignment Live' : `Stage ${idx + 1} of 11`}</span>
                  {!isLast && <ChevronRight className="w-3.5 h-3.5 text-[#C8A45D]" />}
                </div>
              </div>
            );
          })}
        </div>

        {/* 'Get started' Button (leads to application form) */}
        <div className="text-center pt-4">
          <a
            href="#apply-to-join"
            onClick={handleGetStarted}
            className="inline-flex items-center space-x-2 px-9 sm:px-11 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-bold text-xs sm:text-sm shadow-warm-md hover:scale-[1.02] transition-all cursor-pointer"
          >
            <span>Get started</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </a>
        </div>

      </div>
    </section>
  );
}

