'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface StageClassItem {
  title: string;
  description: string;
  href: string;
}

interface LearningStageCard {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  objectPosition?: string;
  classes: StageClassItem[];
}

const CLASS_META: Record<string, StageClassItem> = {
  'Birth Preparation Class': {
    title: 'Birth Preparation Class',
    description:
      'Expectant mothers and their birth partners looking to prepare physically, mentally and practically for labour and childbirth.',
    href: '/classes/preparing-for-birth-with-seyol',
  },
  'Prenatal Movement & Comfort Class': {
    title: 'Prenatal Movement & Comfort Class',
    description:
      'Expectant mothers looking to stay active, manage pregnancy discomforts and improve their physical well-being through movement.',
    href: '/classes/prenatal-movement-and-pelvic-comfort',
  },
  'Pregnancy & Postpartum Nutrition Class': {
    title: 'Pregnancy & Postpartum Nutrition Class',
    description:
      'Expectant mothers, new mothers and family members looking to understand nutritional needs during pregnancy and postpartum recovery.',
    href: '/classes/pregnancy-to-postpartum-traditional-nourishment',
  },
  'Breastfeeding & Bottle Feeding Class': {
    title: 'Breastfeeding & Bottle Feeding Class',
    description:
      'Expectant and new parents looking to understand different feeding methods and establish a feeding routine that works for their family.',
    href: '/classes/breastfeeding-and-bottle-feeding-basics',
  },
  'Newborn Care Class for New Parents': {
    title: 'Newborn Care Class for New Parents',
    description:
      "Expectant and new parents looking to develop hands-on skills and confidence in managing their newborn's everyday care.",
    href: '/classes/newborn-care-essentials-for-modern-parents',
  },
  'Traditional Baby Massage & Bath Class': {
    title: 'Traditional Baby Massage & Bath Class',
    description:
      'Expectant and new parents, family members and caregivers looking to learn traditional Indian baby massage and bathing techniques.',
    href: '/classes/traditional-baby-massage-and-bath-workshop',
  },
  'Postpartum & Confinement Preparation Class': {
    title: 'Postpartum & Confinement Preparation Class',
    description:
      'Expectant and new mothers looking to understand postpartum recovery, traditional Indian confinement practices and maternal care routines.',
    href: '/classes/postpartum-and-confinement-preparation',
  },
  'Family & Helper Newborn Care Class': {
    title: 'Family & Helper Newborn Care Class',
    description:
      'Family members, grandparents and domestic helpers preparing to support or currently supporting a mother and her baby.',
    href: '/classes/partner-and-family-preparation-for-baby',
  },
};

const LEARNING_STAGE_CARDS: LearningStageCard[] = [
  {
    id: 'during-pregnancy',
    title: 'During Pregnancy',
    subtitle: 'Prepare for a confident pregnancy and birth',
    image: '/images/during-pregnancy.jpg',
    objectPosition: 'center 25%',
    classes: [
      CLASS_META['Birth Preparation Class'],
      CLASS_META['Prenatal Movement & Comfort Class'],
      CLASS_META['Pregnancy & Postpartum Nutrition Class'],
      CLASS_META['Breastfeeding & Bottle Feeding Class'],
    ],
  },
  {
    id: 'preparing-for-baby',
    title: 'Preparing for Baby',
    subtitle: 'Learn everything you need before baby arrives',
    image: '/images/preparing-for-baby.jpg',
    objectPosition: 'center 25%',
    classes: [
      CLASS_META['Newborn Care Class for New Parents'],
      CLASS_META['Traditional Baby Massage & Bath Class'],
      CLASS_META['Breastfeeding & Bottle Feeding Class'],
      CLASS_META['Postpartum & Confinement Preparation Class'],
      CLASS_META['Family & Helper Newborn Care Class'],
    ],
  },
  {
    id: 'preparing-postpartum',
    title: 'Preparing for Postpartum',
    subtitle: 'Get ready for recovery and motherhood',
    image: '/images/preparing-postpartum.jpg',
    objectPosition: 'center 25%',
    classes: [
      CLASS_META['Postpartum & Confinement Preparation Class'],
      CLASS_META['Pregnancy & Postpartum Nutrition Class'],
      CLASS_META['Family & Helper Newborn Care Class'],
    ],
  },
  {
    id: 'baby-arrived',
    title: 'Baby Has Arrived',
    subtitle: 'Build confidence in caring for your newborn',
    image: '/images/baby-arrived.jpg',
    objectPosition: 'center 25%',
    classes: [
      CLASS_META['Traditional Baby Massage & Bath Class'],
      CLASS_META['Newborn Care Class for New Parents'],
      CLASS_META['Breastfeeding & Bottle Feeding Class'],
      CLASS_META['Family & Helper Newborn Care Class'],
    ],
  },
  {
    id: 'learning-family',
    title: 'Learning as a Family',
    subtitle: 'Learn and grow together as a family',
    image: '/images/newborn-handling.jpg',
    objectPosition: 'center 25%',
    classes: [
      CLASS_META['Family & Helper Newborn Care Class'],
      CLASS_META['Newborn Care Class for New Parents'],
      CLASS_META['Traditional Baby Massage & Bath Class'],
    ],
  },
];

