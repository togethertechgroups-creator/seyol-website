'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Sparkles, 
  Calendar, 
  Users, 
  BookOpen, 
  CheckCircle2, 
  ArrowRight,
  Video,
  Award,
  Star,
  Flower2,
  Heart,
  Baby,
  ShieldCheck,
  Compass,
  MessageCircle
} from 'lucide-react';
import { LearningNeedFinder } from '../../components/interactive/LearningNeedFinder';
import { LearningStage } from '../../components/interactive/LearningStage';
import { ClassFinder } from '../../components/interactive/ClassFinder';
import { PopularClassesShowcase } from '../../components/interactive/PopularClassesShowcase';
import { ClassComparisonCards } from '../../components/interactive/ClassComparisonCards';
import { ClassExperiencePreview } from '../../components/interactive/ClassExperiencePreview';
import { ClassCalendar } from '../../components/interactive/ClassCalendar';
import { ClassMethodDifference } from '../../components/interactive/ClassMethodDifference';
import { ClassRegistrationSteps } from '../../components/interactive/ClassRegistrationSteps';
import { AccordionFAQ } from '../../components/shared/AccordionFAQ';
import { TestimonialCarousel } from '../../components/shared/TestimonialCarousel';
import { ContactForm } from '../../components/shared/ContactForm';
import { SeyolEnquiryForm } from '../../components/seyol/SeyolEnquiryForm';
import { YourFirstSeyolResource } from '../../components/interactive/YourFirstSeyolResource';
import { JourneyStage } from '../../types';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';
import { useCmsContent } from '../../context/CmsDynamicContext';

