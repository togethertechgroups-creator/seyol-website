'use client';

import React from 'react';
import Link from 'next/link';
import { useCmsContent, defaultClassesPopularData } from '../../context/CmsDynamicContext';

interface StartWithClassCard {
  id: string;
  slug: string;
  categoryLabel: string;
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
}

const DEFAULT_START_WITH_CARDS: StartWithClassCard[] = [
  {
    id: 'baby-massage',
    slug: 'traditional-baby-massage-and-bath-workshop',
    categoryLabel: 'TRADITIONAL CARE',
    title: 'Traditional Baby Massage & Bath Class',
    description:
      "There's something special about being able to massage and bathe your own baby. Learn the traditional techniques passed down through generations and make them part of your baby's daily routine.",
    image: '/assets4/baby bath.jpg',
    imagePosition: 'center center',
  },
  {
    id: 'birth-prep',
    slug: 'preparing-for-birth-with-seyol',
    categoryLabel: 'LABOUR & CHILDBIRTH',
    title: 'Birth Preparation Class',
    description:
      'You may not be able to predict how your birth will unfold, but you and your partner can walk into the experience feeling informed, prepared and empowered.',
    image: '/images/training-maternity-support.jpg',
    imagePosition: 'center 25%',
  },
  {
    id: 'newborn-care',
    slug: 'newborn-care-essentials-for-modern-parents',
    categoryLabel: 'PARENTING ESSENTIALS',
    title: 'Newborn Care Class for New Parents',
    description:
      "Your baby doesn't come with an instruction manual. Get a head start on parenthood by learning the skills you'll need from day one.",
    image: '/images/training-newborn-care.jpg',
    imagePosition: 'center 25%',
  },
  {
    id: 'feeding-class',
    slug: 'breastfeeding-and-bottle-feeding-basics',
    categoryLabel: 'FEEDING',
    title: 'Breastfeeding & Bottle Feeding Class',
    description:
      'Breastfeeding, pumping or bottle feeding? Take the guesswork out of feeding by understanding your options and discovering what works best for you and your baby.',
    image: '/images/preparing-for-baby.jpg',
    imagePosition: 'center 25%',
  },
];

export const PopularClassesShowcase: React.FC = () => {
  const { classesPopularData } = useCmsContent();
  const title = classesPopularData?.sectionTitle || defaultClassesPopularData.sectionTitle;
  const subtitle =
    classesPopularData?.sectionSubtitle ||
    'Explore our most popular classes, frequently chosen by expectant and new parents to prepare for their parenthood journey.';

  const cmsList = classesPopularData?.classes || [];

  const cards = DEFAULT_START_WITH_CARDS.map((card, idx) => {
    const matched = cmsList.find((c) => c.slug === card.slug || c.id === card.id) || cmsList[idx];
    return {
      ...card,
      title: matched?.title || card.title,
      description: matched?.tagline || card.description,
      categoryLabel: matched?.priceNote || card.categoryLabel,
      image: matched?.image && !matched.image.includes('training-infant-massage')
        ? matched.image
        : card.image,
      slug: matched?.slug || card.slug,
    };
  });

  return (
    <div className="w-full max-w-6xl xl:max-w-[1280px] mx-auto space-y-10 sm:space-y-12 font-sans">
      {/* ── Section Heading with 'Start With' bold and italic ── */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#2D2422] tracking-tight leading-[1.18]">
          {title.includes('Start With') ? (
            <>
              {title.replace('Start With', '')}
              <span
                className="font-serif italic font-bold text-[#7B1131]"
                style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}
              >
                Start With
              </span>
            </>
          ) : (
            <span
              className="font-serif italic font-bold text-[#7B1131]"
              style={{ fontFamily: '"Times New Roman", Times, serif', fontWeight: 700 }}
            >
              {title}
            </span>
          )}
        </h2>
        <p className="font-sans text-xs sm:text-sm md:text-base text-[#5C504D] max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* ── Asymmetric 4-Card Bento Mosaic (No buttons, clicking opens specific class page) ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-4 sm:gap-5 lg:gap-6 items-stretch">
        {cards.map((card, idx) => {
          const layoutClasses =
            idx === 0
              ? 'lg:row-span-2 min-h-[340px] sm:min-h-[390px] lg:min-h-[540px]'
              : idx === 3
                ? 'md:col-span-2 lg:col-span-2 min-h-[260px] sm:min-h-[270px] lg:min-h-[258px]'
                : 'lg:col-span-1 min-h-[250px] sm:min-h-[260px] lg:min-h-[258px]';

          return (
            <Link
              key={card.id}
              href={`/classes/${card.slug}`}
              className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-warm-md border border-[#EAE1D5] block hover:-translate-y-1 hover:shadow-warm-xl transition-all duration-300 ${layoutClasses}`}
            >
              <img
                src={card.image}
                alt={card.title}
                style={{ objectPosition: card.imagePosition || 'center center' }}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A0308]/95 via-[#1A0308]/55 to-[#1A0308]/20" />

              <div className="relative z-10 h-full p-6 sm:p-7 flex flex-col justify-end text-left space-y-2">
                <span className="inline-block text-[10px] sm:text-[11px] font-heading font-extrabold uppercase tracking-[0.16em] text-[#E8C574]">
                  {card.categoryLabel}
                </span>
                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-snug group-hover:text-[#F5D793] transition-colors">
                  {card.title}
                </h3>
                <p className="font-sans text-xs sm:text-[13px] text-white/90 leading-relaxed max-w-md">
                  {card.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default PopularClassesShowcase;
