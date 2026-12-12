'use client';

import React from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  PhoneCall
} from 'lucide-react';
import { ServiceFinder } from '../../components/interactive/ServiceFinder';
import { FindYourCare } from '../../components/interactive/FindYourCare';
import { TellUsWhatYouNeedHelpWith } from '../../components/interactive/TellUsWhatYouNeedHelpWith';
import { ExploreSeyolServices } from '../../components/interactive/ExploreSeyolServices';
import { HowToStartWithSeyol } from '../../components/interactive/HowToStartWithSeyol';
import { SeyolDifferenceSection } from '../../components/seyol/SeyolDifferenceSection';
import { WhyFamiliesTrustSeyol } from '../../components/seyol/WhyFamiliesTrustSeyol';
import { ComparisonCards } from '../../components/interactive/ComparisonCards';
import { AccordionFAQ } from '../../components/shared/AccordionFAQ';
import { ContactForm } from '../../components/shared/ContactForm';
import { EmailCapture } from '../../components/shared/EmailCapture';
import { TrustBadges } from '../../components/shared/TrustBadges';
import { useFifteenMinuteCall } from '../../context/FifteenMinuteCallContext';
import heroServiceImg from '../../assets4/Tender Motherhood Banner.png';

export default function ServicesPage() {
  const { openCallBooking } = useFifteenMinuteCall();

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown overflow-x-hidden">
      {/* ========================================================================= */}
      {/* 1. HERO BANNER (Framed Rounded Hero Matching Products Page)               */}
      {/* ========================================================================= */}
      <div className="w-full bg-white">
        <section className="px-2 sm:px-4 lg:px-6 pt-20 sm:pt-24 lg:pt-26 pb-4 sm:pb-6 max-w-[98%] 2xl:max-w-[1780px] mx-auto w-full">
          <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] bg-[#FAF6EE] text-[#3A1D1D] flex flex-col justify-center p-6 sm:p-12 lg:p-16 shadow-warm-lg border border-[#EAE1D5]">
            {/* Background image with continuous seamless blend */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
              <Image
                src={heroServiceImg}
                alt="Complete Mother & Baby Care, All in One Place"
                fill
                priority
                unoptimized
                className="w-full h-full object-cover object-right sm:object-center"
                sizes="100vw"
              />
              {/* Seamless gradient overlay from left to right */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/92 md:via-[#FAF6EE]/75 to-transparent" />
            </div>

            {/* Left Text Content */}
            <div className="relative z-10 max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6 text-left">
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold leading-[1.14] tracking-tight text-[#3A1D1D]">
                Complete Mother &amp; Baby Care,{' '}
                <span
                  className="italic font-serif font-bold text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                >
                  All in One Place
                </span>
              </h1>

              <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-lg">
                From prenatal massage and birth doula support to postpartum recovery, newborn care, feeding support, confinement nanny services and consultations, explore SEYOL’s full range of care for families.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#explore-seyol-services"
                  className="px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </a>
                <button
                  type="button"
                  onClick={() => openCallBooking()}
                  className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-white text-[#7B1131] border border-[#EAE1D5] hover:border-[#7B1131]/40 font-heading font-bold text-xs sm:text-sm tracking-wide shadow-2xs hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-[#7B1131]" />
                  <span>Book a 15-Minute Call</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Find Your Care: Choose by Stage */}
      <FindYourCare />

      {/* Tell Us What You Need Help With */}
      <TellUsWhatYouNeedHelpWith />

      {/* Explore SEYOL Services Section */}
      <ExploreSeyolServices />

      {/* Interactive Service Finder Section */}
      <section className="w-full bg-[#7B1131] text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto w-full">
          <ServiceFinder />
        </div>
      </section>

      {/* Package Comparison Section: Not Sure Which Support Fits? */}
      <section id="packages" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-cream-light border-y border-cream-border max-w-full scroll-mt-20">
        <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold text-brown tracking-tight leading-[1.18]">
              Not Sure Which{' '}
              <span
                className="italic font-serif"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Support Fits?
              </span>
            </h2>
            <p className="text-sm sm:text-base text-brown-muted max-w-xl mx-auto leading-relaxed">
              Explore the differences between our services and choose the level of care that works best for you and your family.
            </p>
          </div>

          <ComparisonCards />
        </div>
      </section>

      {/* How to Start with SEYOL Section */}
      <HowToStartWithSeyol />

      {/* What Makes SEYOL Support Different (The SEYOL Difference) */}
      <SeyolDifferenceSection />

      {/* Why Families Trust with SEYOL (Promise & Client Video Stories) */}
      <WhyFamiliesTrustSeyol />

      {/* Press Publications Logo Strip */}
      <TrustBadges variant="press" />

      {/* Services FAQ */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8">
        <div className="text-center space-y-2">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-bold text-[#3A1D1D] tracking-tight leading-[1.18]">
            Quick Answers{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Before You Begin
            </span>
          </h2>
        </div>

        <AccordionFAQ 
          hideCategories={true}
          categoryFilter={['services', 'booking-policies']}
        />
      </section>

      {/* Consultation / Contact Form Section (Aligned with Start Here) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full font-sans border-t border-cream-border/60">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
              Still Unsure?{' '}
              <span
                className="italic font-serif text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                We’ll Guide You.
              </span>
            </h2>
            <p className="font-sans text-sm sm:text-base md:text-lg text-brown-muted max-w-xl mx-auto leading-relaxed">
              Tell us what you need help with and we’ll guide you towards the most suitable SEYOL service, class, product, resource or next step.
            </p>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Free New Parent Starter Pack / Resource Section (Aligned with Start Here) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-t border-cream-border/60">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2.5">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
              Your First SEYOL{' '}
              <span
                className="italic font-serif text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Resource
              </span>
            </h2>
            <p className="font-sans text-sm sm:text-base md:text-lg text-brown-muted max-w-2xl mx-auto leading-relaxed">
              Start with a free pack of practical checklists and guides for pregnancy, postpartum and newborn care.
            </p>
          </div>

          <EmailCapture />
        </div>
      </section>
    </div>
  );
}
