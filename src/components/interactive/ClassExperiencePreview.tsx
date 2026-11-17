'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Play, X, Star, ArrowRight } from 'lucide-react';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';

export const ClassExperiencePreview: React.FC = () => {
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [videoSource, setVideoSource] = useState<'youtube' | 'local'>('youtube');
  const { openEnquiry } = useQuickEnquiry();

  return (
    <div className="w-full space-y-8 font-sans">
      
      {/* ── Section Heading with 'Learning Experience' in Times New Roman italics ── */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#2D2422] tracking-tight leading-[1.18]">
          Preview the SEYOL <span className="font-serif italic font-normal text-[#7B1131]" style={{ fontFamily: '"Times New Roman", Times, serif' }}>Learning Experience</span>
        </h2>
        <p className="font-sans text-xs sm:text-sm md:text-base text-[#5C504D] max-w-xl mx-auto leading-relaxed">
          See what happens inside our live workshops: doll simulations, partner coaching, clear anatomical slides, and supportive small-group interaction.
        </p>
      </div>

      {/* ── Wide Video Preview Banner ── */}
      <div className="w-full relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-warm-xl border border-[#8B1E3F]/40 bg-gradient-to-br from-[#7B1131] via-[#5A0D24] to-[#380616] min-h-[340px] sm:min-h-[380px] md:min-h-[400px] flex items-center">
        
        {/* Ambient Decorative Accents */}
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-[#C8A45D]/15 blur-3xl pointer-events-none" />
        <div className="absolute right-1/4 -bottom-20 w-72 h-72 rounded-full bg-white/5 blur-2xl pointer-events-none" />

        {/* Content Box Overlaid on the Left */}
        <div className="relative z-10 p-6 sm:p-10 md:p-14 lg:p-16 max-w-2xl text-left space-y-4">
          
          {/* Main Title */}
          <h3 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-[38px] text-white tracking-tight leading-[1.2] drop-shadow-md">
            The Ultimate Hands-On Care Suite: Newborn Care, Infant Bodywork &amp; Birth Wisdom
          </h3>

          {/* Teal Stars Rating & Review Count (Exact match to reference image) */}
          <div className="flex items-center gap-2 pt-1">
            <div className="flex items-center text-[#2DD4BF] text-base sm:text-lg tracking-widest">
              ★★★★★
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#2DD4BF] tracking-wide">
              5,238 reviews
            </span>
          </div>

          {/* Action Buttons: Explore Our Classes & Watch Class Preview */}
          <div className="flex flex-wrap items-center gap-3.5 pt-3">
            <a
              href="#directory"
              className="px-7 sm:px-9 py-3 sm:py-3.5 rounded-lg sm:rounded-xl bg-[#E85042] hover:bg-[#D43D2F] text-white font-bold text-xs sm:text-sm tracking-wide transition-all shadow-md hover:scale-105 active:scale-95 cursor-pointer text-center inline-block"
            >
              Explore Our Classes
            </a>

            <button
              type="button"
              onClick={() => {
                setVideoSource('youtube');
                setTrailerOpen(true);
              }}
              className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-lg sm:rounded-xl bg-white/30 hover:bg-white/40 text-white font-bold text-xs sm:text-sm tracking-wide backdrop-blur-md border border-white/40 transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
            >
              <span>Watch Class Preview</span>
              <span className="text-xs">▶</span>
            </button>
          </div>

        </div>

      </div>

      {/* ── Interactive Video Trailer Modal with Working Placeholder Video ── */}
      {trailerOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setTrailerOpen(false)}
        >
          <div 
            className="relative w-full max-w-4xl bg-black rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Close Button */}
            <button
              onClick={() => setTrailerOpen(false)}
              aria-label="Close Preview"
              className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md border border-white/30 transition-all cursor-pointer shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Player (Responsive 16:9 Aspect Ratio) */}
            <div className="aspect-video w-full bg-black flex items-center justify-center relative">
              {videoSource === 'youtube' ? (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?autoplay=1&rel=0&modestbranding=1"
                  title="SEYOL Masterclass Experience Walkthrough"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <video
                  controls
                  autoPlay
                  playsInline
                  poster="/images/seyol-learning-banner.jpg"
                  className="w-full h-full object-contain"
                  src="/assets4/video_project_8.mp4"
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>

            {/* Modal Bottom Bar with Source Selector */}
            <div className="p-4 sm:p-5 bg-[#1F0A11] flex flex-col sm:flex-row items-center justify-between gap-3 text-white border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full sm:w-auto">
                {/* Source Switcher */}
                <div className="inline-flex p-1 rounded-lg bg-white/10 border border-white/15 text-xs self-start sm:self-auto">
                  <button
                    onClick={() => setVideoSource('youtube')}
                    className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                      videoSource === 'youtube'
                        ? 'bg-[#E85042] text-white shadow-xs'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Class Walkthrough
                  </button>
                  <button
                    onClick={() => setVideoSource('local')}
                    className={`px-3 py-1 rounded-md font-bold transition-all cursor-pointer ${
                      videoSource === 'local'
                        ? 'bg-[#E85042] text-white shadow-xs'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    Studio Footage
                  </button>
                </div>

                <div>
                  <h4 className="font-heading font-bold text-sm text-white">
                    SEYOL Masterclass Experience Walkthrough
                  </h4>
                  <p className="text-[11px] text-white/70">
                    Live cohort simulations, weighted doll guidance &amp; partner counterpressure.
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setTrailerOpen(false);
                  openEnquiry({ serviceTitle: 'Enquiry from Experience Video Trailer' });
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#E85042] hover:bg-[#D43D2F] text-white font-bold text-xs transition-all whitespace-nowrap cursor-pointer shadow-xs text-center"
              >
                Join Next Cohort
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default ClassExperiencePreview;