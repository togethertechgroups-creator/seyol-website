'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Play, 
  ExternalLink, 
  ChevronLeft, 
  ChevronRight,
  Instagram,
  Youtube,
  Sparkles
} from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';

export interface SocialLearningVideo {
  id: number;
  platform: 'Instagram' | 'TikTok' | 'YouTube Shorts' | 'Facebook';
  platformTag: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  url: string;
}

const LEARNING_VIDEOS: SocialLearningVideo[] = [
  {
    id: 1,
    platform: 'Instagram',
    platformTag: 'INSTAGRAM REELS',
    title: 'Simple Newborn Care Tips',
    description: 'Everyday gentle handling and feeding cues to care for your baby.',
    thumbnail: '/images/seyol-instagram-1.jpg',
    duration: '00:45',
    url: 'https://www.instagram.com/',
  },
  {
    id: 2,
    platform: 'TikTok',
    platformTag: 'TIKTOK',
    title: 'Baby Massage Basics',
    description: 'Gentle strokes and colic relief techniques demonstrated step-by-step.',
    thumbnail: '/images/seyol-tiktok-1.jpg',
    duration: '00:38',
    url: 'https://www.tiktok.com/',
  },
  {
    id: 3,
    platform: 'YouTube Shorts',
    platformTag: 'YOUTUBE SHORTS',
    title: 'Pregnancy Care Essentials',
    description: 'Quick trimester movement and comfort tips for expectant mothers.',
    thumbnail: '/images/seyol-youtube-1.jpg',
    duration: '00:58',
    url: 'https://www.youtube.com/',
  },
  {
    id: 4,
    platform: 'Facebook',
    platformTag: 'FACEBOOK WATCH',
    title: 'Understanding Newborn Needs',
    description: 'Decoding baby crying signals, sleep signs and soothing rhythms.',
    thumbnail: '/images/seyol-facebook-1.jpg',
    duration: '01:10',
    url: 'https://www.facebook.com/',
  },
  {
    id: 5,
    platform: 'Instagram',
    platformTag: 'INSTAGRAM REELS',
    title: 'Postpartum Self-Care',
    description: 'Small, restorative daily rituals to support your sacred 40-day healing.',
    thumbnail: '/images/seyol-instagram-2.jpg',
    duration: '00:42',
    url: 'https://www.instagram.com/',
  },
  {
    id: 6,
    platform: 'YouTube Shorts',
    platformTag: 'YOUTUBE SHORTS',
    title: "Preparing for Baby's Arrival",
    description: 'A quick guide to hospital bag packing and sanctuary nursery setup.',
    thumbnail: '/images/seyol-youtube-2.jpg',
    duration: '00:55',
    url: 'https://www.youtube.com/',
  },
];

