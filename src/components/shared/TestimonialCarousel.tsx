'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Play,
  X
} from 'lucide-react';
import { useAdminData, extractYouTubeId } from '../../context/AdminDataContext';

interface ActiveVideo {
  url: string;
  author: string;
}

interface TestimonialCarouselProps {
  id?: string;
  filterStage?: string;
  heading?: React.ReactNode;
  subtitle?: string;
  bgClassName?: string;
}

export const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({
  id = 'trusted-by-families',
  filterStage = 'all',
  heading,
  subtitle = 'Hear from families who chose SEYOL in different stages of their parenthood journey.',
  bgClassName = '',
}) => {
  const { testimonials } = useAdminData();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Filter if specific stage requested
  const displayedTestimonials =
    filterStage && filterStage !== 'all'
      ? testimonials.filter((t) => t.stage === filterStage)
      : testimonials;
  const list = displayedTestimonials.length > 0 ? displayedTestimonials : testimonials;

  // Placeholder local family portraits (replaceable from Admin CMS)
  const fallbackThumbnails = [
    '/images/customer-review-1.jpg',
    '/images/customer-review-2.jpg',
    '/images/customer-review-3.jpg',
    '/images/customer-review-4.jpg',
    '/images/during-pregnancy.jpg',
    '/images/baby-arrived.jpg',
  ];

  // Helper to determine if direct video file
  const isDirectVideo = (url?: string) => {
    if (!url) return false;
    return (
      url.startsWith('data:video') ||
      url.endsWith('.mp4') ||
      url.endsWith('.webm') ||
      url.includes('/video_project_')
    );
  };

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
    const cardWidth = el.querySelector<HTMLElement>('[data-testimonial-card]')?.offsetWidth || 340;
    const scrollAmount = cardWidth + 24; // Card width + gap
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
        // Loop back to start
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const cardWidth = el.querySelector<HTMLElement>('[data-testimonial-card]')?.offsetWidth || 340;
        el.scrollBy({ left: cardWidth + 24, behavior: 'smooth' });
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isHovered, activeVideo]);

  return (
    <section
      id={id}
      className={`py-16 sm:py-24 px-4 sm:px-6 lg:px-8 w-full font-sans relative overflow-hidden border-b border-cream-border/60 ${bgClassName}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="site-container mx-auto">
      {/* Centered Heading and Subtitle */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10 sm:mb-14">
        {heading ? (
          typeof heading === 'string' ? (
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
              {heading}
            </h2>
          ) : (
            heading
          )
        ) : (
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            Trusted by Families{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              at Every Stage
            </span>
          </h2>
        )}
        {subtitle && (
          <p className="font-sans text-sm sm:text-base md:text-lg text-[#55403D] max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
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
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={() => scroll('right')}
          disabled={!canScrollRight}
          className={`hidden md:flex absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/95 text-[#7B1131] border border-[#EAE1D5] shadow-warm-lg items-center justify-center transition-all duration-200 hover:scale-110 hover:bg-white cursor-pointer ${
            canScrollRight ? 'opacity-90 hover:opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <div
          ref={scrollContainerRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto scroll-smooth pb-6 pt-2 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {list.map((testimonial, idx) => {
            const vidId = extractYouTubeId(testimonial.youtubeUrl);
            const hasVideo = Boolean(vidId || isDirectVideo(testimonial.youtubeUrl) || testimonial.youtubeUrl);

            // Use custom uploaded thumbnail when set, otherwise warm family placeholder thumbnail
            const placeholderThumb = fallbackThumbnails[idx % fallbackThumbnails.length];
            const rawThumb = testimonial.thumbnailImage;
            const imageSrc =
              rawThumb &&
              !rawThumb.includes('img.youtube.com') &&
              !rawThumb.includes('priya-arjun') &&
              !rawThumb.includes('sey-family-review')
                ? rawThumb
                : placeholderThumb;

            // Attractive coloured portrait cards inspired by the Maasi "Parents Love" layout, harmonized with SEYOL branding
            const themes = [
              {
                // Theme 0: Deep Wine Maroon (Gold heart accents & Warm Gold bottom name pill)
                cardBg: 'bg-[#7B1131] border border-[#5A0C24]',
                logoClass: 'text-[#E8C574]',
                heartStroke: '#FAF0EB',
                starClass: 'fill-[#4B0B26] text-[#4B0B26]',
                playClass: 'bg-[#2B171D] text-white group-hover:bg-[#7B1131]',
                pillBg: 'bg-[#E8C574] text-[#2B171D] border border-[#F5DDA0]',
                pillSub: 'text-[#5A2D16]',
                photoBorder: 'border-white/25',
              },
              {
                // Theme 1: Warm Saffron Gold (Maroon logo, cream heart & Deep Maroon name pill)
                cardBg: 'bg-[#E7C059] border border-[#CFA63F]',
                logoClass: 'text-[#7B1131]',
                heartStroke: '#7B1131',
                starClass: 'fill-[#7B1131] text-[#7B1131]',
                playClass: 'bg-[#2B171D] text-white group-hover:bg-[#7B1131]',
                pillBg: 'bg-[#7B1131] text-white border border-[#9E2B4B]',
                pillSub: 'text-[#F6DEC6]',
                photoBorder: 'border-[#7B1131]/20',
              },
              {
                // Theme 2: Midnight Plum Wine (Cream heart & Warm Saffron name pill)
                cardBg: 'bg-[#4B0B26] border border-[#36061A]',
                logoClass: 'text-[#FAF6EE]',
                heartStroke: '#E8C574',
                starClass: 'fill-[#4B0B26] text-[#4B0B26]',
                playClass: 'bg-[#2B171D] text-white group-hover:bg-[#7B1131]',
                pillBg: 'bg-[#E7C059] text-[#2B171D] border border-[#F6DF9F]',
                pillSub: 'text-[#4B0B26]',
                photoBorder: 'border-white/20',
              },
              {
                // Theme 3: Soft Rose Cream-Blush (Deep Maroon logo/heart & Maroon name pill)
                cardBg: 'bg-[#F3D7CE] border border-[#E2BFB4]',
                logoClass: 'text-[#7B1131]',
                heartStroke: '#7B1131',
                starClass: 'fill-[#7B1131] text-[#7B1131]',
                playClass: 'bg-[#2B171D] text-white group-hover:bg-[#7B1131]',
                pillBg: 'bg-[#7B1131] text-white border border-[#5A0C24]',
                pillSub: 'text-[#F6DEC6]',
                photoBorder: 'border-[#7B1131]/20',
              },
            ];

            const theme = themes[idx % themes.length];

            const handleCardClick = () => {
              if (hasVideo && testimonial.youtubeUrl) {
                setActiveVideo({
                  url: testimonial.youtubeUrl,
                  author: testimonial.author,
                });
              }
            };

            return (
              <div
                key={testimonial.id || idx}
                data-testimonial-card
                onClick={handleCardClick}
                role={hasVideo ? 'button' : undefined}
                tabIndex={hasVideo ? 0 : undefined}
                onKeyDown={(e) => {
                  if (hasVideo && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    handleCardClick();
                  }
                }}
                aria-label={hasVideo ? `Play testimonial video from ${testimonial.author}` : undefined}
                className={`snap-start w-[275px] sm:w-[295px] md:w-[305px] h-[450px] sm:h-[470px] rounded-[24px] p-4 pb-3.5 flex flex-col flex-shrink-0 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden shadow-warm-lg hover:shadow-warm-2xl cursor-pointer select-none ${theme.cardBg}`}
              >
                {/* Background Subtle Heart Watermark */}
                <svg
                  className="absolute -bottom-6 -right-8 w-52 h-52 opacity-15 pointer-events-none select-none"
                  viewBox="0 0 100 100"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M50 86C50 86 12 60 12 34C12 20 23 11 35 11C42.5 11 47.8 15.2 50 19.5C52.2 15.2 57.5 11 65 11C77 11 88 20 88 34C88 60 50 86 50 86Z"
                    stroke={theme.heartStroke}
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* ── 1. Top Bar: SEYOL Brand + Hand-Drawn Heart ── */}
                <div className="relative z-10 flex items-center justify-between pb-2.5 px-0.5 shrink-0">
                  <span className={`font-heading font-extrabold text-sm tracking-tight ${theme.logoClass}`}>
                    SEYOL
                  </span>
                  <svg
                    className="w-6 h-6 opacity-90"
                    viewBox="0 0 28 28"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M14 23.5C14 23.5 4 16.5 4 9.5C4 6 6.8 3.5 10 3.5C12 3.5 13.4 4.6 14 5.8C14.6 4.6 16 3.5 18 3.5C21.2 3.5 24 6 24 9.5C24 16.5 14 23.5 14 23.5Z"
                      stroke={theme.heartStroke}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M14 20.5C14 20.5 6.8 15 6.8 9.8C6.8 7.5 8.5 5.8 10.6 5.8C12.2 5.8 13.5 6.7 14 7.7C14.5 6.7 15.8 5.8 17.4 5.8C19.5 5.8 21.2 7.5 21.2 9.8C21.2 15 14 20.5 14 20.5Z"
                      stroke={theme.heartStroke}
                      strokeWidth="1.1"
                      strokeOpacity="0.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* ── 2. Crisp White Quote Card + 5 Stars & Play Button ── */}
                <div className="relative z-20 bg-white rounded-2xl p-4 pb-3.5 shadow-sm flex flex-col justify-between gap-2.5 shrink-0">
                  <p className="font-heading font-bold text-[13px] sm:text-[14px] leading-snug text-[#2B171D] line-clamp-4">
                    {testimonial.quote}
                  </p>

                  {/* Stars + Circular Play Trigger */}
                  <div className="flex items-center justify-between pt-0.5">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${theme.starClass}`} />
                      ))}
                    </div>

                    {hasVideo ? (
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-200 group-hover:scale-110 shrink-0 ${theme.playClass}`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-[#FAF6EE] flex items-center justify-center shrink-0">
                        <Quote className="w-3.5 h-3.5 text-[#7B1131]" />
                      </div>
                    )}
                  </div>
                </div>

                {/* ── 3. Lower Section: Clickable Parent Thumbnail + Floating Name Pill ── */}
                <div className="relative z-10 flex-1 mt-2.5 flex flex-col justify-end min-h-0">
                  <div className={`relative w-full h-full rounded-2xl overflow-hidden border shadow-sm bg-black/10 ${theme.photoBorder}`}>
                    <img
                      src={imageSrc}
                      alt={testimonial.author}
                      onError={(e) => {
                        const img = e.currentTarget;
                        if (img.src !== window.location.origin + placeholderThumb) {
                          img.src = placeholderThumb;
                        }
                      }}
                      className="w-full h-full object-cover object-[50%_18%] block group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/45 via-black/15 to-transparent pointer-events-none" />
                  </div>

                  {/* Floating Colored Parent Label Pill at Bottom */}
                  <div className={`relative z-20 -mt-7 mx-auto w-[92%] rounded-xl px-3 py-2 text-center shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5 ${theme.pillBg}`}>
                    <p className="font-heading font-extrabold text-[11.5px] sm:text-xs leading-tight truncate">
                      {testimonial.author}
                    </p>
                    {testimonial.serviceOrProduct && (
                      <p className={`text-[9.5px] font-medium leading-tight truncate mt-0.5 ${theme.pillSub}`}>
                        {testimonial.serviceOrProduct}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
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

            {/* Video Player Embed / Direct Video */}
            {isDirectVideo(activeVideo.url) ? (
              <video
                src={activeVideo.url}
                controls
                autoPlay
                className="w-full h-full object-contain"
              />
            ) : (
              <iframe
                src={`https://www.youtube.com/embed/${extractYouTubeId(activeVideo.url)}?autoplay=1&rel=0`}
                title={activeVideo.author}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default TestimonialCarousel;
