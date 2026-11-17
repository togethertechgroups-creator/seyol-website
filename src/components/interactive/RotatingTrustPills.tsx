'use client';

import React, { useState, useEffect } from 'react';
import { Flower2, ShieldCheck, Award } from 'lucide-react';

interface TrustPill {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PILLS: TrustPill[] = [
  {
    id: 'doulas',
    title: 'Certified Doulas',
    subtitle: 'Vetted Birth & Postnatal Care',
    icon: Flower2,
  },
  {
    id: 'agency',
    title: 'Licensed Employment Agency',
    subtitle: 'MOM Licensed & Verified',
    icon: ShieldCheck,
  },
  {
    id: 'acra',
    title: 'ACRA-Registered Company',
    subtitle: 'Singapore Regulated & Compliant',
    icon: Award,
  },
];

export const RotatingTrustPills: React.FC = () => {
  // Start with index 1 (Licensed Employment Agency) in center, matching default reference
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLS.length);
    }, 2800);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div 
      className="relative z-10 w-full h-[175px] flex items-center justify-center select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Verified SEYOL Accreditations"
    >
      {PILLS.map((pill, index) => {
        const Icon = pill.icon;
        // Position relative to activeIndex: 0 = center (active), 1 = bottom, 2 = top
        const position = (index - activeIndex + PILLS.length) % PILLS.length;
        const isCenter = position === 0;
        const isBottom = position === 1;
        const isTop = position === 2;

        let slotStyles = '';
        let iconStyles = '';
        let transformStyle = '';
        let zIndex = 10;

        if (isCenter) {
          slotStyles = 'bg-white text-[#3A1D1D] border-white shadow-[0_16px_36px_rgba(0,0,0,0.38)] w-[98%] max-w-[290px] py-3 px-4';
          iconStyles = 'w-8 h-8 bg-[#FAF0EB] text-[#7B1131] shadow-xs';
          transformStyle = 'translate3d(0, 0, 0) scale(1.04)';
          zIndex = 30;
        } else if (isTop) {
          slotStyles = 'bg-[#4E081B]/85 border-white/20 text-white shadow-md w-[88%] max-w-[270px] py-2.5 px-3.5 backdrop-blur-sm';
          iconStyles = 'w-7 h-7 bg-[#7B1131] text-cream-light border border-white/30 shadow-inner';
          transformStyle = 'translate3d(0, -52px, 0) scale(0.92)';
          zIndex = 10;
        } else {
          // Bottom slot
          slotStyles = 'bg-gradient-to-r from-[#FAF6EE] to-[#EFE5D8] border-white/60 text-[#3A1D1D] shadow-md w-[90%] max-w-[275px] py-2.5 px-3.5';
          iconStyles = 'w-7 h-7 bg-[#C8A45D]/25 text-[#7B1131]';
          transformStyle = 'translate3d(0, 52px, 0) scale(0.94)';
          zIndex = 15;
        }

        return (
          <div
            key={pill.id}
            onClick={() => setActiveIndex(index)}
            style={{
              transform: transformStyle,
              zIndex,
            }}
            className={`absolute rounded-2xl border transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex items-center gap-3 cursor-pointer ${slotStyles}`}
          >
            {/* Pill Icon */}
            <div className={`rounded-full flex items-center justify-center shrink-0 transition-all duration-700 ${iconStyles}`}>
              <Icon className={isCenter ? 'w-4 h-4' : 'w-3.5 h-3.5'} />
            </div>

            {/* Pill Text Content */}
            <div className="flex flex-col min-w-0">
              <span 
                className={`text-xs font-heading font-extrabold tracking-wide truncate transition-colors duration-500 ${
                  isCenter ? 'text-[#7B1131] sm:text-[13px]' : isTop ? 'text-white' : 'text-[#3A1D1D]'
                }`}
              >
                {pill.title}
              </span>

              {/* Smoothly expanding subtitle for featured center position */}
              <span
                className={`text-[10px] font-sans leading-tight transition-all duration-500 overflow-hidden truncate ${
                  isCenter 
                    ? 'max-h-5 opacity-80 mt-0.5 text-[#7B1131]' 
                    : 'max-h-0 opacity-0 mt-0'
                }`}
              >
                {pill.subtitle}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default RotatingTrustPills;
