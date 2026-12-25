'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TrainingRegistrationForm } from '../../../components/careers/TrainingRegistrationForm';
import ChooseYourPathSection from '../../../components/interactive/ChooseYourPathSection';
import ExploreInHouseTrainingSection from '../../../components/interactive/ExploreInHouseTrainingSection';
import SeyolTrainingSections from '../../../components/interactive/SeyolTrainingSections';
import StayConnectedResources from '../../../components/interactive/StayConnectedResources';

export default function TrainingPage() {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = el.querySelector('input, select, textarea') as HTMLElement | null;
        input?.focus();
      }, 450);
    }
  };

  return (
    <div className="flex flex-col w-full font-sans bg-[#FAF6EE] text-[#3A1D1D]">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO SECTION (Consistent Service Page Layout)                  */}
      {/* ========================================================================= */}
      <div className="w-full bg-white">
        <section className="px-2 sm:px-4 lg:px-6 pt-20 sm:pt-24 lg:pt-26 pb-4 sm:pb-6 max-w-[98%] 2xl:max-w-[1780px] mx-auto w-full">
          <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] bg-[#FAF6EE] text-[#3A1D1D] flex flex-col justify-center p-6 sm:p-12 lg:p-16 shadow-warm-lg border border-[#EAE1D5]">
            {/* Right-Aligned Photo with Seamless Left Feather */}
            <div className="absolute inset-y-0 right-0 z-0 overflow-hidden pointer-events-none select-none w-full lg:w-[60%] xl:w-[58%]">
              <img
                src="/assets4/careers_training_hero.jpg"
                alt="Learn with SEYOL In-House Training"
                style={{ objectPosition: 'center 25%' }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/80 lg:via-[#FAF6EE]/25 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE]/85 via-transparent to-transparent lg:hidden" />
            </div>

            {/* Left Content */}
            <div className="relative z-10 space-y-5 sm:space-y-6 text-left max-w-xl lg:max-w-2xl">
              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.14] tracking-tight text-[#3A1D1D]">
                <span
                  className="italic font-serif font-bold text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Learn with SEYOL.
                </span>{' '}
                Grow with SEYOL.
              </h1>

              <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-lg">
                Build practical skills in traditional Indian mother and baby care through SEYOL’s in-house training and assessment pathways, with opportunities to develop your experience and explore future care roles with SEYOL.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('choose-path')}
                  className="px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Training Pathways</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>

                <Link
                  href="/careers#apply-to-join"
                  className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-white text-[#7B1131] border border-[#EAE1D5] hover:border-[#7B1131]/40 font-heading font-bold text-xs sm:text-sm tracking-wide shadow-2xs hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2"
                >
                  <span>Apply to Join SEYOL</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 3: CHOOSE YOUR PATH                                               */}
      {/* ========================================================================= */}
      <ChooseYourPathSection />

      {/* ========================================================================= */}
      {/* SECTION 4: EXPLORE SEYOL IN-HOUSE TRAINING (#EEDDE2 BG)                   */}
      {/* ========================================================================= */}
      <ExploreInHouseTrainingSection
        showFullDetails
        onRegisterNow={() => scrollToSection('training-registration')}
      />

      {/* ========================================================================= */}
      {/* SECTION 5: COURSE REGISTRATION FORM (Multi-Step + Stripe $680)            */}
      {/* ========================================================================= */}
      <TrainingRegistrationForm />

      {/* ========================================================================= */}
      {/* SECTION 6: HOW TO START WITH SEYOL                                        */}
      {/* ========================================================================= */}
      <SeyolTrainingSections />

      {/* ========================================================================= */}
      {/* SECTION 7: STAY CONNECTED WITH SEYOL (MAROON BG + 2 CHECKBOXES)           */}
      {/* ========================================================================= */}
      <StayConnectedResources />
    </div>
  );
}
