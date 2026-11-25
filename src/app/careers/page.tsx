'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Award, 
  BookOpen, 
  CheckCircle2, 
  Users, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Heart,
  Briefcase,
  GraduationCap,
  ChevronDown,
  ChevronUp,
  Globe,
  DollarSign,
  Star,
  Check
} from 'lucide-react';
import { caregiverPathwaysList, inTrainingCoursesData } from '../../data/careers';
import { SeyolCareerPathwayId } from '../../types';
import { useCmsContent } from '../../context/CmsDynamicContext';
import { CaregiverApplicationWizard } from '../../components/interactive/CaregiverApplicationWizard';
import CareerGrowthExpectations from '../../components/interactive/CareerGrowthExpectations';
import WhatSEYOLLooksFor from '../../components/interactive/WhatSEYOLLooksFor';
import SeyolTrainingSections from '../../components/interactive/SeyolTrainingSections';
import SeyolCareersDifferent from '../../components/interactive/SeyolCareersDifferent';
import HowTheProcessWorks from '../../components/interactive/HowTheProcessWorks';
import ApplyToJoinSeyol from '../../components/interactive/ApplyToJoinSeyol';
import CaregiverFaqSection from '../../components/interactive/CaregiverFaqSection';
import StayConnectedResources from '../../components/interactive/StayConnectedResources';
import SeyolGuidanceForm from '../../components/interactive/SeyolGuidanceForm';

const CAREER_PILLARS = [
  {
    id: 'start-care-career',
    title: 'Start Your Care Career',
    description: 'Build practical skills for real mother and baby care.',
    image: '/assets4/careers_training_hero.jpg',
    href: '#choose-path',
  },
  {
    id: 'learn-by-doing',
    title: 'Learn by Doing',
    description: 'Hands-on training, demonstrations and guided practice.',
    image: '/assets4/career_hero_section.jpg',
    href: '#training-courses',
  },
  {
    id: 'traditional-care-professional-skills',
    title: 'Traditional Care. Professional Skills.',
    description: 'Learn Indian mother and baby care in a structured training environment.',
    image: '/assets4/mother-and-baby.jpg',
    href: '#choose-path',
  },
  {
    id: 'beginner-to-provider',
    title: 'From Beginner to Care Provider',
    description: 'Different pathways based on your current experience.',
    image: '/assets4/foundation_training_hero.jpg',
    href: '#choose-path',
  },
  {
    id: 'grow-with-seyol',
    title: 'Grow with SEYOL',
    description: 'Develop your skills and progress through a structured care pathway.',
    image: '/assets4/hourly-newborn-support.jpg',
    href: '#choose-path',
  },
];

const COURSE_TOPICS = [
  {
    number: '01',
    title: 'Newborn Care',
    description: 'Safe handling, bathing, traditional leg bath, newborn massage, diapering, cord care, swaddling, burping, calming and sleep-support techniques.',
  },
  {
    number: '02',
    title: 'Breastfeeding Support',
    description: 'Breastfeeding positions, attachment support, respectful assistance and feeding-time tracking.',
  },
  {
    number: '03',
    title: 'Bottle Feeding & Pumping Support',
    description: 'Sterilisation, feeding-equipment care, bottle-feeding techniques and basic breast-pump support.',
  },
  {
    number: '04',
    title: 'Postpartum Mother Care',
    description: 'Bath assistance, sitting-bath support, leg-swelling comfort measures, positioning and safe physical assistance.',
  },
  {
    number: '05',
    title: 'Confinement Food',
    description: 'An introduction to confinement nutrition principles and selected traditional recipes.',
  },
  {
    number: '06',
    title: 'Caregiver Self-Care & Professional Boundaries',
    description: 'Workplace protection, healthy boundaries, physical wellbeing, professional responsibilities and understanding the limits of the caregiver role.',
  },
];