export default function FreeBiteSizedLearning() {
  const { resourcesFreeLearningData } = useCmsContent();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const rawVideos = (resourcesFreeLearningData?.videos && resourcesFreeLearningData.videos.length > 0)
    ? resourcesFreeLearningData.videos
    : LEARNING_VIDEOS;

  // Duplicate for continuous seamless infinite loop
  const displayVideos = rawVideos.length >= 3 
    ? [...rawVideos, ...rawVideos, ...rawVideos]
    : [...rawVideos, ...rawVideos, ...rawVideos, ...rawVideos, ...rawVideos];

  // Smooth continuous auto-scroll
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationFrameId: number;
    const speed = 0.85; // pixels per frame

    const step = () => {
      if (!isPaused && el) {
        el.scrollLeft += speed;
        // When we scrolled through half of the duplicate contents, smoothly wrap around
        const maxScroll = el.scrollWidth / 2;
        if (el.scrollLeft >= maxScroll) {
          el.scrollLeft -= maxScroll;
        }
      }
      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const handleManualScroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = 300;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section 
      id="free-bite-sized-learning"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10 font-sans">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
              {resourcesFreeLearningData?.sectionTitle ? (
                resourcesFreeLearningData.sectionTitle
              ) : (
                <>
                  Free Bite-Sized{' '}
                  <span
                    className="italic font-serif text-[#7B1131]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    Learning
                  </span>
                </>
              )}
            </h2>

            <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] leading-relaxed">
              {resourcesFreeLearningData?.sectionSubtitle || 'Got two minutes? Watch quick tips, real-time demonstrations and everyday care practices from SEYOL across your favourite social platforms.'}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center space-x-2 self-start md:self-end">
            <button
              type="button"
              onClick={() => handleManualScroll('left')}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full bg-white border border-[#E0D4C7] hover:border-[#7B1131] text-[#3A1D1D] hover:text-[#7B1131] flex items-center justify-center transition-all shadow-xs cursor-pointer hover:scale-105"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => handleManualScroll('right')}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full bg-white border border-[#E0D4C7] hover:border-[#7B1131] text-[#3A1D1D] hover:text-[#7B1131] flex items-center justify-center transition-all shadow-xs cursor-pointer hover:scale-105"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auto-scrolling Video Cards Carousel (no white box below, full video card) */}
        <div 
          className="relative w-full"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {/* Scrolling Track */}
          <div
            ref={scrollRef}
            className="flex items-center gap-5 sm:gap-6 overflow-x-auto no-scrollbar py-3 px-1 scroll-smooth cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {displayVideos.map((video, index) => (
              <a
                key={`${video.id}-${index}`}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative shrink-0 w-[240px] sm:w-[270px] md:w-[290px] aspect-[9/14] rounded-3xl overflow-hidden border border-[#EAE1D5] hover:border-[#7B1131] shadow-[0_6px_25px_rgba(58,29,29,0.08)] hover:shadow-[0_18px_40px_rgba(123,17,49,0.22)] transition-all duration-300 transform hover:-translate-y-1.5 block select-none bg-[#240810]"
              >
                {/* Full Video Thumbnail Image */}
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                />

                {/* Dark Vignette Overlay for Crisp Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/40 group-hover:via-black/35 transition-colors pointer-events-none" />

                {/* Top-Left: Platform Tag Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-heading font-extrabold uppercase tracking-wider bg-white/95 text-[#7B1131] shadow-xs backdrop-blur-xs">
                    {video.platform === 'Instagram' && <Instagram className="w-3 h-3 text-[#7B1131]" />}
                    {video.platform === 'YouTube Shorts' && <Youtube className="w-3 h-3 text-red-600" />}
                    <span>{video.platformTag}</span>
                  </span>
                </div>

                {/* Top-Right: External Link Icon */}
                <div className="absolute top-4 right-4 z-10 w-7 h-7 rounded-full bg-black/50 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-[#7B1131] transition-all">
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>

                {/* Center: Circular Play Button (Identical to 2nd Image) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                  <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-[#7B1131]/90 group-hover:bg-[#7B1131] text-white flex items-center justify-center border-2 border-white/80 shadow-2xl group-hover:scale-115 transition-transform duration-300">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white ml-0.5 text-white" />
                  </div>
                </div>

                {/* Bottom-Right: Duration Badge */}
                <div className="absolute bottom-4 right-4 z-10">
                  <span className="inline-block px-2 py-0.5 rounded-md bg-black/80 text-[10px] font-bold text-white tracking-wider backdrop-blur-xs border border-white/10">
                    {video.duration}
                  </span>
                </div>

                {/* Bottom Content: Overlaid directly on video (No white box below) */}
                <div className="absolute bottom-4 left-4 right-18 z-10 space-y-1 text-left text-white">
                  <h3 className="font-heading text-sm sm:text-base font-extrabold leading-snug drop-shadow-md group-hover:text-[#F5DEB3] transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-[11px] text-[#F2E2DD] line-clamp-1 font-light drop-shadow-sm">
                    {video.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#C8A45D] uppercase tracking-wider pt-0.5 group-hover:translate-x-1 transition-transform">
                    <span>Watch Video</span>
                    <span>↗</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
