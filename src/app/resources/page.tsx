'use client';

import React from 'react';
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
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown overflow-x-hidden">
      {/* ========================================================================= */}
      {/* 1. HERO BANNER (Service Page Hero Design)                                 */}
      {/* ========================================================================= */}
      <div className="w-full bg-white">
        <section className="px-2 sm:px-4 lg:px-6 pt-20 sm:pt-24 lg:pt-26 pb-4 sm:pb-6 max-w-[98%] 2xl:max-w-[1780px] mx-auto w-full">
          <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] bg-[#FAF6EE] text-[#3A1D1D] flex flex-col justify-center p-6 sm:p-12 lg:p-16 shadow-warm-lg border border-[#EAE1D5]">
            {/* Right-aligned photography with top headroom and soft left feather */}
            <div className="absolute inset-y-0 right-0 z-0 overflow-hidden pointer-events-none select-none w-full lg:w-[58%] xl:w-[56%]">
              <img
                src="/images/during-pregnancy.jpg"
                alt="The SEYOL Parent Resource Hub"
                style={{ objectPosition: 'center 15%' }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/80 lg:via-[#FAF6EE]/25 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE]/85 via-transparent to-transparent lg:hidden" />
            </div>

            {/* Left Text Content */}
            <div className="relative z-10 max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6 text-left">
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold leading-[1.14] tracking-tight text-[#3A1D1D]">
                The SEYOL Parent{' '}
                <span
                  className="italic font-serif font-bold text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                >
                  Resource Hub
                </span>
              </h1>

              <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-lg">
                Explore guides, checklists, videos and educational materials created to support you through pregnancy, birth, postpartum recovery, newborn care and more.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('shop-digital-resources')}
                  className="px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore All Resources</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('video-library')}
                  className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-white text-[#7B1131] border border-[#EAE1D5] hover:border-[#7B1131]/40 font-heading font-bold text-xs sm:text-sm tracking-wide shadow-2xs hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Learn for Free</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 2. Resources by Parenthood Stage */}
      <ChooseByStage />

      {/* 3. Find What You Need (#EEDDE2) */}
      <FindWhatYouNeed />

      {/* 4. Popular Resources */}
      <MostPopularResources />

      {/* 5. Shop SEYOL Digital Resources */}
      <ShopSEYOLResources />

      {/* 6. Resource Bundles (#EEDDE2) */}
      <SeyolResourceBundles />

      {/* 7. Access the SEYOL Video Library */}
      <GatedVideoPlayer />

      {/* 8. Free Bite-Sized Learning */}
      <FreeBiteSizedLearning />

      {/* 9. Questions Before You Purchase or Sign Up? (#EEDDE2) */}
      <ResourceQuestionsFAQ />

      {/* 10. Stay Connected with SEYOL (Maroon) */}
      <StayConnectedNewsletter />
    </div>
  );
}