export default function CareersPage() {
  const { careersLearnGrowData } = useCmsContent();
  const heroTitle = careersLearnGrowData?.heroTitle || 'Learn with SEYOL. Grow with SEYOL.';
  const heroSubtitle = careersLearnGrowData?.heroSubtitle || 'Build your career with confinement nanny opportunities with SEYOL through practical in-house training and assessment.';
  const primaryCtaText = careersLearnGrowData?.primaryCtaText || 'Apply to Join SEYOL';
  const secondaryCtaText = careersLearnGrowData?.secondaryCtaText || 'Train with SEYOL';
  const pillars = (careersLearnGrowData?.pillars && careersLearnGrowData.pillars.length > 0)
    ? careersLearnGrowData.pillars
    : CAREER_PILLARS;

  const [selectedPathwayId, setSelectedPathwayId] = useState<SeyolCareerPathwayId>('pathway-1-foundation');
  const [hasExperience, setHasExperience] = useState<boolean>(false);
  const [hasTraining, setHasTraining] = useState<boolean>(false);
  const [expandedCourseId, setExpandedCourseId] = useState<string>('course-foundation');
  const applySectionRef = useRef<HTMLDivElement>(null);

  // Dynamic pathway recommendation:
  // No / No   => Foundation Care Training Pathway
  // No / Yes  => Practical Care Training Pathway
  // Yes / No  => Experienced Care Provider Pathway
  // Yes / Yes => Professional Care Provider Pathway
  const recommendedPathwayId: SeyolCareerPathwayId = (() => {
    if (hasExperience && hasTraining) return 'pathway-4-professional';
    if (hasExperience && !hasTraining) return 'pathway-3-experienced';
    if (!hasExperience && hasTraining) return 'pathway-2-practical';
    return 'pathway-1-foundation';
  })();

  const recommendedPathway = caregiverPathwaysList.find((p) => p.id === recommendedPathwayId) || caregiverPathwaysList[0];

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const pathway = params.get('pathway');
      if (pathway === 'practical-confinement-care' || pathway === 'pathway-2-practical') {
        setSelectedPathwayId('pathway-2-practical');
        if (window.location.hash === '#apply-wizard' && applySectionRef.current) {
          setTimeout(() => {
            applySectionRef.current?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }
      } else if (pathway === 'foundation' || pathway === 'pathway-1-foundation') {
        setSelectedPathwayId('pathway-1-foundation');
      } else if (pathway === 'experienced' || pathway === 'pathway-3-experienced') {
        setSelectedPathwayId('pathway-3-experienced');
      } else if (pathway === 'certified' || pathway === 'pathway-4-certified') {
        setSelectedPathwayId('pathway-4-professional');
      }
    }
  }, []);

  const handleSelectPathway = (pathwayId: SeyolCareerPathwayId) => {
    setSelectedPathwayId(pathwayId);
    if (applySectionRef.current) {
      applySectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown">
      {/* 1. Hero Header - Learn with SEYOL. Grow with SEYOL. */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#5A1224] via-[#7B1131] to-[#3D0A17] text-white py-14 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-b border-[#3D0A17]">
        {/* Subtle decorative glow */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#8A253D]/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#3D0A17]/50 blur-3xl pointer-events-none" />

        <div className="max-w-[98%] xl:max-w-[96%] 2xl:max-w-[1720px] mx-auto relative z-10 space-y-12 sm:space-y-14">
          <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-7">
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.12]">
              {heroTitle.includes('Grow with SEYOL') ? (
                <>
                  {heroTitle.replace('Grow with SEYOL.', '').replace('Grow with SEYOL', '')}{' '}
                  <span
                    className="italic font-serif"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    Grow with SEYOL.
                  </span>
                </>
              ) : (
                heroTitle
              )}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#F2E2DD] leading-relaxed max-w-2xl mx-auto font-light">
              {heroSubtitle}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
              <a
                href="#apply-wizard"
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#FAF0EB] hover:bg-white text-[#5A1224] font-bold text-xs sm:text-sm shadow-md hover:scale-[1.02] transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>{primaryCtaText}</span>
                <ArrowRight className="w-4 h-4 text-[#5A1224]" />
              </a>

              <Link
                href="/careers/foundation-confinement-care"
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-transparent hover:bg-white/10 text-white font-semibold text-xs sm:text-sm border border-white/60 hover:border-white transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>{secondaryCtaText}</span>
              </Link>
            </div>
          </div>

          {/* 5 Care Career Stage Cards (Like Homepage WhereAreYouRightNow - No Strings) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-4.5 pt-2">
            {pillars.map((pillar) => (
              <a
                key={pillar.id}
                href={pillar.href}
                className="group relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[3/4] min-h-[310px] sm:min-h-[330px] lg:min-h-[350px] w-full text-left transition-all duration-300 flex flex-col justify-end p-4 sm:p-5 cursor-pointer shadow-warm-lg border-2 border-white/20 hover:border-white/60 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                {/* Background High-Quality Image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  {/* Multi-stop High-Contrast Gradient Overlay for Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/15 z-[1]" />
                </div>

                {/* Card Bottom: Typography & Summary */}
                <div className="relative z-10 w-full flex flex-col justify-end space-y-1.5">
                  <h3 className="font-heading text-base sm:text-[17px] xl:text-[18px] font-extrabold text-white leading-snug drop-shadow-md">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-[#FAF0EB]/90 leading-snug line-clamp-3">
                    {pillar.description}
                  </p>

                  <div className="pt-2 text-[11px] font-bold text-white group-hover:text-[#E8C574] transition-colors flex items-center space-x-1">
                    <span>Explore Track</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Choose Your Path Section */}
      <section id="choose-path" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold text-[#3A1D1D] leading-[1.18]">
            Choose Your{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Path
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
            Answer two quick questions about your background to automatically identify the most suitable SEYOL training or career pathway for you.
          </p>
        </div>

        {/* Interactive Experience & Training Questions Box */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-[#EAE1D5] p-6 sm:p-8 md:p-10 shadow-warm-md space-y-6 sm:space-y-8">
          <div className="space-y-5 sm:space-y-6">
            {/* Question 1: Experience */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#EAE1D5]/70">
              <div className="space-y-1 max-w-xl">
                <span className="text-xs font-bold uppercase tracking-wide text-[#C8A45D]">Question 1</span>
                <p className="font-heading font-semibold text-sm sm:text-base text-[#3A1D1D]">
                  Do you already have hands-on experience in confinement, mother or newborn care?
                </p>
              </div>

              {/* Yes / No Controls */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setHasExperience(true)}
                  aria-pressed={hasExperience === true}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    hasExperience === true
                      ? 'bg-[#7B1131] text-white shadow-md ring-2 ring-[#7B1131]/20 scale-105'
                      : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
                  }`}
                >
                  {hasExperience === true && <Check className="w-3.5 h-3.5 text-[#E8C574]" />}
                  <span>Yes</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHasExperience(false)}
                  aria-pressed={hasExperience === false}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    hasExperience === false
                      ? 'bg-[#7B1131] text-white shadow-md ring-2 ring-[#7B1131]/20 scale-105'
                      : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
                  }`}
                >
                  {hasExperience === false && <Check className="w-3.5 h-3.5 text-[#E8C574]" />}
                  <span>No</span>
                </button>
              </div>
            </div>

            {/* Question 2: Training */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#EAE1D5]/70">
              <div className="space-y-1 max-w-xl">
                <span className="text-xs font-bold uppercase tracking-wide text-[#C8A45D]">Question 2</span>
                <p className="font-heading font-semibold text-sm sm:text-base text-[#3A1D1D]">
                  Have you completed any relevant confinement or mother and baby care training?
                </p>
              </div>

              {/* Yes / No Controls */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setHasTraining(true)}
                  aria-pressed={hasTraining === true}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    hasTraining === true
                      ? 'bg-[#7B1131] text-white shadow-md ring-2 ring-[#7B1131]/20 scale-105'
                      : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
                  }`}
                >
                  {hasTraining === true && <Check className="w-3.5 h-3.5 text-[#E8C574]" />}
                  <span>Yes</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHasTraining(false)}
                  aria-pressed={hasTraining === false}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                    hasTraining === false
                      ? 'bg-[#7B1131] text-white shadow-md ring-2 ring-[#7B1131]/20 scale-105'
                      : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
                  }`}
                >
                  {hasTraining === false && <Check className="w-3.5 h-3.5 text-[#E8C574]" />}
                  <span>No</span>
                </button>
              </div>
            </div>
          </div>

          {/* Dynamically Recommended Pathway Result Spotlight */}
          <div className="pt-2 border-t border-[#EAE1D5]">
            <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#FFFDF9] via-[#FAF6EE] to-[#F5ECE1] border-2 border-[#7B1131] shadow-warm-lg ring-4 ring-[#7B1131]/10 space-y-6">
              
              <div className="space-y-2">
                <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-extrabold text-[#3A1D1D]">
                  {recommendedPathway.subtitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#7B1131] font-semibold">
                  {recommendedPathway.tagline}
                </p>
                <p className="text-xs sm:text-sm text-[#5C4547] leading-relaxed max-w-3xl pt-1">
                  {recommendedPathway.summary}
                </p>
              </div>

              {/* Key Benefits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#EAE1D5]/80">
                {recommendedPathway.keyBenefits.map((benefit, i) => (
                  <div key={i} className="flex items-start space-x-2 text-xs text-[#3A1D1D]">
                    <CheckCircle2 className="w-4 h-4 text-[#C8A45D] shrink-0 mt-0.5" />
                    <span className="leading-snug">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#EAE1D5]/80 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => handleSelectPathway(recommendedPathway.id)}
                  className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-bold text-xs sm:text-sm shadow-warm-sm transition-all flex items-center space-x-2 cursor-pointer hover:scale-[1.02]"
                >
                  <span>Apply for this Pathway</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>

                {recommendedPathway.courseId && (
                  <Link
                    href={
                      recommendedPathway.courseId === 'course-foundation'
                        ? '/careers/foundation-confinement-care'
                        : '/careers/practical-confinement-care'
                    }
                    className="px-6 py-3 rounded-full bg-white hover:bg-[#FAF6EE] text-[#7B1131] font-semibold text-xs sm:text-sm border border-[#7B1131]/30 transition-all flex items-center space-x-2 cursor-pointer"
                  >
                    <span>View Curriculum</span>
                  </Link>
                )}
              </div>

            </div>
          </div>
        </div>

        {/* 4 Pathway Cards Overview Grid */}
        <div className="space-y-5 pt-4">
          <div className="text-center space-y-1">
            <h4 className="font-heading font-bold text-lg sm:text-xl text-[#3A1D1D]">
              All Available Career &amp; Training Pathways
            </h4>
            <p className="text-xs sm:text-sm text-[#6E5652]">
              Select any pathway below to view details and apply directly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {caregiverPathwaysList.map((path) => {
              const isRecommended = path.id === recommendedPathwayId;
              const isSelected = selectedPathwayId === path.id;

              return (
                <div
                  key={path.id}
                  onClick={() => handleSelectPathway(path.id)}
                  className={`rounded-3xl border p-6 flex flex-col justify-between shadow-warm-sm cursor-pointer transition-all duration-300 hover:-translate-y-1 relative ${
                    isRecommended
                      ? 'bg-white border-2 border-[#7B1131] ring-2 ring-[#7B1131]/20 shadow-warm-md'
                      : isSelected
                      ? 'bg-cream-light border-maroon ring-2 ring-maroon/20'
                      : 'bg-cream-light border-[#EAE1D5] hover:border-gold/80'
                  }`}
                >
                  <div className="space-y-3.5">
                    <div>
                      <h3 className="font-heading font-bold text-base sm:text-lg text-brown leading-snug">
                        {path.subtitle}
                      </h3>
                      <div className="text-xs font-semibold text-maroon mt-0.5">
                        {path.title}
                      </div>
                    </div>

                    <p className="text-xs text-brown-muted leading-relaxed">
                      {path.targetAudience}
                    </p>

                    {/* Benefits */}
                    <div className="space-y-1.5 pt-3 border-t border-cream-border text-xs text-brown">
                      {path.keyBenefits.slice(0, 2).map((ben, i) => (
                        <div key={i} className="flex items-start space-x-1.5 text-brown-muted">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-dark shrink-0 mt-0.5" />
                          <span className="line-clamp-2 text-[11px]">{ben}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-cream-border mt-4">
                    <button
                      type="button"
                      className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors ${
                        isRecommended
                          ? 'bg-maroon text-cream-light shadow-sm'
                          : 'bg-cream text-brown border border-cream-border hover:bg-cream-dark'
                      }`}
                    >
                      <span>{isRecommended ? 'Recommended Track' : 'Select Track & Apply'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Explore SEYOL In-House Training (Single Large Premium Course Card) */}
      <section id="training-courses" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-cream-dark/30 border-y border-cream-border">
        <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold text-[#3A1D1D] leading-[1.18]">
              Explore SEYOL In-House{' '}
              <span
                className="italic font-serif text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Training
              </span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
              A comprehensive, practical training programme designed to equip caregivers and confinement nannies with essential newborn care, mother care and professional caregiving skills for the confinement period.
            </p>
          </div>

          {/* Single Large Premium-Looking Course Card */}
          <div className="bg-[#FAF6EE] rounded-3xl border-2 border-[#EAE1D5] p-6 sm:p-10 lg:p-12 shadow-warm-lg space-y-8 sm:space-y-10 relative overflow-hidden">
            
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#7B1131] via-[#C8A45D] to-[#7B1131]" />

            {/* Course Title & Overview */}
            <div className="space-y-4">
              <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
                Indian Caregiver (Confinement Nanny) Course
              </h3>

              <p className="text-sm sm:text-base md:text-lg text-[#5C4547] leading-relaxed max-w-4xl font-normal">
                A comprehensive, practical training programme designed to equip caregivers and confinement nannies with essential newborn care, mother care and professional caregiving skills for the confinement period.
              </p>
            </div>

            {/* Course Highlights (Visual Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2">
              <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-[#EAE1D5] shadow-xs">
                <div className="p-3 rounded-xl bg-[#FAF0EB] text-[#7B1131] border border-[#EAC8D2] shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D]">
                    Hybrid Training Model
                  </div>
                  <div className="text-xs sm:text-sm text-[#6E5652] leading-snug">
                    Combines structured theory with supervised hands-on practical demonstrations and assessments.
                  </div>
                </div>
              </div>

              <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-[#EAE1D5] shadow-xs">
                <div className="p-3 rounded-xl bg-[#FAF0EB] text-[#7B1131] border border-[#EAC8D2] shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D]">
                    12 Hours of Learning
                  </div>
                  <div className="text-xs sm:text-sm text-[#6E5652] leading-snug">
                    Intensive, structured curriculum covering neonatal handling, mother recovery, and household boundaries.
                  </div>
                </div>
              </div>
            </div>

            {/* Topics Covered (6 Topics Clean Grid) */}
            <div className="space-y-5 pt-6 border-t border-[#EAE1D5]">
              <div className="space-y-1">
                <h4 className="font-heading font-bold text-lg sm:text-xl text-[#3A1D1D]">
                  Topics Covered
                </h4>
                <p className="text-xs sm:text-sm text-[#6E5652]">
                  Six essential modules providing complete foundation and practical mastery for the confinement period.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {COURSE_TOPICS.map((topic) => (
                  <div
                    key={topic.number}
                    className="p-5 rounded-2xl bg-white border border-[#EAE1D5] hover:border-[#7B1131]/40 transition-colors shadow-xs flex flex-col justify-between space-y-2.5"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-heading font-extrabold text-sm text-[#C8A45D]">
                          {topic.number}
                        </span>
                      </div>
                      <h5 className="font-heading font-bold text-base text-[#3A1D1D] leading-snug">
                        {topic.title}
                      </h5>
                    </div>
                    <p className="text-xs sm:text-[12.5px] text-[#6E5652] leading-relaxed">
                      {topic.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Card Footer & Action Button */}
            <div className="pt-6 border-t border-[#EAE1D5] flex items-center justify-center sm:justify-end">
              <Link
                href="/careers/foundation-confinement-care"
                className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-bold text-xs sm:text-sm shadow-warm-md hover:scale-[1.02] transition-all flex items-center justify-center space-x-2 cursor-pointer shrink-0"
              >
                <span>Explore Full Course</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* SEYOL Training Sections: The SEYOL Training Pathway & What You Can Learn */}
      <SeyolTrainingSections />

      {/* 4. Not Sure Where to Start? Callout Section */}
      <section className="py-8 md:py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        <div className="bg-[#651F32] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-warm-md space-y-5">
          <div className="space-y-2">
            <h2 className="font-sans text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight">
              Not sure where to start?
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-[#EAD7D0] leading-relaxed max-w-3xl">
              Choose a pathway based on your existing certification and hands-on experience. SEYOL can review your background and guide you towards a suitable next step.
            </p>
          </div>

          <div>
            <a
              href="#choose-path"
              className="w-full py-3.5 sm:py-4 px-6 rounded-full bg-[#ECECEC] hover:bg-white text-[#333333] font-medium text-xs sm:text-sm md:text-base flex items-center justify-center space-x-2 transition-all shadow-xs hover:shadow-md cursor-pointer"
            >
              <span>Find Your Pathway</span>
              <ArrowRight className="w-4 h-4 text-[#333333]" />
            </a>
          </div>
        </div>
      </section>

      {/* 6. What SEYOL Looks For Section */}
      <WhatSEYOLLooksFor />

      {/* 7. What Makes SEYOL Careers & Training Different (Homepage 6-Block Format) */}
      <SeyolCareersDifferent />

      {/* 8. How the Process Works (Service/Class Page 11-Step Format) */}
      <HowTheProcessWorks />

      {/* 9. Apply to Join SEYOL (2-Box Contact Form Section) */}
      <div ref={applySectionRef} id="apply-wizard">
        <ApplyToJoinSeyol initialPathwayId={selectedPathwayId} />
      </div>

      {/* 10. Quick Answers Before You Apply (Service/Class FAQ Format) */}
      <CaregiverFaqSection />

      {/* 11. Need Guidance? SEYOL Will Guide You. */}
      <SeyolGuidanceForm />

      {/* 12. Stay Connected with SEYOL & Resources */}
      <StayConnectedResources />
    </div>
  );
}
