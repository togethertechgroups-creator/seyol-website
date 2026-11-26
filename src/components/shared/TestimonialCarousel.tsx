'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Play,
  Video,
  X,
  Sparkles,
  Heart
} from 'lucide-react';
import { useAdminData, extractYouTubeId } from '../../context/AdminDataContext';
import { Testimonial } from '../../types';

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
  subtitle = 'Real experiences from families who have welcomed SEYOL into their motherhood and parenting journey.'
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

  // Fallback approved images if a testimonial doesn't have a thumbnail
  const fallbackThumbnails = [
    'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800',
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
            const hasVideo = Boolean(vidId || isDirectVideo(testimonial.youtubeUrl));
            const cardThemeIndex = idx % 4;

            // Thumbnail selection
            const imageSrc =
              testimonial.thumbnailImage ||
              (vidId ? `https://img.youtube.com/vi/${vidId}/hqdefault.jpg` : fallbackThumbnails[idx % fallbackThumbnails.length]);

            // Branded Vibrant Reel/Story Themes matching Maasi reference aesthetic
            const themes = [
              {
                // Theme 0: Deep Imperial Maroon
                bgClass: 'bg-[#7B1131]',
                heartColor: 'text-[#E8C574]',
                pillBg: 'bg-[#FAF4EB]/95',
                pillAuthor: 'text-[#2B1810]',
                pillSubtitle: 'text-[#7B1131]',
                playBg: 'bg-[#1C1C1E]',
                playHover: 'group-hover:bg-[#5A0C24]',
                doodleCurve: 'text-[#E8C574]/20',
                reverseLayout: false, // stars left, play right
              },
              {
                // Theme 1: Deep Royal Midnight Berry
                bgClass: 'bg-[#520B20]',
                heartColor: 'text-[#F3B3C4]',
                pillBg: 'bg-[#FFF5F7]/95',
                pillAuthor: 'text-[#2B1810]',
                pillSubtitle: 'text-[#8B1D3D]',
                playBg: 'bg-[#1C1C1E]',
                playHover: 'group-hover:bg-[#7B1131]',
                doodleCurve: 'text-[#F3B3C4]/20',
                reverseLayout: true, // play left, stars right (like card 3 & 4 in reference)
              },
              {
                // Theme 2: Vibrant Crimson Plum
                bgClass: 'bg-[#851E3E]',
                heartColor: 'text-[#FDE68A]',
                pillBg: 'bg-[#FFFBF5]/95',
                pillAuthor: 'text-[#2B1810]',
                pillSubtitle: 'text-[#69142E]',
                playBg: 'bg-[#1C1C1E]',
                playHover: 'group-hover:bg-[#520B20]',
                doodleCurve: 'text-[#FDE68A]/20',
                reverseLayout: false,
              },
              {
                // Theme 3: Warm Cabernet Wine
                bgClass: 'bg-[#69182E]',
                heartColor: 'text-[#FCE7F3]',
                pillBg: 'bg-[#FFF9F2]/95',
                pillAuthor: 'text-[#2B1810]',
                pillSubtitle: 'text-[#7B1131]',
                playBg: 'bg-[#1C1C1E]',
                playHover: 'group-hover:bg-[#851E3E]',
                doodleCurve: 'text-[#FCE7F3]/20',
                reverseLayout: true,
              },
            ];

            const theme = themes[cardThemeIndex];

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
                className={`snap-start w-[285px] sm:w-[315px] md:w-[335px] h-[520px] sm:h-[550px] rounded-[32px] p-4 sm:p-5 flex flex-col justify-between flex-shrink-0 transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden shadow-warm-lg hover:shadow-warm-2xl cursor-pointer select-none ${theme.bgClass}`}
              >
                {/* ── Background Decorative Organic Doodles (Inspired by reference) ── */}
                <div className="absolute -right-6 bottom-20 w-40 h-40 pointer-events-none select-none opacity-25">
                  <svg viewBox="0 0 100 100" fill="none" className={`w-full h-full ${theme.doodleCurve}`}>
                    <path
                      d="M20,80 Q50,20 80,80 T140,80"
                      stroke="currentColor"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="absolute -left-10 top-24 w-32 h-32 pointer-events-none select-none opacity-15">
                  <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-white">
                    <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="8" strokeDasharray="10 10" />
                  </svg>
                </div>

                {/* ── 1. Top Bar: "seyol" Brand Wordmark & Outline Heart Doodle ── */}
                <div className="flex items-center justify-between z-10 relative px-1 pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-heading font-black text-xl sm:text-[22px] tracking-tight text-white">
                      seyol
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse" />
                  </div>

                  {/* Outline Heart Doodle */}
                  <svg
                    className={`w-6 h-6 sm:w-7 sm:h-7 ${theme.heartColor} transition-transform duration-300 group-hover:scale-110`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>

                {/* ── 2. Floating White Speech-Bubble Card (Upper Section) ── */}
                <div className="bg-white text-[#2B1810] rounded-[22px] p-4 sm:p-4.5 shadow-lg border border-black/5 relative z-10 space-y-3 mt-2 flex flex-col justify-between min-h-[145px] sm:min-h-[155px]">
                  {/* Testimonial Quote Text */}
                  <p className="font-sans font-medium text-[13px] sm:text-[13.5px] leading-snug tracking-tight text-[#2B1810] line-clamp-4">
                    {testimonial.quote}
                  </p>

                  {/* Bottom Row of Speech Bubble: 5 Stars & Dark Circular Play Button */}
                  <div
                    className={`flex items-center justify-between pt-1 border-t border-stone-100/90 ${
                      theme.reverseLayout ? 'flex-row-reverse' : ''
                    }`}
                  >
                    {/* 5 Stars */}
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#1F1F1F] text-[#1F1F1F]" />
                      ))}
                    </div>

                    {/* Circular Play Button */}
                    {hasVideo ? (
                      <div
                        aria-label={`Watch video story of ${testimonial.author}`}
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full ${theme.playBg} ${theme.playHover} text-white flex items-center justify-center shadow-md transition-all duration-200 group-hover:scale-110 ring-2 ring-black/5`}
                      >
                        <Play className="w-4 h-4 fill-white ml-0.5 group-hover:scale-110 transition-transform" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center">
                        <Quote className="w-3.5 h-3.5 text-[#7B1131] opacity-70" />
                      </div>
                    )}
                  </div>
                </div>

                {/* ── 3. Lower Section: Parent/Family Photo + Floating Pill Badges ── */}
                <div className="relative w-full h-[235px] sm:h-[260px] -mx-4 -mb-4 sm:-mx-5 sm:-mb-5 mt-3 overflow-hidden rounded-b-[30px] group/photo">
                  {/* Photo / Video Thumbnail */}
                  <img
                    src={imageSrc}
                    alt={testimonial.author}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient Overlay for Crisp Pill Text Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent pointer-events-none" />

                  {/* Floating Pill Badges at Bottom (Identical to reference) */}
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end gap-1.5 z-10 pointer-events-none">
                    {/* Primary Name & Role Pill */}
                    <div
                      className={`${theme.pillBg} backdrop-blur-md rounded-2xl px-3.5 py-1.5 shadow-md border border-white/40 max-w-[85%]`}
                    >
                      <p
                        className={`font-heading font-extrabold text-[12.5px] sm:text-[13px] ${theme.pillAuthor} leading-tight truncate`}
                      >
                        {testimonial.author}
                      </p>
                      {testimonial.serviceOrProduct ? (
                        <p
                          className={`font-sans font-medium text-[10.5px] sm:text-[11px] ${theme.pillSubtitle} leading-tight truncate mt-0.5`}
                        >
                          {testimonial.serviceOrProduct}
                        </p>
                      ) : testimonial.location ? (
                        <p
                          className={`font-sans font-medium text-[10.5px] sm:text-[11px] ${theme.pillSubtitle} leading-tight truncate mt-0.5`}
                        >
                          {testimonial.location}
                        </p>
                      ) : null}
                    </div>

                    {/* Verified Parent Tag Badge */}
                    {testimonial.verifiedParent && (
                      <div className="bg-white/95 backdrop-blur-md rounded-full px-2.5 py-1 shadow-sm border border-white/40 flex items-center gap-1">
                        <Heart className="w-2.5 h-2.5 fill-[#7B1131] text-[#7B1131]" />
                        <span className="text-[10px] font-heading font-bold text-[#7B1131]">Verified</span>
                      </div>
                    )}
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
