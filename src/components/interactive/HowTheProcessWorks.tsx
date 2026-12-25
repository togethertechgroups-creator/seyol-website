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
} from 'lucide-react';

const PROCESS_STEPS = [
  { title: 'Submit Your SCN Application', icon: FileText },
  { title: 'Pass Application Review', icon: Search },
  { title: 'Complete Your First Interview', icon: UserCheck },
  { title: 'Complete Founder Interview & Assessment', icon: Award },
  { title: 'Receive Your Selection Outcome', icon: CheckCircle2 },
  { title: 'Receive Assignment Opportunities', icon: Briefcase },
  { title: 'Attend Client Interview', icon: Users },
  { title: 'Receive Client Selection Outcome', icon: ThumbsUp },
  { title: 'Confirm Your Assignment', icon: ClipboardCheck },
  { title: 'Complete Required SEYOL Training', icon: GraduationCap },
  { title: 'Begin Your Assignment', icon: HeartHandshake },
];

export default function HowTheProcessWorks() {
  const handleGetStarted = (e: React.MouseEvent) => {
    e.preventDefault();
    const formEl =
      document.getElementById('apply-to-join') ||
      document.getElementById('apply-wizard');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = formEl.querySelector('input, select, textarea') as HTMLElement;
        if (input) input.focus();
      }, 400);
    } else {
      window.location.href = '/careers#apply-to-join';
    }
  };

  return (
    <section
      id="how-process-works"
      className="w-full py-20 sm:py-24 lg:py-28 bg-[#FAF6EE] text-[#651F32] border-t border-[#EAE1D5]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching HowToStartWithSeyol */}
        <h2
          className="text-3xl sm:text-4xl lg:text-[46px] font-normal tracking-tight leading-[1.25] text-center mb-14 sm:mb-16"
          style={{ color: '#651F32', fontFamily: 'Georgia, serif' }}
        >
          How to Start{' '}
          <span
            className="italic font-serif font-bold"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            with SEYOL
          </span>
        </h2>

        {/* Minimal Icon + Label Cards */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
          {PROCESS_STEPS.map((st) => {
            const Icon = st.icon;
            return (
              <div
                key={st.title}
                className="flex flex-col items-center justify-center text-center w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.85rem)] lg:w-[220px] min-h-[152px] bg-white rounded-2xl border border-[#EAE1D5] px-4 py-6 shadow-warm-sm hover:shadow-warm-md hover:border-[#7B1131]/30 transition-all space-y-3.5"
              >
                <div className="w-11 h-11 flex items-center justify-center text-[#651F32]">
                  <Icon className="w-9 h-9 stroke-[1.5]" />
                </div>
                <p className="font-sans text-[14px] sm:text-[15px] font-medium text-[#4A2626] leading-snug">
                  {st.title}
                </p>
              </div>
            );
          })}
        </div>

        {/* Centered Pill Button leading to Application Form */}
        <div className="mt-14 sm:mt-16 flex justify-center">
          <a
            href="#apply-to-join"
            onClick={handleGetStarted}
            className="px-10 py-3.5 sm:px-12 sm:py-4 rounded-full bg-[#651F32] hover:bg-[#481323] text-white text-sm sm:text-[15px] font-semibold tracking-wide transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02] inline-block text-center cursor-pointer"
          >
            Get started
          </a>
        </div>
      </div>
    </section>
  );
}
