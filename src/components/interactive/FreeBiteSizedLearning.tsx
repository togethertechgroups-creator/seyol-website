'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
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

  const rawVideos =
    resourcesFreeLearningData?.videos && resourcesFreeLearningData.videos.length > 0
      ? resourcesFreeLearningData.videos
      : LEARNING_VIDEOS;

  // Duplicate for continuous seamless infinite loop
  const displayVideos =
    rawVideos.length >= 3
      ? [...rawVideos, ...rawVideos, ...rawVideos]
      : [...rawVideos, ...rawVideos, ...rawVideos, ...rawVideos, ...rawVideos];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationFrameId: number;
    const speed = 0.85;

    const step = () => {
      if (!isPaused && el) {
        el.scrollLeft += speed;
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

  const sectionHeading =
    resourcesFreeLearningData?.sectionTitle || 'Free Bite-Sized Learning by SEYOL';

  return (
    <section
      id="free-bite-sized-learning"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-8 sm:space-y-10 font-sans">
        {/* Centered Heading with "Learning" in Times New Roman italic */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {sectionHeading.includes('Learning') ? (
              <>
                {sectionHeading.split('Learning')[0]}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Learning
                </span>
                {sectionHeading.split('Learning').slice(1).join('Learning')}
              </>
            ) : (
              sectionHeading
            )}
          </h2>

          <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] leading-relaxed max-w-2xl mx-auto">
            {resourcesFreeLearningData?.sectionSubtitle ||
              'Got two minutes? Watch quick tips, real-time demonstrations and everyday care practices from SEYOL across your favourite social platforms.'}
          </p>
        </div>

        {/* Auto-scrolling Video Cards Carousel */}
        <div
          className="relative w-full"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div
            ref={scrollRef}
            className="flex items-start gap-5 sm:gap-6 overflow-x-auto no-scrollbar py-3 px-1 scroll-smooth cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {displayVideos.map((video, index) => (
              <div
                key={`${video.id}-${index}`}
                className="shrink-0 w-[240px] sm:w-[270px] md:w-[290px] flex flex-col select-none"
              >
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-full aspect-[9/14] rounded-3xl overflow-hidden border border-[#EAE1D5] hover:border-[#7B1131] shadow-[0_6px_25px_rgba(58,29,29,0.08)] hover:shadow-[0_18px_40px_rgba(123,17,49,0.22)] transition-all duration-300 transform hover:-translate-y-1.5 block bg-[#240810]"
                >
                  {/* Thumbnail Image */}
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                  />

                  {/* Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/25 group-hover:via-black/30 transition-colors pointer-events-none" />

                  {/* Center Play Icon: slightly larger outer circular outline, inner triangle unchanged */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                    <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full bg-[#7B1131]/90 group-hover:bg-[#7B1131] text-white flex items-center justify-center border-2 border-white/85 shadow-2xl group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white ml-0.5 text-white" />
                    </div>
                  </div>

                  {/* Bottom-Right Duration Badge */}
                  <div className="absolute bottom-4 right-4 z-10">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-black/80 text-[10px] font-bold text-white tracking-wider backdrop-blur-xs border border-white/10">
                      {video.duration}
                    </span>
                  </div>

                  {/* Bottom Title Only in Cream (#FAF6EE) by Default */}
                  <div className="absolute bottom-4 left-4 right-16 z-10 text-left">
                    <h3
                      className="font-heading text-sm sm:text-base font-extrabold leading-snug drop-shadow-md text-[#FAF6EE] line-clamp-2"
                      style={{ color: '#FAF6EE' }}
                    >
                      {video.title}
                    </h3>
                  </div>
                </a>

                {/* CMS-editable description displayed cleanly below the video card (not overlaid on thumbnail) */}
                {video.description && (
                  <p className="mt-3 px-1 text-xs text-[#6E5652] leading-relaxed line-clamp-2">
                    {video.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
