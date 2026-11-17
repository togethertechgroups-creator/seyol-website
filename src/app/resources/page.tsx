'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ChooseByStage from '../../components/interactive/ChooseByStage';
import FindWhatYouNeed from '../../components/interactive/FindWhatYouNeed';
import MostPopularResources from '../../components/interactive/MostPopularResources';
import ShopSEYOLResources from '../../components/interactive/ShopSEYOLResources';
import SeyolResourceBundles from '../../components/interactive/SeyolResourceBundles';
import { GatedVideoPlayer } from '../../components/interactive/GatedVideoPlayer';
import FreeBiteSizedLearning from '../../components/interactive/FreeBiteSizedLearning';
import { ResourceQuestionsFAQ } from '../../components/resources/ResourceQuestionsFAQ';
import StayConnectedNewsletter from '../../components/resources/StayConnectedNewsletter';

export default function ResourcesPage() {
  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown">
      {/* 1. Hero Header - The SEYOL Parent Resource Hub */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#5A1224] via-[#7B1131] to-[#3D0A17] text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#3D0A17]">
        {/* Subtle decorative glow */}
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#8A253D]/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#3D0A17]/50 blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-7 relative z-10">
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-extrabold text-white tracking-tight leading-[1.12]">
            The SEYOL Parent{' '}
            <span
              className="italic font-serif"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Resource Hub
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#F2E2DD] leading-relaxed max-w-2xl mx-auto font-light">
            Explore guides, checklists, videos and educational materials created to support you through pregnancy, birth, postpartum recovery, newborn care and more.
          </p>

          {/* Action Buttons: Explore All Resources | Learn for Free */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <a
              href="#choose-stage"
              className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#FAF0EB] hover:bg-white text-[#5A1224] font-bold text-xs sm:text-sm shadow-md hover:scale-[1.02] transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>Explore All Resources</span>
              <ArrowRight className="w-4 h-4 text-[#5A1224]" />
            </a>

            <a
              href="#find-what-you-need"
              className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-transparent hover:bg-white/10 text-white font-semibold text-xs sm:text-sm border border-white/60 hover:border-white transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>Learn for Free</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Choose by Stage Section */}
      <ChooseByStage />

      {/* 3. Find What You Need Section */}
      <FindWhatYouNeed />

      {/* 4. Most Popular Resources Section */}
      <MostPopularResources />

      {/* 5. Shop SEYOL Digital Resources Section */}
      <ShopSEYOLResources />

      {/* 6. Resource Bundles Section */}
      <SeyolResourceBundles />

      {/* 7. Access the SEYOL Video Library Section */}
      <GatedVideoPlayer />

      {/* 8. Free Bite-Sized Learning Section */}
      <FreeBiteSizedLearning />

      {/* 9. Questions Before You Purchase or Sign Up? Section */}
      <ResourceQuestionsFAQ />

      {/* 10. Stay Connected with SEYOL Section */}
      <StayConnectedNewsletter />
    </div>
  );
}
