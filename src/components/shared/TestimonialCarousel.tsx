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
}

export const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({
  id = 'trusted-by-families',
  filterStage = 'all',
  heading,
  subtitle = 'Hear from families who chose SEYOL in different stages of their parenthood journey.'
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
    '/images/sey-family-review.jpg',
    '/images/our-story/priya-arjun.jpg',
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
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full font-sans relative overflow-hidden border-b border-cream-border/60"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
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
              rawThumb && !rawThumb.includes('img.youtube.com')
                ? rawThumb
                : placeholderThumb;

            // Attractive coloured horizontal card themes harmonized with SEYOL branding
            const themes = [
              {
                // Theme 0: Soft Blush Rose
                bgClass: 'bg-[#F5E1DF] border border-[#E5C4C0]',
                quoteClass: 'text-[#3A1D1D]',
                metaClass: 'text-[#7B1131]',
                dividerClass: 'border-[#7B1131]/15',
                starClass: 'fill-[#C89B3C] text-[#C89B3C]',
                playClass: 'bg-[#7B1131] text-white hover:bg-[#5A0C24] ring-white/80',
              },
              {
                // Theme 1: Signature SEYOL Maroon
                bgClass: 'bg-[#7B1131] border border-[#5A0C24]',
                quoteClass: 'text-white/95',
                metaClass: 'text-[#F6DEC6]',
                dividerClass: 'border-white/15',
                starClass: 'fill-[#E8C574] text-[#E8C574]',
                playClass: 'bg-white text-[#7B1131] hover:bg-[#FAF4EB] ring-white/40',
              },
              {
                // Theme 2: Botanical Sage Mist
                bgClass: 'bg-[#DCE6DF] border border-[#BECDCE]',
                quoteClass: 'text-[#1F352A]',
                metaClass: 'text-[#2E5442]',
                dividerClass: 'border-[#1F352A]/15',
                starClass: 'fill-[#C89B3C] text-[#C89B3C]',
                playClass: 'bg-[#2E5442] text-white hover:bg-[#1F3A2D] ring-white/80',
              },
              {
                // Theme 3: Warm Saffron Cream
                bgClass: 'bg-[#F7ECD7] border border-[#E5D3B3]',
                quoteClass: 'text-[#3A1D1D]',
                metaClass: 'text-[#7B1131]',
                dividerClass: 'border-[#3A1D1D]/15',
                starClass: 'fill-[#C89B3C] text-[#C89B3C]',
                playClass: 'bg-[#7B1131] text-white hover:bg-[#5A0C24] ring-white/80',
              },
              {
                // Theme 4: Deep Plum Berry
                bgClass: 'bg-[#581931] border border-[#421024]',
                quoteClass: 'text-white/95',
                metaClass: 'text-[#F6DEC6]',
                dividerClass: 'border-white/15',
                starClass: 'fill-[#E8C574] text-[#E8C574]',
                playClass: 'bg-white text-[#581931] hover:bg-[#FAF4EB] ring-white/40',
              },
              {
                // Theme 5: Warm Lavender Mauve
                bgClass: 'bg-[#EAE2EE] border border-[#D4C6DC]',
                quoteClass: 'text-[#31203B]',
                metaClass: 'text-[#61346B]',
                dividerClass: 'border-[#31203B]/15',
                starClass: 'fill-[#C89B3C] text-[#C89B3C]',
                playClass: 'bg-[#61346B] text-white hover:bg-[#492552] ring-white/80',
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
                className={`snap-start w-[285px] sm:w-[315px] md:w-[335px] h-[420px] sm:h-[440px] rounded-[28px] flex flex-col justify-between flex-shrink-0 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden shadow-warm-lg hover:shadow-warm-2xl cursor-pointer select-none ${theme.bgClass}`}
              >
                {/* ── 1. Review Quote & Video Play Controls ── */}
                <div className="p-4 sm:p-5 pb-3 flex flex-col justify-between flex-1 relative z-10 space-y-2.5">
                  {/* Testimonial Quote Text */}
                  <p className={`font-sans font-medium text-[13px] sm:text-[13.5px] leading-relaxed tracking-normal line-clamp-4 ${theme.quoteClass}`}>
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>

                  {/* Bottom Row: 5 Stars & Video Play Indicator */}
                  <div className={`flex items-center justify-between pt-2 border-t ${theme.dividerClass}`}>
                    <div className="space-y-0.5 min-w-0 pr-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 ${theme.starClass}`} />
                        ))}
                      </div>
                      <p className={`text-[11px] font-heading font-bold truncate ${theme.metaClass}`}>
                        {testimonial.author}
                      </p>
                    </div>

                    {hasVideo ? (
                      <div
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-110 ring-2 shrink-0 ${theme.playClass}`}
                      >
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center shrink-0">
                        <Quote className="w-3.5 h-3.5 opacity-80" />
                      </div>
                    )}
                  </div>
                </div>

                {/* ── 2. Lower Section: Clickable Family Thumbnail with Video Play Overlay ── */}
                <div className="relative w-full h-[195px] sm:h-[210px] overflow-hidden shrink-0 group/photo bg-black/10">
                  <img
                    src={imageSrc}
                    alt={testimonial.author}
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.src !== window.location.origin + placeholderThumb) {
                        img.src = placeholderThumb;
                      }
                    }}
                    className="w-full h-full object-cover object-[50%_20%] block group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {hasVideo && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent flex items-center justify-center transition-opacity duration-300">
                      <div className="w-12 h-12 rounded-full bg-white/90 group-hover:bg-[#7B1131] text-[#7B1131] group-hover:text-white flex items-center justify-center shadow-xl ring-4 ring-white/35 transition-all duration-300 group-hover:scale-110">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>
                  )}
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
