'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export type StageId = 
  | 'planning' 
  | 'pregnant' 
  | 'birth' 
  | 'delivered' 
  | 'caregiver';

interface StageCardData {
  id: StageId;
  stepNumber: string;
  title: string;
  subtitle: string;
  image: string;
  badge: string;
}

interface StageItem {
  title: string;
  desc: string;
  href: string;
  ctaText: string;
}

interface RecommendationPath {
  stageName: string;
  headline: string;
  summary: string;
  items: StageItem[];
}

const STAGES: StageCardData[] = [
  {
    id: 'planning',
    stepNumber: '01',
    title: 'Planning for Pregnancy',
    subtitle: 'Preconception Support, Wellbeing & Preparation',
    image: '/assets4/preconception-support.jpeg',
    badge: 'Preconception',
  },
  {
    id: 'pregnant',
    stepNumber: '02',
    title: 'Currently Pregnant',
    subtitle: 'Pregnancy Care, Classes & Prenatal Support',
    image: '/assets4/prenatal-massage.jpg',
    badge: 'Pregnancy',
  },
  {
    id: 'birth',
    stepNumber: '03',
    title: 'Preparing for Birth',
    subtitle: 'Birth Preparation, Doula Support & Partner Guidance',
    image: '/assets4/birth-doula-support.jpg',
    badge: 'Birth Prep',
  },
  {
    id: 'delivered',
    stepNumber: '04',
    title: 'Already Delivered',
    subtitle: 'Postpartum Recovery, Newborn Care & Feeding Support',
    image: '/assets4/postpartum-massage-wrap.jpg',
    badge: 'Postpartum',
  },
  {
    id: 'caregiver',
    stepNumber: '05',
    title: 'Become a SEYOL Caregiver',
    subtitle: 'Caregiver Training, Certification & Career Opportunities',
    image: '/assets4/careers_training_hero.jpg',
    badge: 'Care Careers',
  },
];

