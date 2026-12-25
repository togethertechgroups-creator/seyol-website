'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Calendar } from 'lucide-react';
import { LearningNeedFinder } from '../../components/interactive/LearningNeedFinder';
import { LearningStage } from '../../components/interactive/LearningStage';
import { ClassFinder } from '../../components/interactive/ClassFinder';
import { PopularClassesShowcase } from '../../components/interactive/PopularClassesShowcase';
import { ClassComparisonCards } from '../../components/interactive/ClassComparisonCards';
import { ClassExperiencePreview } from '../../components/interactive/ClassExperiencePreview';
import { ClassCalendar } from '../../components/interactive/ClassCalendar';
import { ClassMethodDifference } from '../../components/interactive/ClassMethodDifference';
import { ClassRegistrationSteps } from '../../components/interactive/ClassRegistrationSteps';
import ClassesFaqSection from '../../components/classes/ClassesFaqSection';
import { TestimonialCarousel } from '../../components/shared/TestimonialCarousel';
import { SeyolEnquiryForm } from '../../components/seyol/SeyolEnquiryForm';
import { YourFirstSeyolResource } from '../../components/interactive/YourFirstSeyolResource';
import { JourneyStage } from '../../types';
import { useCmsContent } from '../../context/CmsDynamicContext';
import heroClassImg from '../../assets4/Parenting Classes.JPEG';

