'use client';

import React from 'react';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';

export const ClassRegistrationSteps: React.FC = () => {
  const { openEnquiry } = useQuickEnquiry();

  const handleGetStarted = (e: React.MouseEvent) => {
    e.preventDefault();
    const formEl = document.getElementById('registration-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = formEl.querySelector('input, select, textarea') as HTMLElement | null;
        if (input) input.focus();
      }, 400);
    } else {
      openEnquiry({ classTitle: '' });
    }
  };

  return (
    <section
      id="how-to-start"
      className="w-full py-20 sm:py-24 lg:py-28 bg-[#FAF6EE] text-[#651F32] border-b border-[#EAE1D5]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading in SEYOL Maroon (Exact match to reference) */}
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

        {/* 3 Minimal Steps in a Horizontal Row with Maroon Line Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-12 max-w-4xl mx-auto items-start justify-items-center">
          {/* Step 1: Chat Bubbles */}
          <div className="flex flex-col items-center text-center max-w-[220px] space-y-4">
            <div className="w-12 h-12 flex items-center justify-center text-[#651F32]">
              <svg
                className="w-10 h-10"
                viewBox="0 0 36 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 6h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-2v4l-4.5-4H15" />
                <path d="M8 10h11a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-4.5 4v-4H8a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z" />
              </svg>
            </div>
            <p className="font-sans text-[15px] sm:text-[15.5px] font-medium text-[#4A2626] leading-snug">
              Choose your class or package
            </p>
          </div>

          {/* Step 2: ID Badge / Registration Form */}
          <div className="flex flex-col items-center text-center max-w-[220px] space-y-4">
            <div className="w-12 h-12 flex items-center justify-center text-[#651F32]">
              <svg
                className="w-10 h-10"
                viewBox="0 0 36 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 3v3m6-3v3" />
                <path d="M13 6h10" />
                <rect x="7" y="6" width="22" height="26" rx="3.5" />
                <circle cx="18" cy="15.5" r="3.5" />
                <path d="M11.5 26.5c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6" />
              </svg>
            </div>
            <p className="font-sans text-[15px] sm:text-[15.5px] font-medium text-[#4A2626] leading-snug">
              Register and complete payment if required
            </p>
          </div>

          {/* Step 3: Open Booklet / Care Portal */}
          <div className="flex flex-col items-center text-center max-w-[220px] space-y-4">
            <div className="w-12 h-12 flex items-center justify-center text-[#651F32]">
              <svg
                className="w-10 h-10"
                viewBox="0 0 36 36"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 27V8c-3-2-8-2-11 0v19c3-2 8-2 11 0z" />
                <path d="M18 27V8c3-2 8-2 11 0v19c-3-2-8-2-11 0z" />
                <path d="M10.5 13h4" />
                <path d="M10.5 17h4" />
                <path d="M21.5 13h4" />
                <path d="M21.5 17h4" />
              </svg>
            </div>
            <p className="font-sans text-[15px] sm:text-[15.5px] font-medium text-[#4A2626] leading-snug">
              Access everything in your Care Portal
            </p>
          </div>
        </div>

        {/* Centered Pill Button leading to blank class registration form */}
        <div className="mt-14 sm:mt-16 flex justify-center">
          <a
            href="#registration-form"
            onClick={handleGetStarted}
            className="px-10 py-3.5 sm:px-12 sm:py-4 rounded-full bg-[#651F32] hover:bg-[#481323] text-white text-sm sm:text-[15px] font-semibold tracking-wide transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02] inline-block text-center cursor-pointer"
          >
            Get started
          </a>
        </div>
      </div>
    </section>
  );
};

export default ClassRegistrationSteps;
