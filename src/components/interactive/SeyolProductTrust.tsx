'use client';

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  X, 
  Heart 
} from "lucide-react";
import { WhatGoesIntoSeyProducts } from './WhatGoesIntoSeyProducts';
import "./SeyolProductTrust.css";

export { WhatGoesIntoSeyProducts };

const PRACTICE_STEPS = [
  {
    step: "1",
    title: "It Starts with Real Care",
    description: "Our product ideas begin with the mother and baby care routines we see and support in everyday practice."
  },
  {
    step: "2",
    title: "We Identify a Real Need",
    description: "We look at what families repeatedly need, ask about or find difficult to include in their care routine."
  },
  {
    step: "3",
    title: "We Create with Purpose",
    description: "Each product is developed for a clear role, whether for baby massage, tummy comfort, bathing or postpartum care."
  },
  {
    step: "4",
    title: "We Make It Practical for Home",
    description: "From the product format to directions and packaging, every detail is considered with everyday family use in mind."
  }
];

export function CreatedFromPractice() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-b border-[#EAE1D5]/60" id="created-from-practice">
      <div className="site-container mx-auto max-w-[1360px]">
        
        {/* Maroon Brand Trust Card Container */}
        <div className="relative overflow-hidden rounded-3xl sm:rounded-[36px] bg-gradient-to-br from-[#7B1131] via-[#6B0F2A] to-[#4F071C] text-white p-7 sm:p-10 lg:p-14 shadow-2xl border border-[#922144]/40">
          
          {/* Subtle Ambient Glows */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#C8A45D]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Column: Heading, Context, Image, Action Button */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6 sm:space-y-7">
              <div className="space-y-3">
                <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold text-white leading-[1.15] tracking-tight">
                  Created from Practice,<br />
                  <span
                    className="italic font-serif text-[#E8C574]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    Not Trends.
                  </span>
                </h2>
                <p className="font-sans text-xs sm:text-sm text-white/80 leading-relaxed max-w-md">
                  A brand trust approach explaining why SEY products exist — developed directly from everyday clinical and maternal care routines, never transient trends.
                </p>
              </div>

              {/* Authentic Care Photo */}
              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl aspect-[16/10] sm:aspect-[16/9] border border-white/10 group">
                <img
                  src="/images/sey-natural-care.jpg"
                  alt="Thoughtful mother and baby care in everyday practice"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Shop SEYOL Favourites Button */}
              <div>
                <Link
                  href="#seyol-favourites"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FAF6EE] text-[#7B1131] font-bold text-sm sm:text-base hover:bg-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 w-full sm:w-auto text-center cursor-pointer shadow-md group"
                >
                  <span>Shop SEYOL Favourites</span>
                  <ArrowRight className="w-4 h-4 text-[#7B1131] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right Column: 4 Numbered Steps Divided by Subtle Lines */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="divide-y divide-[#FAF6EE]/15">
                {PRACTICE_STEPS.map((item) => (
                  <div 
                    key={item.step} 
                    className="py-5 sm:py-6 first:pt-0 last:pb-0 flex items-start gap-4 sm:gap-5 group"
                  >
                    {/* Dark Number Pill */}
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#3B0513] border border-[#E8C574]/40 text-[#E8C574] font-bold text-sm sm:text-base flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 group-hover:border-[#E8C574] transition-all duration-300 mt-0.5">
                      {item.step}
                    </div>

                    {/* Step Title & Description */}
                    <div className="space-y-1.5 flex-1">
                      <h3
                        className="italic font-serif text-xl sm:text-2xl text-white font-medium tracking-tight group-hover:text-[#E8C574] transition-colors"
                        style={{ fontFamily: "'Times New Roman', Times, serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm md:text-[14.5px] text-[#FAF6EE]/85 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export function LovedByFamilies() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<{ url: string; author: string } | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll position to toggle navigation arrow states
  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [checkScroll]);

  // Smooth scroll handler
  const scroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>('[data-product-review-card]')?.offsetWidth || 340;
    const scrollAmount = cardWidth + 24;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  // Automatic carousel rotation with pause on hover & reduced-motion respect
  useEffect(() => {
    if (isHovered || activeVideo) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      const el = scrollContainerRef.current;
      if (!el) return;
      if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 20) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const cardWidth = el.querySelector<HTMLElement>('[data-product-review-card]')?.offsetWidth || 340;
        el.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isHovered, activeVideo]);

  const extractYouTubeId = (url?: string) => {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    return match ? match[1] : null;
  };

  const productReviews = [
    {
      id: 'product-review-1',
      author: 'Deepika & Karthik',
      location: 'Singapore',
      product: 'Soothing Baby Massage Oil',
      quote: 'A lovely addition to our everyday routine. The traditional baby massage oil has given our newborn calm nights and deep, restful sleep.',
      rating: 5,
      verifiedParent: true,
      image: '/images/customer-review-1.jpg',
      youtubeUrl: 'https://www.youtube.com/watch?v=llMAbjfUTlo',
    },
    {
      id: 'product-review-2',
      author: 'Ananya & Raghav',
      location: 'Singapore',
      product: 'Restorative Mother Massage Oil',
      quote: 'We appreciate having authentic traditional care backed by clinical safety. The botanical bath powder and soothing oils feel like pure comfort.',
      rating: 5,
      verifiedParent: true,
      image: '/images/customer-review-2.jpg',
      youtubeUrl: 'https://www.youtube.com/watch?v=NHM6fNE1Kvg',
    },
    {
      id: 'product-review-3',
      author: 'Meera & Arvind',
      location: 'Singapore',
      product: 'Tummy Comfort Roll-On',
      quote: 'Instant relief from infant colic and gas fussiness. Having pure Hing and Ajwain in an easy roll-on format made evening routines so much easier.',
      rating: 5,
      verifiedParent: true,
      image: '/images/customer-review-3.jpg',
      youtubeUrl: 'https://www.youtube.com/watch?v=fK_36s2iuKk',
    },
    {
      id: 'product-review-4',
      author: 'Pooja & Senthil',
      location: 'Singapore',
      product: 'Traditional Prasava Legiyam',
      quote: 'Pure, warming and made with genuine purpose. The prasava legiyam restored my digestion, core tone and stamina in the critical weeks after birth.',
      rating: 5,
      verifiedParent: true,
      image: '/images/customer-review-4.jpg',
      youtubeUrl: 'https://www.youtube.com/watch?v=L2LCUO0vHKY',
    },
    {
      id: 'product-review-5',
      author: 'Sangeetha & Rajesh',
      location: 'Singapore',
      product: 'Gentle Baby Bath Powder',
      quote: 'Zero synthetic foaming agents or dry patches. Our daughter’s skin has stayed velvety soft, hydrated and completely free of eczema irritation.',
      rating: 5,
      verifiedParent: true,
      image: '/images/training-baby-bathing.jpg',
      youtubeUrl: 'https://www.youtube.com/watch?v=YNh2WXGwU94',
    },
    {
      id: 'product-review-6',
      author: 'Preeti & Vikram',
      location: 'Singapore',
      product: 'Rejuvenating Herbal Bath Sachet',
      quote: 'Steeping the herbal bath sachets feels like an authentic temple spa ritual at home. It melted away perineal soreness and brought profound warmth.',
      rating: 5,
      verifiedParent: true,
      image: '/images/routine-massage.jpg',
      youtubeUrl: 'https://www.youtube.com/watch?v=IMh26Sg8ipg',
    },
  ];

  return (
    <section
      id="loved-by-families"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full font-sans relative overflow-hidden border-b border-[#EAE1D5]/60"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Centered Heading and Subtitle */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10 sm:mb-14">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
          Loved by SEYOL{' '}
          <span
            className="italic font-serif text-[#7B1131]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Families
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base md:text-lg text-[#55403D] max-w-2xl mx-auto leading-relaxed">
          Product reviews, parent feedback, usage routines and authentic quotes from families who trust SEY formulations.
        </p>
      </div>

      {/* Horizontal Carousel Track with Peeking Edges */}
      <div className="relative -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 group/track">
        {/* Navigation Arrows for Desktop */}
        <button
          onClick={() => scroll('left')}
          disabled={!canScrollLeft}
          className={`hidden md:flex absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/95 text-[#7B1131] border border-[#EAE1D5] shadow-warm-lg items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-white cursor-pointer ${
            canScrollLeft ? 'opacity-90 hover:opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-label="Previous review"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          className={`hidden md:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/95 text-[#7B1131] border border-[#EAE1D5] shadow-warm-lg items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-white cursor-pointer ${
            canScrollRight ? 'opacity-90 hover:opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-label="Next review"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Horizontal Carousel Track matching Start Here testimonial design */}
        <div
          ref={scrollContainerRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth pb-6 pt-2 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {productReviews.map((item, idx) => {
            const vidId = extractYouTubeId(item.youtubeUrl);
            const hasVideo = Boolean(vidId);
            
            // Branded Vibrant Reel/Story Themes matching Start Here aesthetic
            const themes = [
              {
                // Theme 0: Deep Imperial Maroon
                bgClass: 'bg-[#7B1131]',
                pillBg: 'bg-[#FAF4EB]/95',
                pillAuthor: 'text-[#2B1810]',
                pillSubtitle: 'text-[#7B1131]',
              },
              {
                // Theme 1: Deep Royal Midnight Berry
                bgClass: 'bg-[#520B20]',
                pillBg: 'bg-[#FFF5F7]/95',
                pillAuthor: 'text-[#2B1810]',
                pillSubtitle: 'text-[#8B1D3D]',
              },
              {
                // Theme 2: Vibrant Crimson Plum
                bgClass: 'bg-[#851E3E]',
                pillBg: 'bg-[#FFFBF5]/95',
                pillAuthor: 'text-[#2B1810]',
                pillSubtitle: 'text-[#69142E]',
              },
              {
                // Theme 3: Warm Cabernet Wine
                bgClass: 'bg-[#69182E]',
                pillBg: 'bg-[#FFF9F2]/95',
                pillAuthor: 'text-[#2B1810]',
                pillSubtitle: 'text-[#7B1131]',
              },
            ];

            const theme = themes[idx % 4];

            let imageSrc = item.image;
            if (vidId) {
              imageSrc = `https://img.youtube.com/vi/${vidId}/mqdefault.jpg`;
            } else if (imageSrc && imageSrc.includes('hqdefault.jpg')) {
              imageSrc = imageSrc.replace('hqdefault.jpg', 'mqdefault.jpg');
            }

            const handleCardClick = () => {
              if (hasVideo && item.youtubeUrl) {
                setActiveVideo({
                  url: item.youtubeUrl,
                  author: item.author,
                });
              }
            };

            return (
              <div
                key={item.id}
                data-product-review-card
                onClick={handleCardClick}
                role={hasVideo ? 'button' : undefined}
                tabIndex={hasVideo ? 0 : undefined}
                onKeyDown={(e) => {
                  if (hasVideo && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    handleCardClick();
                  }
                }}
                className={`snap-start w-[285px] sm:w-[315px] md:w-[335px] h-[410px] sm:h-[430px] rounded-[28px] flex flex-col justify-between flex-shrink-0 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden shadow-warm-lg hover:shadow-warm-2xl cursor-pointer select-none ${theme.bgClass}`}
              >
                {/* ── 1. Review Quote & Video Play Controls ── */}
                <div className="p-4 sm:p-5 pb-3 flex flex-col justify-between flex-1 relative z-10 space-y-2.5">
                  {/* Testimonial Quote Text */}
                  <p className="font-sans font-medium text-[13px] sm:text-[13.5px] leading-relaxed tracking-normal text-white/95 line-clamp-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>

                  {/* Bottom Row: 5 Gold Stars & Circular Play Button */}
                  <div className="flex items-center justify-between pt-2 border-t border-white/15">
                    {/* 5 Stars */}
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: item.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#E8C574] text-[#E8C574]" />
                      ))}
                    </div>

                    {/* Circular Play Button */}
                    {hasVideo ? (
                      <div
                        aria-label={`Watch video story of ${item.author}`}
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-[#FAF4EB] text-[#7B1131] flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-110 ring-2 ring-white/40 cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-[#7B1131] ml-0.5 group-hover:scale-110 transition-transform" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                        <Quote className="w-3.5 h-3.5 opacity-80" />
                      </div>
                    )}
                  </div>
                </div>

                {/* ── 2. Lower Section: Parent/Product Photo + Floating Pill Badges ── */}
                <div className="relative w-full h-[185px] sm:h-[200px] overflow-hidden shrink-0 group/photo">
                  {/* Photo / Video Thumbnail */}
                  <img
                    src={imageSrc}
                    alt={item.author}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient Overlay for Crisp Pill Text Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />

                  {/* Floating Pill Badge at Bottom */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end z-10 pointer-events-none">
                    <div
                      className={`${theme.pillBg} backdrop-blur-md rounded-2xl px-3.5 py-1.5 shadow-md border border-white/40 max-w-full`}
                    >
                      <p
                        className={`font-heading font-extrabold text-[12px] sm:text-[12.5px] ${theme.pillAuthor} leading-tight truncate`}
                      >
                        {item.author}
                      </p>
                      {item.product ? (
                        <p
                          className={`font-sans font-medium text-[10px] sm:text-[10.5px] ${theme.pillSubtitle} leading-tight truncate mt-0.5`}
                        >
                          {item.product}
                        </p>
                      ) : item.location ? (
                        <p
                          className={`font-sans font-medium text-[10px] sm:text-[10.5px] ${theme.pillSubtitle} leading-tight truncate mt-0.5`}
                        >
                          {item.location}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-3xl bg-neutral-950 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-white/20 aspect-video flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-3 sm:top-4 right-3 sm:right-4 z-30 w-10 h-10 rounded-full bg-black/70 hover:bg-[#7B1131] text-white flex items-center justify-center transition-all cursor-pointer ring-2 ring-white/20"
              aria-label="Close video player"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Player Embed */}
            <iframe
              src={`https://www.youtube.com/embed/${extractYouTubeId(activeVideo.url)}?autoplay=1&rel=0`}
              title={activeVideo.author}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export function SeyolProductTrust() {
  return (
    <>
      <WhatGoesIntoSeyProducts />
      <CreatedFromPractice />
      <LovedByFamilies />
    </>
  );
}

export default SeyolProductTrust;