export default function ClassesPage() {
  const { openEnquiry } = useQuickEnquiry();
  const { classesExploreData } = useCmsContent();
  const [activeStageFilter, setActiveStageFilter] = useState<JourneyStage>('all');
  const exploreSectionTitle = classesExploreData?.sectionTitle || 'Explore SEYOL Classes';
  const exploreSectionSubtitle = classesExploreData?.sectionSubtitle;

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown">
      
      {/* ========================================================================= */}
      {/* SECTION 1: HERO SECTION                                                   */}
      {/* ========================================================================= */}
      <section className="relative bg-gradient-to-b from-[#2a0c16] via-[#3b0f20] to-[#220710] text-cream-light pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-gold/30 overflow-hidden">
        {/* Ambient glow effects */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-maroon-light/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">


          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-md">
            Learn What to Do and <br className="hidden sm:inline" />
            <span className="text-gold-light">How to Do It</span>
          </h1>

          <p className="font-sans text-sm sm:text-base md:text-lg text-cream-light/95 max-w-2xl mx-auto leading-relaxed">
            Practical classes for pregnancy, birth, postpartum and newborn care, designed to help parents and families understand what to expect and feel more prepared for everyday parenting.
          </p>

          {/* Hero Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <a
              href="#directory"
              className="px-8 py-3.5 rounded-full bg-maroon hover:bg-maroon-dark text-white border border-gold/40 font-extrabold text-xs sm:text-sm tracking-wide shadow-warm-lg hover:scale-105 transition-all cursor-pointer"
            >
              Explore Our Classes
            </a>

            <a
              href="#calendar"
              className="px-8 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-cream-light border border-gold/50 backdrop-blur-md font-bold text-xs sm:text-sm tracking-wide transition-all cursor-pointer"
            >
              View Upcoming Classes
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: CHOOSE BY LEARNING STAGE                                       */}
      {/* ========================================================================= */}
      <LearningStage />

      {/* ========================================================================= */}
      {/* SECTION 3: TELL US WHAT YOU WANT TO LEARN (Interactive Need Matcher)       */}
      {/* ========================================================================= */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <LearningNeedFinder />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: EXPLORE SEYOL CLASSES (Main Directory with Clean Cards)         */}
      {/* ========================================================================= */}
      <section id="directory" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-brown tracking-tight leading-[1.18]">
              {exploreSectionTitle.includes('Classes') ? (
                <>
                  {exploreSectionTitle.replace(/Classes$/, '')}
                  <span className="font-serif italic font-normal text-maroon" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
                    Classes
                  </span>
                </>
              ) : (
                exploreSectionTitle
              )}
            </h2>
            {exploreSectionSubtitle && (
              <p className="font-sans text-xs sm:text-sm md:text-base text-brown-muted leading-relaxed">
                {exploreSectionSubtitle}
              </p>
            )}
          </div>

          <ClassFinder externalStageFilter={activeStageFilter} />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: POPULAR CLASSES PARENTS START WITH (High-Conversion Cards)     */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <PopularClassesShowcase />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: NOT SURE WHICH CLASS FITS? (Interactive Comparison Cards)      */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-brown tracking-tight leading-[1.18]">
              Not Sure Which <span className="font-serif italic font-normal text-maroon" style={{ fontFamily: '"Times New Roman", Times, serif' }}>Class Fits?</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-brown-muted leading-relaxed max-w-xl mx-auto">
              Interactive comparison to help visitors choose between similar classes or bundles.
            </p>
          </div>

          <ClassComparisonCards />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 7: PREVIEW THE SEYOL LEARNING EXPERIENCE (Video & Moments)        */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <ClassExperiencePreview />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 8: CLASS CALENDAR & ONLINE REGISTRATION (Interactive Schedule)    */}
      {/* ========================================================================= */}
      <section id="calendar" className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-cream-light/60 border-b border-cream-border scroll-mt-20">
        <div className="site-container mx-auto space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-3">

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-brown tracking-tight leading-[1.18]">
              Class Calendar &amp; <span className="font-serif italic font-normal text-maroon" style={{ fontFamily: '"Times New Roman", Times, serif' }}>Online Registration</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-brown-muted leading-relaxed max-w-xl mx-auto">
              Select your preferred date, view remaining seat availability, and lock in your couple pass instantly.
            </p>
          </div>

          <ClassCalendar />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 9: WHAT MAKES SEYOL CLASSES DIFFERENT (Teaching Philosophy)       */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2] border-t border-b border-[#ECE5DD] font-sans" id="seyol-difference">
        <div className="max-w-[1240px] mx-auto space-y-10 sm:space-y-12">
          <header className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-[46px] lg:text-5xl font-bold text-[#651F32] tracking-tight leading-[1.18]">
              What Makes SEYOL Classes{' '}
              <span
                className="italic font-serif text-[#651F32]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Different
              </span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-[#796A61] leading-relaxed max-w-2xl mx-auto">
              Short brand trust section introducing SEYOL’s teaching method and why classes are different from generic online advice.
            </p>
          </header>

          <ClassMethodDifference />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 10: HOW CLASS REGISTRATION WORKS (Visual 4-Step Process)          */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
        <ClassRegistrationSteps />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 11: TRUSTED BY PARENTS AND LEARNERS (Facilitators & Reviews)      */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60 space-y-12">
        
        {/* Facilitators Spotlight */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
              Trusted by Parents and{' '}
              <span
                className="italic font-serif text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Learners
              </span>
            </h2>
            <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-xl mx-auto">
              Learn directly from certified childbirth educators, registered midwives, and master infant touch specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* Instructor 1: Ms. Jemma Francis */}
            <div className="bg-white p-6 sm:p-7 lg:p-8 rounded-3xl border border-[#EAE1D5] flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 items-start shadow-warm-sm hover:shadow-warm-md hover:border-[#7B1131]/30 transition-all duration-300 group">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-[#EAE1D5] shadow-2xs shrink-0 bg-[#FAF7F2]">
                <Image
                  src="/images/our-story/founder.png"
                  alt="Ms Jemma Francis"
                  fill
                  sizes="96px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1.5 flex-1 text-left">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#7B1131] group-hover:text-[#600D26] transition-colors leading-tight">
                  Ms. Jemma Francis
                </h3>
                <div className="font-semibold text-xs sm:text-[13px] text-[#2D2422]">
                  Co-Founder &amp; Master Infant Touch Educator
                </div>
                <div>
                  <span className="inline-flex items-center text-[11px] font-semibold text-[#8B6E3F] bg-[#FAF5EE] border border-[#EAE1D5] px-2.5 py-0.5 rounded-full">
                    Certified IAIM Educator • 18+ Years Experience
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#55403D] pt-1 leading-relaxed font-sans">
                  Pioneer in modernising traditional Indian infant touch and postnatal confinement bodywork. Has trained over 3,000+ parents and certified 200+ confinement matrons.
                </p>
              </div>
            </div>

            {/* Instructor 2: Ms. Janet Francis */}
            <div className="bg-white p-6 sm:p-7 lg:p-8 rounded-3xl border border-[#EAE1D5] flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 items-start shadow-warm-sm hover:shadow-warm-md hover:border-[#7B1131]/30 transition-all duration-300 group">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-[#EAE1D5] shadow-2xs shrink-0 bg-[#FAF7F2]">
                <Image
                  src="/images/our-story/co-founder.png"
                  alt="Ms Janet Francis"
                  fill
                  sizes="96px"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1.5 flex-1 text-left">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#7B1131] group-hover:text-[#600D26] transition-colors leading-tight">
                  Ms. Janet Francis
                </h3>
                <div className="font-semibold text-xs sm:text-[13px] text-[#2D2422]">
                  Co-Founder &amp; Clinical Midwife Specialist
                </div>
                <div>
                  <span className="inline-flex items-center text-[11px] font-semibold text-[#8B6E3F] bg-[#FAF5EE] border border-[#EAE1D5] px-2.5 py-0.5 rounded-full">
                    Registered Midwife &amp; IBCLC Lactation Consultant
                  </span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#55403D] pt-1 leading-relaxed font-sans">
                  Over two decades of clinical labour ward experience in India and abroad, championing calm physiological birth, partner coaching, and gentle lactation mechanics.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="pt-6">
          <TestimonialCarousel filterStage="all" />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 12: QUICK ANSWERS BEFORE YOU REGISTER (Accordion FAQ)              */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8 border-b border-cream-border/60">
        <div className="text-center space-y-2">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-bold text-[#3A1D1D] tracking-tight leading-[1.18]">
            Quick Answers{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Before You Register
            </span>
          </h2>
        </div>

        <AccordionFAQ 
          hideCategories={true}
          categoryFilter={['classes', 'booking-policies']}
        />
      </section>

      {/* ========================================================================= */}
      {/* SECTION 13: NEED HELP CHOOSING A CLASS? SEYOL WILL GUIDE YOU (Enquiry)     */}
      {/* ========================================================================= */}
      <SeyolEnquiryForm
        id="registration-form"
        title={
          <h2>
            Need Help Choosing a Class?
            <br />
            <em style={{ fontFamily: "'Times New Roman', Times, serif" }}>SEYOL Will Guide You.</em>
          </h2>
        }
        subtitle="Tell us a little about yourself and what you need. Our team will help you find the right class or package for your motherhood journey."
      />

      {/* ========================================================================= */}
      {/* SECTION 14: YOUR FIRST SEYOL RESOURCE (Free Starter Pack)                 */}
      {/* ========================================================================= */}
      <YourFirstSeyolResource />

    </div>
  );
}
