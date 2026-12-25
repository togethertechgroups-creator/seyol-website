'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ChooseYourPathSection from '../../components/interactive/ChooseYourPathSection';
import ExploreInHouseTrainingSection from '../../components/interactive/ExploreInHouseTrainingSection';
import WhatSEYOLLooksFor from '../../components/interactive/WhatSEYOLLooksFor';
import SeyolCareersDifferent from '../../components/interactive/SeyolCareersDifferent';
import HowTheProcessWorks from '../../components/interactive/HowTheProcessWorks';
import ApplyToJoinSeyol from '../../components/interactive/ApplyToJoinSeyol';
import CaregiverFaqSection from '../../components/interactive/CaregiverFaqSection';
import StayConnectedResources from '../../components/interactive/StayConnectedResources';
import SeyolGuidanceForm from '../../components/interactive/SeyolGuidanceForm';

export default function CareersPage() {
  const { careersLearnGrowData } = useCmsContent();
  const heroSubtitle =
    careersLearnGrowData?.heroSubtitle ||
    'Build practical skills in traditional Indian mother and baby care through SEYOL’s in-house training and assessment pathways, with opportunities to develop your experience and explore future care roles with SEYOL.';

  const [selectedPathwayId, setSelectedPathwayId] = useState<string>('pathway-1-foundation');
  const [certAnswer, setCertAnswer] = useState<boolean | null>(null);
  const [expAnswer, setExpAnswer] = useState<boolean | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const pathway = params.get('pathway');
    const certParam = params.get('cert');
    const expParam = params.get('exp');

    if (pathway) {
      if (pathway === 'practical-confinement-care' || pathway === 'pathway-2-practical') {
        setSelectedPathwayId('pathway-2-practical');
      } else if (
        pathway === 'foundation-confinement-care' ||
        pathway === 'foundation' ||
        pathway === 'pathway-1-foundation'
      ) {
        setSelectedPathwayId('pathway-1-foundation');
      } else if (pathway === 'experienced' || pathway === 'pathway-3-experienced') {
        setSelectedPathwayId('pathway-3-experienced');
      } else if (
        pathway === 'certified' ||
        pathway === 'pathway-4-certified' ||
        pathway === 'pathway-4-professional'
      ) {
        setSelectedPathwayId('pathway-4-professional');
      } else {
        setSelectedPathwayId(pathway);
      }
    }

    if (certParam === 'yes' || certParam === 'true') setCertAnswer(true);
    else if (certParam === 'no' || certParam === 'false') setCertAnswer(false);

    if (expParam === 'yes' || expParam === 'true') setExpAnswer(true);
    else if (expParam === 'no' || expParam === 'false') setExpAnswer(false);

    if (window.location.hash === '#apply-to-join' || window.location.hash === '#apply-wizard') {
      setTimeout(() => {
        document.getElementById('apply-to-join')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  }, []);

  const scrollToApply = () => {
    const el = document.getElementById('apply-to-join');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = el.querySelector('input, select, textarea') as HTMLElement | null;
        input?.focus();
      }, 450);
    }
  };

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO SECTION (Service-Page Hero Layout)                        */}
      {/* ========================================================================= */}
      <div className="w-full bg-white">
        <section className="px-2 sm:px-4 lg:px-6 pt-20 sm:pt-24 lg:pt-26 pb-4 sm:pb-6 max-w-[98%] 2xl:max-w-[1780px] mx-auto w-full">
          <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] bg-[#FAF6EE] text-[#3A1D1D] flex flex-col justify-center p-6 sm:p-12 lg:p-16 shadow-warm-lg border border-[#EAE1D5]">
            {/* Right-Aligned Photography with Soft Left Feather */}
            <div className="absolute inset-y-0 right-0 z-0 overflow-hidden pointer-events-none select-none w-full lg:w-[60%] xl:w-[58%]">
              <img
                src="/assets4/career_hero_section.jpg"
                alt="Build Your Caregiver Career with SEYOL"
                style={{ objectPosition: 'center 25%' }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/80 lg:via-[#FAF6EE]/25 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE]/85 via-transparent to-transparent lg:hidden" />
            </div>

            {/* Left Content */}
            <div className="relative z-10 space-y-5 sm:space-y-6 text-left max-w-xl lg:max-w-2xl">
              <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-[54px] leading-[1.14] tracking-tight text-[#3A1D1D]">
                Learn with SEYOL.{' '}
                <span
                  className="italic font-serif font-bold text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Grow with SEYOL.
                </span>
              </h1>

              <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-lg">
                {heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={scrollToApply}
                  className="px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Apply to Join SEYOL</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>

                <Link
                  href="/careers/training#choose-path"
                  className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-white text-[#7B1131] border border-[#EAE1D5] hover:border-[#7B1131]/40 font-heading font-bold text-xs sm:text-sm tracking-wide shadow-2xs hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2"
                >
                  <span>Explore Training Pathways</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 2: WHAT SEYOL LOOKS FOR                                           */}
      {/* ========================================================================= */}
      <WhatSEYOLLooksFor />

      {/* ========================================================================= */}
      {/* CHOOSE YOUR PATH                                                          */}
      {/* ========================================================================= */}
      <ChooseYourPathSection
        onAnswersChange={(exp, cert) => {
          setExpAnswer(exp);
          setCertAnswer(cert);
          if (!exp && !cert) setSelectedPathwayId('pathway-1-foundation');
          else if (!exp && cert) setSelectedPathwayId('pathway-2-practical');
          else if (exp && !cert) setSelectedPathwayId('pathway-3-experienced');
          else setSelectedPathwayId('pathway-4-professional');
        }}
        onSelectPathway={(pathwayId, exp, cert) => {
          setSelectedPathwayId(pathwayId);
          setExpAnswer(exp);
          setCertAnswer(cert);
          scrollToApply();
        }}
      />

      {/* ========================================================================= */}
      {/* EXPLORE SEYOL IN-HOUSE TRAINING (#EEDDE2 BG)                              */}
      {/* ========================================================================= */}
      <ExploreInHouseTrainingSection />

      {/* ========================================================================= */}
      {/* SECTION 3 & 4: APPLY TO JOIN SEYOL (#EEDDE2 BG) + APPLICATION FORM        */}
      {/* ========================================================================= */}
      <ApplyToJoinSeyol
        initialPathwayId={selectedPathwayId}
        initialHasCertification={certAnswer}
        initialHasExperience={expAnswer}
      />

      {/* ========================================================================= */}
      {/* SECTION 5: CAREER CONTENT CLEANUP (What Makes SEYOL Different)            */}
      {/* ========================================================================= */}
      <SeyolCareersDifferent />

      {/* ========================================================================= */}
      {/* SECTION 6: HOW TO START WITH SEYOL – RECRUITMENT PROCESS (11 STEPS)       */}
      {/* ========================================================================= */}
      <HowTheProcessWorks />

      {/* ========================================================================= */}
      {/* SECTION 7: FAQS (CMS-EDITABLE)                                            */}
      {/* ========================================================================= */}
      <CaregiverFaqSection />

      {/* Need Guidance Form (Preserved) */}
      <SeyolGuidanceForm />

      {/* ========================================================================= */}
      {/* SECTION 8: STAY CONNECTED WITH SEYOL (MAROON BG + 2 CHECKBOXES)           */}
      {/* ========================================================================= */}
      <StayConnectedResources />
    </div>
  );
}