export default function ClassesPage() {
  const { classesExploreData } = useCmsContent();
  const [activeStageFilter] = useState<JourneyStage>('all');

  const exploreSectionTitle = classesExploreData?.sectionTitle || 'Explore SEYOL Classes';
  const exploreSectionSubtitle =
    classesExploreData?.sectionSubtitle ||
    'Explore our range of classes designed to equip parents, families and caregivers with knowledge and skills for every stage of pregnancy and parenthood.';

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown overflow-x-hidden">
      {/* ========================================================================= */}
      {/* SECTION 1: HERO SECTION (Framed Rounded Hero Matching Services Page)      */}
      {/* ========================================================================= */}
      <div className="w-full bg-white">
        <section className="px-2 sm:px-4 lg:px-6 pt-20 sm:pt-24 lg:pt-26 pb-4 sm:pb-6 max-w-[98%] 2xl:max-w-[1780px] mx-auto w-full">
          <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] bg-[#FAF6EE] text-[#3A1D1D] flex flex-col justify-center p-6 sm:p-12 lg:p-16 shadow-warm-lg border border-[#EAE1D5]">
            {/* Background image with seamless gradient blend */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
              <Image
                src={heroClassImg}
                alt="Learn What to Do and How to Do It — SEYOL Classes"
                fill
                priority
                unoptimized
                className="w-full h-full object-cover object-right sm:object-center"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/92 md:via-[#FAF6EE]/78 to-transparent" />
            </div>

            {/* Left Text Content */}
            <div className="relative z-10 max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6 text-left">
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold leading-[1.14] tracking-tight text-[#3A1D1D]">
                Learn What to Do and{' '}
                <span
                  className="italic font-serif font-bold text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                >
                  How to Do It
                </span>
              </h1>

              <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-lg">
                Practical classes for pregnancy, birth, postpartum and newborn care, designed to help parents and families understand what to expect and feel more prepared for everyday parenting.
              </p>

              {/* CTA Buttons Matching Services Hero */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#directory"
                  className="px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Our Classes</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </a>

                <a
                  href="#calendar"
                  className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-white text-[#7B1131] border border-[#EAE1D5] hover:border-[#7B1131]/40 font-heading font-bold text-xs sm:text-sm tracking-wide shadow-2xs hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-[#7B1131]" />
                  <span>View Upcoming Classes</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 2: CHOOSE BY LEARNING STAGE (#EEDDE2 BG)                          */}
      {/* ========================================================================= */}
      <LearningStage />

      {/* ========================================================================= */}
      {/* INTERACTIVE NEED FINDER                                                   */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <LearningNeedFinder />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: EXPLORE SEYOL CLASSES (#EEDDE2 BG)                             */}
      {/* ========================================================================= */}
      <section
        id="directory"
        style={{ backgroundColor: '#EEDDE2' }}
        className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EEDDE2] w-full border-b border-[#E2CCD3] scroll-mt-20"
      >
        <div className="site-container mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
              {exploreSectionTitle.includes('Classes') ? (
                <>
                  {exploreSectionTitle.replace(/Classes$/, '')}
                  <span
                    className="font-serif italic font-bold text-[#7B1131]"
                    style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}
                  >
                    Classes
                  </span>
                </>
              ) : (
                exploreSectionTitle
              )}
            </h2>
            <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed">
              {exploreSectionSubtitle}
            </p>
          </div>

          <ClassFinder externalStageFilter={activeStageFilter} />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: START WITH (Popular Classes Bento Cards)                       */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <PopularClassesShowcase />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: NOT SURE WHICH CLASS FITS? (Comparison Table)                  */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-brown tracking-tight leading-[1.18]">
              Not Sure Which{' '}
              <span
                className="font-serif italic font-bold text-[#7B1131]"
                style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}
              >
                Class Fits?
              </span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-brown-muted leading-relaxed max-w-xl mx-auto">
              Compare what each class offers and find the right learning experience for your needs, interests and stage of parenthood.
            </p>
          </div>

          <ClassComparisonCards />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: PREVIEW THE SEYOL LEARNING EXPERIENCE                          */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <ClassExperiencePreview />
      </section>

      {/* ========================================================================= */}
      {/* SECTIONS 7–10: CLASS CALENDAR, REGISTRATION & WAITLIST                    */}
      {/* ========================================================================= */}
      <section
        id="calendar"
        className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-cream-light/60 border-b border-cream-border scroll-mt-20"
      >
        <div className="site-container mx-auto space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-brown tracking-tight leading-[1.18]">
              Class Calendar &amp;{' '}
              <span
                className="font-serif italic font-bold text-[#7B1131]"
                style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}
              >
                Online Registration
              </span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-brown-muted leading-relaxed max-w-xl mx-auto">
              Browse our upcoming free and paid classes, check available dates and reserve your place in the class immediately.
            </p>
          </div>

          <ClassCalendar />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 11: WHAT MAKES SEYOL CLASSES DIFFERENT (#EEDDE2 BG)               */}
      {/* ========================================================================= */}
      <section
        style={{ backgroundColor: '#EEDDE2' }}
        className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#EEDDE2] border-t border-b border-[#E2CCD3] font-sans"
        id="seyol-difference"
      >
        <div className="max-w-[1240px] mx-auto space-y-10 sm:space-y-12">
          <header className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-[46px] lg:text-5xl font-bold text-[#651F32] tracking-tight leading-[1.18]">
              What Makes SEYOL Classes{' '}
              <span
                className="italic font-serif font-bold text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
              >
                Different
              </span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-2xl mx-auto">
              Thoughtful education for parents and caregivers, guided by professional expertise, involved learning and traditional knowledge.
            </p>
          </header>

          <ClassMethodDifference />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 12: HOW TO START WITH SEYOL                                       */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <ClassRegistrationSteps />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 14: TESTIMONIALS (#EEDDE2 BG, Trusted by Parents and Learners)    */}
      {/* ========================================================================= */}
      <TestimonialCarousel
        id="trusted-by-parents-learners"
        filterStage="all"
        bgClassName="bg-[#EEDDE2]"
        heading={
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            Trusted by{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
            >
              Parents
            </span>{' '}
            and{' '}
            <span
              className="italic font-serif font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
            >
              Learners
            </span>
          </h2>
        }
        subtitle="Hear from parents, families and caregivers who have chosen SEYOL to be part of their learning journey."
      />

      {/* ========================================================================= */}
      {/* SECTION 15: FAQ (CMS-EDITABLE)                                            */}
      {/* ========================================================================= */}
      <ClassesFaqSection />

      {/* ========================================================================= */}
      {/* BLANK CLASS REGISTRATION / ENQUIRY FORM                                   */}
      {/* ========================================================================= */}
      <SeyolEnquiryForm
        id="registration-form"
        title={
          <h2>
            Need Help Choosing a Class?
            <br />
            <em style={{ fontFamily: "'Times New Roman', Times, serif" }}>
              SEYOL Will Guide You.
            </em>
          </h2>
        }
        subtitle="Tell us a little about yourself and what you need. Our team will help you find the right class or package for your motherhood journey."
      />

      {/* ========================================================================= */}
      {/* YOUR FIRST SEYOL RESOURCE                                                 */}
      {/* ========================================================================= */}
      <YourFirstSeyolResource />
    </div>
  );
}