export default function LearningStage() {
  const [selectedStageId, setSelectedStageId] = useState<string>('during-pregnancy');
  const detailRef = useRef<HTMLDivElement>(null);

  const activeStage =
    LEARNING_STAGE_CARDS.find((s) => s.id === selectedStageId) || LEARNING_STAGE_CARDS[0];

  const handleSelectStage = (id: string) => {
    setSelectedStageId(id);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  };

  return (
    <section
      id="choose-by-stage"
      style={{ backgroundColor: '#EEDDE2' }}
      className="w-full bg-[#EEDDE2] text-[#70152B] py-16 sm:py-20 lg:py-24 border-b border-[#E2CCD3] font-sans"
    >
      <div className="max-w-[98%] xl:max-w-[96%] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Centered Header (Matches Choose by Stage design) */}
        <header className="text-center max-w-[700px] mx-auto">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#70152B] leading-[1.2] mb-3 tracking-tight">
            Choose by{' '}
            <span
              className="italic font-serif font-bold text-[#70152B]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Learning Stage
            </span>
          </h2>
          <p className="text-[#55403D] text-sm sm:text-base leading-relaxed">
            Whatever you&apos;re curious about, there&apos;s a SEYOL class to help you learn.
          </p>
        </header>

        {/* 5 Top Stage Selection Cards (Clean Photo Cards, NO class name labels over images) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
          {LEARNING_STAGE_CARDS.map((card) => {
            const isSelected = activeStage.id === card.id;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => handleSelectStage(card.id)}
                aria-pressed={isSelected}
                className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[410px] sm:h-[440px] lg:h-[450px] text-left transition-all duration-300 flex flex-col justify-end p-6 sm:p-7 select-none cursor-pointer ${
                  isSelected
                    ? 'border-2 border-[#7B1131] ring-4 ring-[#7B1131]/15 shadow-warm-xl -translate-y-1'
                    : 'border border-white/40 shadow-warm-md hover:shadow-warm-xl hover:-translate-y-1'
                }`}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
                  style={{ objectPosition: card.objectPosition || 'center top' }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Bottom Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none group-hover:from-black/95 transition-colors duration-300" />

                {isSelected && (
                  <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[#7B1131] text-white text-[11px] font-heading font-bold shadow-xs">
                    Selected
                  </div>
                )}

                {/* Bottom Text: Stage Name & Short Description Only */}
                <div className="relative z-10 space-y-2 text-left">
                  <h3 className="font-heading font-extrabold text-xl sm:text-[22px] text-white tracking-tight leading-snug drop-shadow-sm group-hover:text-[#E8C574] transition-colors">
                    {card.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-white/90 leading-relaxed drop-shadow-sm">
                    {card.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Two-Column Selected Stage Classes Panel (Matches Choose by Stage design) */}
        {activeStage && (
          <div
            ref={detailRef}
            className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#EAE1D5] shadow-warm-lg text-[#3A1D1D] scroll-mt-24 animate-fadeIn"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Stage Name & Short Description */}
              <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#7B1131] tracking-tight leading-snug">
                  {activeStage.title}
                </h3>
                <p className="font-sans text-sm sm:text-base text-[#55403D] leading-relaxed">
                  {activeStage.subtitle}
                </p>
              </div>

              {/* Right Column: Relevant Classes */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeStage.classes.map((cls) => (
                  <Link
                    key={cls.title}
                    href={cls.href}
                    className="group bg-[#FAF6EE] hover:bg-white rounded-2xl p-5 sm:p-6 border border-[#EAE1D5] hover:border-[#7B1131] shadow-2xs hover:shadow-warm-md transition-all duration-200 flex flex-col justify-between space-y-4 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <h4 className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                        {cls.title}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-[#55403D] leading-relaxed">
                        {cls.description}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] pt-1">
                      <span>Explore Class</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export { LearningStage };
