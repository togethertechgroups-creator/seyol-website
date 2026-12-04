'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { JourneyStage, ClassWorkshop } from '../../types';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';
import { useCmsContent } from '../../context/CmsDynamicContext';

export interface SeyolClassItem {
  id: string;
  slug: string;
  title: string;
  type: 'class' | 'package';
  badge: string;
  whoItIsFor: string;
  duration: string;
  mode: string;
  modeShort: string;
  highlights: string[];
  image: string;
  pricing: number;
  currency: string;
  priceNote: string;
  stages: string[];
}

export const ALL_SEYOL_CLASSES_AND_PACKAGES: SeyolClassItem[] = [
  {
    id: 'class-baby-massage',
    slug: 'traditional-baby-massage-and-bath-workshop',
    title: 'Traditional Baby Massage & Bath Class',
    type: 'class',
    badge: 'Hands-On Workshop',
    whoItIsFor: 'Expectant parents in 3rd trimester and parents with newborns aged 0–6 months. Both parents are welcomed together.',
    duration: '2.5 Hours',
    mode: 'In-Person Studio (Chennai) & Live Interactive Online',
    modeShort: 'Studio & Online',
    highlights: [
      'Traditional Indian infant massage strokes & neuro-developmental bonding',
      'Specialized colic, gas, and reflux soothing routines (I Love U & bicycle strokes)',
      'Safe warm bath hold, water temperature check & herbal wash powders',
      'Hands-on practice with weighted anatomical simulation dolls'
    ],
    image: '/images/training-infant-massage.jpg',
    pricing: 1800,
    currency: 'INR',
    priceNote: 'Couple Pass',
    stages: ['newborn', 'postpartum', 'pregnancy']
  },
  {
    id: 'class-newborn-care',
    slug: 'newborn-care-essentials-for-modern-parents',
    title: 'Newborn Care Class for New Parents',
    type: 'class',
    badge: 'Essential Masterclass',
    whoItIsFor: 'First-time and expectant parents preparing for day-to-day newborn routines, soothing, sleep, and hygiene.',
    duration: '2.0 Hours',
    mode: 'Live Interactive Online (Zoom HD)',
    modeShort: 'Live Online',
    highlights: [
      'Decoding the 5 primary newborn hunger, tiredness, and crying cues',
      'Paediatric safe sleep practices, room temperature & safe swaddling',
      'Effective burping mechanics, diapering & umbilical cord stump hygiene',
      'Establishing gentle day/night conditioning and daily rhythm'
    ],
    image: '/images/training-newborn-care.jpg',
    pricing: 1500,
    currency: 'INR',
    priceNote: 'Couple Pass',
    stages: ['pregnancy', 'newborn']
  },
  {
    id: 'class-postpartum-prep',
    slug: 'postpartum-and-confinement-preparation',
    title: 'Postpartum & Confinement Preparation Class',
    type: 'class',
    badge: 'Recovery Workshop',
    whoItIsFor: 'Expectant mothers and partners preparing for 4th trimester recovery, maternal confinement rituals, and healing nutrition.',
    duration: '2.5 Hours',
    mode: 'Live Interactive Online & Studio',
    modeShort: 'Studio & Online',
    highlights: [
      'Sacred 40-day postpartum healing roadmap and fourth trimester expectations',
      'Traditional South Indian belly binding (Bengkung/cotton wrap) technique',
      'Herbal water preparation, sitz baths, and pelvic floor restoration',
      'Emotional recovery, postpartum mood wellness & confinement meal planning'
    ],
    image: '/images/preparing-postpartum.jpg',
    pricing: 1800,
    currency: 'INR',
    priceNote: 'Couple Pass',
    stages: ['pregnancy', 'postpartum']
  },
  {
    id: 'class-birth-prep',
    slug: 'preparing-for-birth-with-seyol',
    title: 'Birth Preparation Class',
    type: 'class',
    badge: 'Childbirth Masterclass',
    whoItIsFor: 'Pregnant women in 2nd or 3rd trimester and their birth partners wanting physiological birth mechanics and labour comfort.',
    duration: '3.0 Hours',
    mode: 'Live Interactive Online & Studio',
    modeShort: 'Studio & Online',
    highlights: [
      'Physiological birth mechanics, hormonal cascade & labour stages',
      'Active pain-coping: rhythmic breathing, vocal toning & movement',
      'Hands-on partner counter-pressure, hip squeezes & birth positions',
      'Hospital bag sanctuary packing, birth preferences & informed consent'
    ],
    image: '/images/training-maternity-support.jpg',
    pricing: 2200,
    currency: 'INR',
    priceNote: 'Couple Pass',
    stages: ['pregnancy', 'birth']
  },
  {
    id: 'class-breastfeeding',
    slug: 'breastfeeding-and-bottle-feeding-basics',
    title: 'Breastfeeding & Bottle Feeding Class',
    type: 'class',
    badge: 'Feeding Masterclass',
    whoItIsFor: 'Mothers and partners preparing for pain-free latching, milk supply establishment, pumping, and bottle transition.',
    duration: '2.0 Hours',
    mode: 'Live Interactive Online (Zoom HD)',
    modeShort: 'Live Online',
    highlights: [
      'Biomechanics of a deep, pain-free asymmetrical latch to protect nipples',
      'Colostrum harvesting, establishing milk supply & hunger cluster feeding',
      'Pumping protocols, breast shield flange sizing & safe milk storage',
      'Paced bottle-feeding techniques to prevent flow preference and air intake'
    ],
    image: '/images/preparing-for-baby.jpg',
    pricing: 1500,
    currency: 'INR',
    priceNote: 'Couple Pass',
    stages: ['pregnancy', 'newborn', 'postpartum']
  },
  {
    id: 'class-prenatal-movement',
    slug: 'prenatal-movement-and-pelvic-comfort',
    title: 'Prenatal Movement & Comfort Class',
    type: 'class',
    badge: 'Movement & Comfort',
    whoItIsFor: 'Expectant mothers seeking safe pelvic alignment, gentle yoga stretches, and tension relief for hips and back.',
    duration: '1.5 Hours',
    mode: 'Live Interactive Online (Weekly Cohorts)',
    modeShort: 'Live Online',
    highlights: [
      'Pelvic alignment exercises for optimal foetal positioning (Spinning Babies)',
      'Gentle daily yoga sequences to alleviate lower back and sacroiliac pain',
      'Diaphragmatic breathing and pelvic floor release for labour progression',
      'Doctor-vetted, trimester-safe movements with ergonomic birth ball guidance'
    ],
    image: '/images/during-pregnancy.jpg',
    pricing: 1200,
    currency: 'INR',
    priceNote: 'Per Participant',
    stages: ['pregnancy']
  },
  {
    id: 'class-nutrition',
    slug: 'pregnancy-to-postpartum-traditional-nourishment',
    title: 'Pregnancy & Postpartum Nutrition Class',
    type: 'class',
    badge: 'Culinary Healing',
    whoItIsFor: 'Mothers seeking trimester-wise nutrition, Ayurvedic & Siddha healing foods, galactagogues, and confinement recovery herbs.',
    duration: '2.0 Hours',
    mode: 'Live Interactive Online (Zoom HD)',
    modeShort: 'Live Online',
    highlights: [
      'Culinary principles of warm, easy-to-digest post-delivery foods',
      'Essential galactagogue spices: garlic, fenugreek, cumin & dill seeds',
      'Traditional confinement recipes: Angaya Podi, Poondu Legiyam & soups',
      'Foods to avoid during initial 40 days to protect infant digestion & colic'
    ],
    image: '/images/sey-ingredients.jpg',
    pricing: 1500,
    currency: 'INR',
    priceNote: 'Couple Pass',
    stages: ['pregnancy', 'postpartum']
  },
  {
    id: 'class-family-helper',
    slug: 'partner-and-family-preparation-for-baby',
    title: 'Family & Helper Newborn Care Class',
    type: 'class',
    badge: 'Caregiver Training',
    whoItIsFor: 'Partners, grandparents, extended family, and domestic helpers or nannies learning safe, unified newborn handling.',
    duration: '2.5 Hours',
    mode: 'Live Interactive Online & Studio / In-Home',
    modeShort: 'Studio & Online',
    highlights: [
      'Safe newborn carrying holds, neck support & calm soothing techniques',
      'Hygienic bathing steps, temperature check & umbilical cord stump care',
      'Safe formula preparation, sterilisation standards & paced feeding',
      'Building respectful family communication and mother-focused support'
    ],
    image: '/images/learning-family.jpg',
    pricing: 1800,
    currency: 'INR',
    priceNote: 'Up to 3 Learners',
    stages: ['pregnancy', 'birth', 'postpartum', 'newborn']
  },
  {
    id: 'package-birth-newborn-postpartum',
    slug: 'birth-newborn-care-and-postpartum-preparation-package',
    title: 'Birth, Newborn Care & Postpartum Preparation Package',
    type: 'package',
    badge: 'Foundation Bundle',
    whoItIsFor: 'Expectant couples seeking end-to-end guidance from labour preparation through early postpartum recovery and newborn care.',
    duration: '7.5 Hours (3 Classes)',
    mode: 'Live Online / In-Person Hybrid',
    modeShort: 'Hybrid Bundle',
    highlights: [
      'Includes 3 Core Classes: Birth Preparation, Newborn Care & Postpartum Prep',
      'Physiological birth mechanics, partner counterpressure & breathing tools',
      'Complete newborn soothing, swaddling, bathing & safe sleep framework',
      'Sacred 40-day maternal healing roadmap, belly binding & lifetime recording'
    ],
    image: '/images/sleeping-newborn-heritage.jpg',
    pricing: 4500,
    currency: 'INR',
    priceNote: 'Save 18% • Couple Pass',
    stages: ['pregnancy', 'birth', 'postpartum', 'newborn']
  },
  {
    id: 'package-premium-holistic',
    slug: 'premium-birth-newborn-care-and-postpartum-nutrition-package',
    title: 'Premium Birth, Newborn Care & Postpartum Nutrition Package',
    type: 'package',
    badge: 'All-Inclusive Pass',
    whoItIsFor: 'Families desiring complete holistic care covering birth readiness, newborn handling, maternal confinement, and restorative nutrition.',
    duration: '9.5 Hours (4 Classes)',
    mode: 'Live Online / In-Person Hybrid',
    modeShort: 'Hybrid Bundle',
    highlights: [
      'All-inclusive 4 Masterclasses: Birth, Newborn, Postpartum & Nutrition',
      'Full birth coaching & practical newborn bodywork simulation',
      'Sacred maternal confinement guide & 40-day recipe meal planner',
      '1-on-1 private virtual care plan consultation with lead educator'
    ],
    image: '/images/mum-wellness-bundle.jpg',
    pricing: 5800,
    currency: 'INR',
    priceNote: 'Save 25% • Couple Pass',
    stages: ['pregnancy', 'birth', 'postpartum', 'newborn']
  },
  {
    id: 'package-newborn-massage-bath-feeding',
    slug: 'newborn-care-massage-bath-and-feeding-class-package',
    title: 'Newborn Care, Massage, Bath & Feeding Class Package',
    type: 'package',
    badge: 'Newborn Suite',
    whoItIsFor: 'New parents focused entirely on practical, hands-on day-to-day newborn care, bathing rituals, soothing massage, and feeding.',
    duration: '6.5 Hours (3 Classes)',
    mode: 'Live Online / In-Person Hybrid',
    modeShort: 'Hybrid Bundle',
    highlights: [
      '3 Practical Classes: Infant Massage & Bath, Newborn Care, and Feeding',
      'Traditional colic-relieving massage strokes & safe warm bath holds',
      'Pain-free latch mechanics, paced bottle feeding & milk supply care',
      'Waterproof sequence cards & 100ml SEY cold-pressed baby oil included'
    ],
    image: '/images/baby-massage-bundle.jpg',
    pricing: 4200,
    currency: 'INR',
    priceNote: 'Save 15% • Couple Pass',
    stages: ['pregnancy', 'newborn', 'postpartum']
  }
];

