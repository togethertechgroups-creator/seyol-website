'use client';

import React from 'react';
import Link from 'next/link';

export const HowToStartWithSeyol: React.FC = () => {
  return (
    <section
      id="how-to-start"
      className="w-full py-20 sm:py-24 lg:py-28 bg-[#FAF6EE] text-[#651F32] border-t border-[#EAE1D5]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading in SEYOL Maroon */}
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

        {/* 4 Steps in a Horizontal Row with the exact icons in Maroon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-start justify-items-center">
          
          {/* Step 1: Chat Bubbles */}
          <div className="flex flex-col items-center text-center max-w-[200px] space-y-4">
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
                {/* Back speech bubble */}
                <path d="M15 6h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-2v4l-4.5-4H15" />
                {/* Front speech bubble */}
                <path d="M8 10h11a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-4.5 4v-4H8a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3z" />
              </svg>
            </div>
            <p className="font-sans text-[15px] sm:text-[15.5px] font-medium text-[#4A2626] leading-snug">
              Choose the support that fits you
            </p>
          </div>

          {/* Step 2: ID Badge with Avatar */}
          <div className="flex flex-col items-center text-center max-w-[200px] space-y-4">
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
                {/* Lanyard Clip at top */}
                <path d="M15 3v3m6-3v3" />
                <path d="M13 6h10" />
                {/* Card outline */}
                <rect x="7" y="6" width="22" height="26" rx="3.5" />
                {/* Avatar head and shoulders inside */}
                <circle cx="18" cy="15.5" r="3.5" />
                <path d="M11.5 26.5c0-3.5 2.9-6 6.5-6s6.5 2.5 6.5 6" />
              </svg>
            </div>
            <p className="font-sans text-[15px] sm:text-[15.5px] font-medium text-[#4A2626] leading-snug">
              Fill out the booking form
            </p>
          </div>

          {/* Step 3: Account / Users Silhouette */}
          <div className="flex flex-col items-center text-center max-w-[200px] space-y-4">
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
                {/* Main user in front */}
                <circle cx="15" cy="13" r="3.8" />
                <path d="M8 27c0-3.9 3.1-7 7-7s7 3.1 7 7" />
                {/* Second user behind to right */}
                <path d="M23 9.5a3.8 3.8 0 0 1 0 6.5" />
                <path d="M22 20.8c3.2.4 5.5 2.8 5.5 6.2" />
              </svg>
            </div>
            <p className="font-sans text-[15px] sm:text-[15.5px] font-medium text-[#4A2626] leading-snug">
              We’ll review and confirm your booking
            </p>
          </div>

          {/* Step 4: Open Booklet */}
          <div className="flex flex-col items-center text-center max-w-[200px] space-y-4">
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
                {/* Open book pages */}
                <path d="M18 27V8c-3-2-8-2-11 0v19c3-2 8-2 11 0z" />
                <path d="M18 27V8c3-2 8-2 11 0v19c-3-2-8-2-11 0z" />
                {/* Little line markings on left page */}
                <path d="M11 13h3m-3 4h3m-3 4h2" />
                {/* Little line markings on right page */}
                <path d="M22 13h3m-3 4h3m-3 4h2" />
              </svg>
            </div>
            <p className="font-sans text-[15px] sm:text-[15.5px] font-medium text-[#4A2626] leading-snug">
              Manage everything in your Care Portal
            </p>
          </div>

        </div>

        {/* Centered Pill Button leading to Service Selector + Booking Form in Maroon */}
        <div className="mt-14 sm:mt-16 flex justify-center">
          <Link
            href="/book#choose-service"
            className="px-10 py-3.5 sm:px-12 sm:py-4 rounded-full bg-[#651F32] hover:bg-[#481323] text-white text-sm sm:text-[15px] font-semibold tracking-wide transition-all duration-200 shadow-sm hover:shadow-md hover:scale-[1.02] inline-block text-center cursor-pointer"
          >
            Get started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowToStartWithSeyol;