const RECOMMENDATIONS: Record<StageId, RecommendationPath> = {
  planning: {
    stageName: 'Planning for Pregnancy',
    headline: 'Planning for Pregnancy',
    summary: 'Personalised support to help you prepare for pregnancy through cycle awareness, lifestyle guidance and traditional women’s wellness practices.',
    items: [
      {
        title: 'Preconception Support',
        desc: 'Personalised support to help you prepare for pregnancy through cycle awareness, lifestyle guidance and traditional women’s wellness practices.',
        href: '/services/preconception-support',
        ctaText: 'Explore Preconception Support',
      },
    ],
  },
  pregnant: {
    stageName: 'Currently Pregnant',
    headline: 'Currently Pregnant',
    summary: 'Alleviate lumbar strain, sciatic ache, and fluid retention while preparing your body and mind for birth through evidence-informed prenatal care.',
    items: [
      {
        title: 'Prenatal Massage',
        desc: 'Soothing massage for the second and third trimester to help ease pregnancy-related tension and support everyday comfort.',
        href: '/services/prenatal-massage-therapy',
        ctaText: 'View Prenatal Massage',
      },
      {
        title: 'Newborn Care Class for New Parents',
        desc: 'A practical class covering soothing, swaddling, bathing, diapering and everyday baby-care routines.',
        href: '/classes/newborn-care-essentials-for-modern-parents',
        ctaText: 'Explore Class',
      },
      {
        title: 'Traditional Baby Massage & Bath Class',
        desc: 'Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.',
        href: '/classes/traditional-baby-massage-and-bath-workshop',
        ctaText: 'View Class',
      },
      {
        title: 'Postpartum & Confinement Preparation Class',
        desc: 'Learn how to prepare for postpartum recovery, traditional mother care, confinement routines, nutrition, rest and everyday recovery support.',
        href: '/classes/postpartum-and-confinement-preparation',
        ctaText: 'Explore Class',
      },
      {
        title: 'Breastfeeding & Bottle Feeding Class',
        desc: 'Learn breast preparation, latching techniques, breastfeeding and bottle-feeding positions, bottle types, sterilisation and feeding demonstrations.',
        href: '/classes/breastfeeding-and-bottle-feeding-basics',
        ctaText: 'Explore Class',
      },
      {
        title: 'Prenatal Movement & Comfort Class',
        desc: 'Learn prenatal yoga, pregnancy-safe exercises, breathing and relaxation, birth-ball movements and positioning techniques for comfort.',
        href: '/classes/prenatal-movement-and-pelvic-comfort',
        ctaText: 'Explore Class',
      },
      {
        title: 'Pregnancy & Postpartum Nutrition Class',
        desc: 'Learn nutrition for pregnancy and postpartum recovery, including balanced meals, traditional ingredients and everyday food planning tips.',
        href: '/classes/pregnancy-to-postpartum-traditional-nourishment',
        ctaText: 'Explore Workshop',
      },
      {
        title: 'Family & Helper Newborn Care Class',
        desc: 'Newborn care training for family members and helpers, covering safe handling, swaddling, burping, soothing and everyday baby-care routines.',
        href: '/classes/partner-and-family-preparation-for-baby',
        ctaText: 'Explore Class',
      },
      {
        title: 'Baby Care Essentials Bundle',
        desc: 'A complete baby-care bundle featuring massage oils, bath powder, sambirani care, tummy roll-on and traditional baby kajal for everyday routines.',
        href: '/products',
        ctaText: 'Shop Bundle',
      },
      {
        title: 'Pregnancy Comfort & Movement Bundle',
        desc: 'A collection of guides covering prenatal massage safety, pregnancy-safe movement, partner massage, breathing, birth-ball exercises and pelvic floor routines.',
        href: '/resources/pregnancy-comfort-and-movement-bundle',
        ctaText: 'Explore Bundle',
      },
    ],
  },
  birth: {
    stageName: 'Preparing for Birth',
    headline: 'Preparing for Birth',
    summary: 'Enter your birthing room with calmness, physiological mastery, and continuous advocate support tailored to your birth sanctuary.',
    items: [
      {
        title: 'Birth Doula Support',
        desc: 'Personalised support before, during and after birth, including comfort measures, partner support and continuous labour presence.',
        href: '/services/birth-doula-support',
        ctaText: 'View Birth Doula Support',
      },
      {
        title: 'Birth Preparation Class',
        desc: 'Learn about labour stages, birth options, partner support, comfort techniques, hospital preparation and practical ways to prepare for birth.',
        href: '/classes/preparing-for-birth-with-seyol',
        ctaText: 'Explore Class',
      },
    ],
  },
  delivered: {
    stageName: 'Already Delivered',
    headline: 'Already Delivered',
    summary: 'Honour the sacred fourth trimester with traditional belly binding (Kattu), hot herbal bath fomentation, and expert infant bodywork.',
    items: [
      {
        title: 'Signature Infant Massage & Bath',
        desc: 'Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.',
        href: '/services/infant-massage-and-bath',
        ctaText: 'View Service',
      },
      {
        title: 'Postpartum Massage & Wrap',
        desc: 'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
        href: '/services/postpartum-massage-and-wrap',
        ctaText: 'View Postpartum Packages',
      },
      {
        title: 'Stay-In Confinement Nanny Support',
        desc: 'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
        href: '/services/stay-in-confinement-nanny-support',
        ctaText: 'View Service',
      },
      {
        title: 'Lactation & Feeding Support',
        desc: 'Personalised breastfeeding support covering latch, feeding positions, pumping, milk storage and common feeding concerns.',
        href: '/services/lactation-and-breastfeeding-support',
        ctaText: 'View Service',
      },
      {
        title: 'Mother & Baby Combo Packages',
        desc: 'In-home postpartum massage and wrap for the mother, paired with traditional baby massage and bathing for the newborn.',
        href: '/services/mother-and-baby-combo-packages',
        ctaText: 'View Combo Packages',
      },
      {
        title: 'Hourly Newborn Support',
        desc: 'Flexible newborn care by the hour to support recovering parents.',
        href: '/services/hourly-newborn-support',
        ctaText: 'View Service',
      },
      {
        title: 'Traditional Baby Massage & Bath Class',
        desc: 'Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.',
        href: '/classes/traditional-baby-massage-and-bath-workshop',
        ctaText: 'View Class',
      },
      {
        title: 'Breastfeeding & Bottle Feeding Class',
        desc: 'Learn breast preparation, latching techniques, breastfeeding and bottle-feeding positions, bottle types, sterilisation and feeding demonstrations.',
        href: '/classes/breastfeeding-and-bottle-feeding-basics',
        ctaText: 'Explore Class',
      },
      {
        title: 'Family & Helper Newborn Care Class',
        desc: 'Newborn care training for family members and helpers, covering safe handling, swaddling, burping, soothing and everyday baby-care routines.',
        href: '/classes/partner-and-family-preparation-for-baby',
        ctaText: 'Explore Class',
      },
      {
        title: 'Newborn Care Starter Bundle',
        desc: 'A collection of newborn-care guides covering the first 30 days, diaper and cord care, safe swaddling, soothing, feeding and sleep tracking.',
        href: '/resources/newborn-care-starter-bundle',
        ctaText: 'Explore Bundle',
      },
      {
        title: 'Baby Massage & Bath Bundle',
        desc: 'A collection of guides covering traditional Indian baby massage, daily massage routines, baby-safe oils, bathing techniques, bath safety and preparation.',
        href: '/resources/baby-massage-and-bath-bundle',
        ctaText: 'Explore Bundle',
      },
      {
        title: 'Postpartum Recovery & Confinement Bundle',
        desc: 'A collection of resources covering postpartum recovery, massage, self-care, abdominal binding, confinement meals, traditional recipes and breastfeeding nutrition.',
        href: '/resources/postpartum-recovery-and-confinement-bundle',
        ctaText: 'Explore Bundle',
      },
    ],
  },
  caregiver: {
    stageName: 'Become a SEYOL Caregiver',
    headline: 'Become a SEYOL Caregiver',
    summary: '',
    items: [
      {
        title: 'Careers & Training',
        desc: 'Practical mother and baby care training, skill development and assessment pathways for caregivers interested in future opportunities with SEYOL.',
        href: '/careers',
        ctaText: 'Explore Careers & Training',
      },
    ],
  },
};