interface ClassFinderProps {
  externalStageFilter?: JourneyStage;
  onBookClass?: (cls: ClassWorkshop) => void;
}

export const ClassFinder: React.FC<ClassFinderProps> = () => {
  const { openEnquiry } = useQuickEnquiry();
  const { classesExploreData } = useCmsContent();
  const classList = classesExploreData?.classes ?? ALL_SEYOL_CLASSES_AND_PACKAGES;

  return (
    <div className="w-full space-y-8 font-sans">
      {classList.length === 0 ? (
        <div className="text-center py-12 px-6 bg-white rounded-2xl border border-[#EAE1D5] text-sm text-[#5C504D]">
          No classes are currently listed. Please check back soon or reach out for personalised guidance.
        </div>
      ) : (
      /* ── Cards Grid (Matching the attached image reference layout) ── */
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {classList.map((item) => {
          const isPackage = item.type === 'package';
          const detailHref = `/classes/${item.slug || item.id}`;
          const imageSrc = item.image || '/images/training-maternity-support.jpg';
          const highlights = (item.highlights || []).filter((h) => h.trim().length > 0);
          const numericPrice = Number(item.pricing) || 0;

          return (
            <div
              key={item.id}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#EAE1D5] shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_36px_rgba(58,29,29,0.11)] transition-all duration-300 flex flex-col h-full overflow-hidden group"
              >
                {/* ── Top Photo with Tag Badge ── */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#FAF6EE] shrink-0">
                  <Image
                    src={imageSrc}
                    alt={item.title || 'SEYOL Class'}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  
                  {/* Subtle vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />

                  {/* Pricing Badge (Top Right) */}
                  <div className="absolute top-3.5 right-3.5 z-10">
                    <span className="inline-flex items-center text-[11px] font-extrabold text-[#2D2422] bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md border border-[#EAE1D5] shadow-2xs">
                      ₹{numericPrice.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* ── Card Content Body ── */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  
                  {/* Class Name */}
                  <Link href={detailHref} className="block group/title mb-2.5">
                    <h3 className="font-heading font-extrabold text-lg sm:text-[19px] text-[#2D2422] group-hover/title:text-[#7B1131] transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </Link>

                  {/* Who it is for */}
                  <div className="mb-4">
                    <p className="font-sans text-xs sm:text-[13px] text-[#5C504D] leading-relaxed">
                      <span className="font-bold text-[#2D2422]">Who it&apos;s for: </span>
                      {item.whoItIsFor}
                    </p>
                  </div>

                  {/* Bullet Highlights with Warm Gold Checkmarks (Matching reference image) */}
                  <ul className="space-y-1.5 mb-5 flex-1">
                    {highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start text-xs sm:text-[12.5px] text-[#4A3E3D] leading-snug">
                        <span className="text-[#B7791F] font-bold mr-2 text-sm leading-none shrink-0 mt-0.5">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* ── Footer: Duration / Mode & Explore Button ── */}
                  <div className="pt-4 border-t border-[#F0E8DE] flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-auto">
                    
                    {/* Duration / Mode */}
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#8A7B78]">
                        Duration &amp; Mode
                      </div>
                      <div className="text-xs sm:text-[12.5px] font-bold text-[#2D2422]">
                        {item.duration} • <span className="text-[#7B1131]">{item.modeShort}</span>
                      </div>
                    </div>

                    {/* Explore Class / Package Button */}
                    <Link
                      href={detailHref}
                      className="px-4 py-2.5 rounded-xl bg-[#7B1131] hover:bg-[#600D26] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer hover:scale-[1.02] active:scale-[0.98] shrink-0"
                    >
                      <span>{isPackage ? 'Explore Package' : 'Explore Class'}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F9DF88]" />
                    </Link>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default ClassFinder;