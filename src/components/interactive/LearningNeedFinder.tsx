'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface LearningNeedItem {
  id: string;
  needStatement: string;
  className: string;
  href: string;
  image: string;
}

const LEARNING_NEEDS_ITEMS: LearningNeedItem[] = [
  {
    id: 'birth-prep',
    needStatement: 'I want to prepare for labour & birth',
    className: 'Birth Preparation Class',
    href: '/classes/preparing-for-birth-with-seyol',
    image: '/images/training-maternity-support.jpg',
  },
  {
    id: 'newborn-care',
    needStatement: 'I want to learn how to care for a newborn',
    className: 'Newborn Care Class for New Parents',
    href: '/classes/newborn-care-essentials-for-modern-parents',
    image: '/images/training-newborn-care.jpg',
  },
  {
    id: 'baby-massage-bath',
    needStatement: 'I want to learn baby massage & bathing',
    className: 'Traditional Baby Massage & Bath Class',
    href: '/classes/traditional-baby-massage-and-bath-workshop',
    image: '/images/training-infant-massage.jpg',
  },
  {
    id: 'breastfeeding-bottle',
    needStatement: 'I want to learn breastfeeding & bottle feeding',
    className: 'Breastfeeding & Bottle Feeding Class',
    href: '/classes/breastfeeding-and-bottle-feeding-basics',
    image: '/images/preparing-for-baby.jpg',
  },
  {
    id: 'postpartum-prep',
    needStatement: 'I want to prepare for postpartum & confinement',
    className: 'Postpartum & Confinement Preparation Class',
    href: '/classes/postpartum-and-confinement-preparation',
    image: '/images/preparing-postpartum.jpg',
  },
  {
    id: 'prenatal-movement',
    needStatement: 'I want movement & comfort techniques for pregnancy',
    className: 'Prenatal Movement & Comfort Class',
    href: '/classes/prenatal-movement-and-pelvic-comfort',
    image: '/images/during-pregnancy.jpg',
  },
  {
    id: 'pregnancy-nutrition',
    needStatement: 'I want to learn about pregnancy & postpartum nutrition',
    className: 'Pregnancy & Postpartum Nutrition Class',
    href: '/classes/pregnancy-to-postpartum-traditional-nourishment',
    image: '/images/sey-ingredients.jpg',
  },
  {
    id: 'family-helper-prep',
    needStatement: 'I want my partner, family or helper to learn baby care',
    className: 'Family & Helper Newborn Care Class',
    href: '/classes/partner-and-family-preparation-for-baby',
    image: '/images/learning-family.jpg',
  },
];

export const LearningNeedFinder: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const totalItems = LEARNING_NEEDS_ITEMS.length;

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);

    const card = el.querySelector<HTMLElement>('[data-need-card]');
    if (card) {
      const cardWidth = card.offsetWidth + 16;
      const index = Math.round(el.scrollLeft / cardWidth);
      setActivePageIndex(Math.min(Math.max(index, 0), totalItems - 1));
    }
  }, [totalItems]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-need-card]');
    const cardWidth = card ? card.offsetWidth + 20 : 320;
    el.scrollBy({
      left: direction === 'left' ? -cardWidth : cardWidth,
      behavior: 'smooth',
    });
  };

  const scrollToIndex = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-need-card]');
    const cardWidth = card ? card.offsetWidth + 20 : 320;
    el.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth',
    });
  };

  // Horizontal auto-scrolling (pauses on hover)
  useEffect(() => {
    if (isHovered) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      const el = scrollRef.current;
      if (!el) return;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 20) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const card = el.querySelector<HTMLElement>('[data-need-card]');
        const cardWidth = card ? card.offsetWidth + 20 : 320;
        el.scrollBy({ left: cardWidth, behavior: 'smooth' });
      }
    }, 3800);

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="w-full font-sans">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2 mb-8 sm:mb-10">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
          Tell Us What You{' '}
          <span
            className="italic font-serif text-[#7B1131]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Want to Learn
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base text-[#6E5652] max-w-xl mx-auto leading-relaxed">
          Select what you want to learn most and find the class tailored for your journey.
        </p>
      </div>

      {/* Seamless Carousel Container without dark background box */}
      <div
        className="relative w-full group/slider"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!canScrollLeft}
          aria-label="Previous class"
          className={`hidden sm:flex absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/95 text-[#7B1131] border border-[#EAE1D5] shadow-warm-lg items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-white cursor-pointer ${
            canScrollLeft ? 'opacity-90 hover:opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          aria-label="Next class"
          className={`hidden sm:flex absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/95 text-[#7B1131] border border-[#EAE1D5] shadow-warm-lg items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-white cursor-pointer ${
            canScrollRight ? 'opacity-90 hover:opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Horizontal Track of 3-per-view Cards */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth pb-4 pt-1 scrollbar-none snap-x snap-mandatory px-1"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {LEARNING_NEEDS_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              data-need-card
              className="snap-start w-[84vw] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] min-h-[220px] sm:min-h-[240px] md:min-h-[260px] aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden relative group/card flex-shrink-0 border border-[#EAE1D5] shadow-warm-md hover:shadow-warm-xl transition-all duration-300 block"
            >
              {/* Background Photo */}
              <img
                src={item.image}
                alt={item.className}
                className="w-full h-full object-cover object-center group-hover/card:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Dark Gradient Overlay for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/10 pointer-events-none" />

              {/* Bottom Text Content */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex flex-col justify-end z-10">
                {/* Tag as pure text (no background box or pill) */}
                <span className="font-sans text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#F9DF88] mb-1.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                  {item.className}
                </span>

                <h3 className="font-heading font-bold text-base sm:text-lg md:text-[19px] text-white leading-snug group-hover/card:text-[#FDFBF7] transition-colors line-clamp-2 drop-shadow-md">
                  {item.needStatement}
                </h3>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination Dots at Bottom */}
        <div className="flex items-center justify-center gap-2 pt-4">
          {Array.from({ length: totalItems }).map((_, idx) => {
            const isActive = activePageIndex === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'w-6 h-2 rounded-full bg-[#7B1131] shadow-xs'
                    : 'w-2 h-2 rounded-full bg-[#D6C7BC] hover:bg-[#A39185]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default LearningNeedFinder;
