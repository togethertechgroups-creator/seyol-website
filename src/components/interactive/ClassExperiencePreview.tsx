'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';

export const ClassExperiencePreview: React.FC = () => {
  const [trailerOpen, setTrailerOpen] = useState(false);

  return (
    <div className="w-full font-sans">
      {/* ── Wide Video Preview Banner with Background Image ── */}
      <div className="w-full relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-warm-xl border border-[#7B1131]/30 bg-[#3B0616] min-h-[340px] sm:min-h-[380px] md:min-h-[420px] flex items-center">
        {/* Background Photo + Maroon Gradient Overlay */}
        <img
          src="/images/training-maternity-support.jpg"
          alt="Preview the SEYOL Learning Experience"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#2D0411]/95 via-[#5A0D24]/82 to-[#7B1131]/40 pointer-events-none"
          aria-hidden="true"
        />

        {/* Content Box Overlaid on the Left */}
        <div className="relative z-10 p-6 sm:p-10 md:p-14 lg:p-16 max-w-2xl text-left space-y-4">
          {/* Main Preview Title */}
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-[42px] text-white tracking-tight leading-[1.18] drop-shadow-md">
            Preview the SEYOL{' '}
            <span
              className="font-serif italic font-bold text-[#E8C574]"
              style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
            >
              Learning Experience
            </span>
          </h2>

          {/* SEYOL Gold Stars Rating */}
          <div className="flex items-center gap-2.5 pt-1">
            <div className="flex items-center text-[#E8C574] text-base sm:text-lg tracking-widest">
              ★★★★★
            </div>
            <span className="text-xs sm:text-sm font-semibold text-[#F5D793] tracking-wide">
              5,238 reviews
            </span>
          </div>

          {/* Action Buttons in SEYOL Template Colours */}
          <div className="flex flex-wrap items-center gap-3.5 pt-3">
            <a
              href="#directory"
              className="px-7 sm:px-9 py-3.5 rounded-full bg-[#FAF6EE] hover:bg-white text-[#7B1131] font-heading font-bold text-xs sm:text-sm tracking-wide transition-all shadow-warm-md hover:scale-105 active:scale-95 cursor-pointer text-center inline-block"
            >
              Explore Our Classes
            </a>

            <button
              type="button"
              onClick={() => setTrailerOpen(true)}
              className="px-6 sm:px-8 py-3.5 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide border border-white/40 transition-all flex items-center justify-center gap-2 hover:scale-105 active:scale-95 cursor-pointer shadow-warm-md"
            >
              <span>Watch Class Preview</span>
              <span className="text-xs text-[#E8C574]">▶</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Interactive Video Preview Modal (Walkthrough Bar Removed) ── */}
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
              type="button"
              onClick={() => setTrailerOpen(false)}
              aria-label="Close Preview"
              className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md border border-white/30 transition-all cursor-pointer shadow-lg"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Player */}
            <div className="aspect-video w-full bg-black flex items-center justify-center relative">
              <video
                controls
                autoPlay
                playsInline
                poster="/images/training-maternity-support.jpg"
                className="w-full h-full object-contain"
                src="/assets4/video_project_8.mp4"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassExperiencePreview;
