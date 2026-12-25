'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { JourneyStage, ClassWorkshop } from '../../types';
import { useCmsContent, defaultClassesExploreData } from '../../context/CmsDynamicContext';

export interface SeyolClassItem {
  id: string;
  slug: string;
  title: string;
  type: 'class' | 'package';
  badge: string;
  whoItIsFor: string;
  duration: string;
  mode: string;
  modeShort: string;
  highlights: string[];
  image: string;
  pricing: number;
  priceDisplay?: string;
  currency: string;
  priceNote: string;
  stages: string[];
}

export const ALL_SEYOL_CLASSES_AND_PACKAGES: SeyolClassItem[] = defaultClassesExploreData.classes;

interface ClassFinderProps {
  externalStageFilter?: JourneyStage;
  onBookClass?: (cls: ClassWorkshop) => void;
}

export const ClassFinder: React.FC<ClassFinderProps> = () => {
  const { classesExploreData } = useCmsContent();
  const classList = classesExploreData?.classes ?? ALL_SEYOL_CLASSES_AND_PACKAGES;

  return (
    <div className="w-full space-y-8 font-sans">
      {classList.length === 0 ? (
        <div className="text-center py-12 px-6 bg-white rounded-2xl border border-[#EAE1D5] text-sm text-[#5C504D]">
          No classes are currently listed. Please check back soon or reach out for personalised guidance.
        </div>
      ) : (
      /* ── Cards Grid (Matching the attached image reference layout) ── */
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {classList.map((item) => {
          const isPackage = item.type === 'package';
          const detailHref = `/classes/${item.slug || item.id}`;
          const imageSrc = item.image || '/images/training-maternity-support.jpg';
          const highlights = (item.highlights || []).filter((h) => h.trim().length > 0);
          const numericPrice = Number(item.pricing) || 0;
          const badgePrice =
            item.priceDisplay?.trim() ||
            (numericPrice > 0 ? `$${numericPrice.toLocaleString()}` : '');

          return (
            <div
              key={item.id}
                className="bg-white rounded-2xl sm:rounded-3xl border border-[#EAE1D5] shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_36px_rgba(58,29,29,0.11)] transition-all duration-300 flex flex-col h-full overflow-hidden group"
              >
                {/* ── Top Photo with Tag Badge ── */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#FAF6EE] shrink-0">
                  <Image
                    src={imageSrc}
                    alt={item.title || 'SEYOL Class'}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  
                  {/* Subtle vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 pointer-events-none" />

                  {/* Pricing Badge (Top Right) */}
                  {badgePrice && (
                    <div className="absolute top-3.5 right-3.5 z-10">
                      <span className="inline-flex items-center text-[11px] font-extrabold text-[#2D2422] bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-md border border-[#EAE1D5] shadow-2xs">
                        {badgePrice}
                      </span>
                    </div>
                  )}
                </div>

                {/* ── Card Content Body ── */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  
                  {/* Class Name */}
                  <Link href={detailHref} className="block group/title mb-2.5">
                    <h3 className="font-heading font-extrabold text-lg sm:text-[19px] text-[#2D2422] group-hover/title:text-[#7B1131] transition-colors leading-snug">
                      {item.title}
                    </h3>
                  </Link>

                  {/* Who it is for */}
                  <div className="mb-4">
                    <p className="font-sans text-xs sm:text-[13px] text-[#5C504D] leading-relaxed">
                      <span className="font-bold text-[#2D2422]">Who it&apos;s for: </span>
                      {item.whoItIsFor}
                    </p>
                  </div>

                  {/* Bullet Highlights with Warm Gold Checkmarks (Matching reference image) */}
                  <ul className="space-y-1.5 mb-5 flex-1">
                    {highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start text-xs sm:text-[12.5px] text-[#4A3E3D] leading-snug">
                        <span className="text-[#B7791F] font-bold mr-2 text-sm leading-none shrink-0 mt-0.5">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* ── Footer: Duration / Mode & Explore Button ── */}
                  <div className="pt-4 border-t border-[#F0E8DE] flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-auto">
                    
                    {/* Duration / Mode */}
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#8A7B78]">
                        Duration &amp; Mode
                      </div>
                      <div className="text-xs sm:text-[12.5px] font-bold text-[#2D2422]">
                        {item.duration} • <span className="text-[#7B1131]">{item.modeShort}</span>
                      </div>
                    </div>

                    {/* Explore Class / Package Button */}
                    <Link
                      href={detailHref}
                      className="px-4 py-2.5 rounded-xl bg-[#7B1131] hover:bg-[#600D26] text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer hover:scale-[1.02] active:scale-[0.98] shrink-0"
                    >
                      <span>{isPackage ? 'Explore Package' : 'Explore Class'}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F9DF88]" />
                    </Link>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};

export default ClassFinder;