export const WhereAreYouRightNow: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<StageId | null>(null);
  const recommendationsRef = useRef<HTMLDivElement>(null);

  const handleSelectStage = (id: StageId) => {
    setSelectedStage(id);

    // Smoothly scroll down to the recommendations container once opened
    setTimeout(() => {
      recommendationsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 100);
  };

  const activeRecommendation = selectedStage ? RECOMMENDATIONS[selectedStage] : null;

  return (
    <section id="where-are-you" className="w-full py-12 sm:py-16 px-3 sm:px-6 lg:px-8 max-w-7xl mx-auto scroll-mt-20">
      
      {/* ── Section Header ── */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-3">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
          Where Are You{' '}
          <span
            className="italic font-serif"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Right Now?
          </span>
        </h2>

        <p className="text-sm sm:text-base text-cream-light/90 font-sans max-w-2xl mx-auto leading-relaxed">
          Tap a card to see the SEYOL options that fit your needs right now.
        </p>
      </div>

      {/* ── 5 Stage Image-Based Cards Grid (Uniform Dimensions & Baseline Alignment) ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 items-stretch">
        {STAGES.map((stage) => {
          const isSelected = selectedStage === stage.id;

          return (
            <button
              key={stage.id}
              onClick={() => handleSelectStage(stage.id)}
              style={{ position: 'relative', overflow: 'hidden' }}
              className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden aspect-[3/4] min-h-[300px] sm:min-h-[330px] lg:min-h-[350px] w-full text-left transition-all duration-200 flex flex-col justify-end p-4 sm:p-5 cursor-pointer shadow-warm-lg ${
                isSelected
                  ? 'border-2 border-white ring-2 ring-white/60 shadow-[0_20px_45px_rgba(0,0,0,0.45)] z-10'
                  : 'border-2 border-white/20 hover:border-white/60 opacity-90 hover:opacity-100 z-0'
              }`}
            >
              {/* Background High-Quality Image */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={stage.image}
                  alt={stage.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                {/* Multi-stop High-Contrast Gradient Overlay for Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10 z-[1]" />
              </div>

              {/* Selected Badge (Text only, absolutely positioned so it never affects layout) */}
              {isSelected && (
                <div className="absolute top-3.5 right-3.5 z-10">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#7B1131] text-white text-[10.5px] font-heading font-bold border border-white/40 shadow-xs">
                    Selected
                  </span>
                </div>
              )}

              {/* Card Bottom: Typography & Summary (Consistent Vertical Alignment) */}
              <div className="relative z-10 w-full flex flex-col justify-end">
                <h3 className="font-heading text-lg sm:text-[18px] lg:text-[17px] xl:text-[18px] font-extrabold text-white leading-snug drop-shadow-md min-h-[44px] flex items-end">
                  {stage.title}
                </h3>

                <p className="text-xs text-cream-light/85 leading-snug line-clamp-2 pt-1.5 min-h-[36px]">
                  {stage.subtitle}
                </p>

                <div className="pt-3 text-[11px] font-bold text-white group-hover:text-gold-light transition-colors">
                  <span>View Care Path</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Dynamic Suggested Care Path Recommendations Section (Opens upon tapping any stage) ── */}
      {selectedStage && activeRecommendation && (
        <div
          ref={recommendationsRef}
          id="care-path-recommendations"
          className="mt-12 sm:mt-16 scroll-mt-24 animate-fadeIn"
        >
          <div className="bg-[#FAF6EE] rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#E8DFD0] shadow-warm-xl text-neutral-900 space-y-8">
            
            {/* Header */}
            <div className="space-y-1.5 pb-6 border-b border-[#E8DFD0]">
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#7B1131] tracking-tight">
                {activeRecommendation.headline}
              </h3>
              {activeRecommendation.summary && (
                <p className="text-xs sm:text-sm text-neutral-700 max-w-2xl leading-relaxed">
                  {activeRecommendation.summary}
                </p>
              )}
            </div>

            {/* Journey Stage Recommendations Grid */}
            <div
              className={`grid grid-cols-1 ${
                activeRecommendation.items.length === 1
                  ? 'max-w-md mx-auto sm:max-w-lg'
                  : activeRecommendation.items.length === 2
                    ? 'sm:grid-cols-2 max-w-3xl mx-auto'
                    : 'sm:grid-cols-2 lg:grid-cols-3'
              } gap-5`}
            >
              {activeRecommendation.items.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E8DFD0] flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow"
                >
                  <div className="space-y-2.5">
                    <h4 className="font-heading text-lg font-bold text-neutral-900 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-5">
                    <Link
                      href={item.href}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#FAF6EE] hover:bg-[#7B1131] text-[#7B1131] hover:text-white font-heading font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer"
                    >
                      <span>{item.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default WhereAreYouRightNow;

