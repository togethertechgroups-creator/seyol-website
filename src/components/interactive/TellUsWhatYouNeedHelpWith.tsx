'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';

interface NeedServiceItem {
  title: string;
  description: string;
  href: string;
}

interface CustomerNeedOption {
  id: string;
  title: string;
  services: NeedServiceItem[];
  ctaHref: string;
}

const CUSTOMER_NEEDS: CustomerNeedOption[] = [
  {
    id: 'prepare-pregnancy',
    title: "I'm preparing my body for pregnancy",
    ctaHref: '/services/preconception-support',
    services: [
      {
        title: 'Preconception Support',
        description:
          'Personalised support to help you prepare for pregnancy through cycle awareness, lifestyle guidance and traditional women’s wellness practices.',
        href: '/services/preconception-support',
      },
      {
        title: 'General Consultation',
        description:
          'Personalised guidance on preconception wellness, pregnancy preparation and general concerns before conception.',
        href: '/services/holistic-care-guidance-consultation',
      },
    ],
  },
  {
    id: 'pregnancy-comfort',
    title: 'I need comfort and support during pregnancy',
    ctaHref: '/services/prenatal-massage-therapy',
    services: [
      {
        title: 'Prenatal Massage',
        description:
          'Gentle massage for the second and third trimester to help ease pregnancy-related tension and support everyday comfort.',
        href: '/services/prenatal-massage-therapy',
      },
      {
        title: 'Birth Doula Support',
        description:
          'Personalised support before, during and after birth, including comfort measures, partner support and continuous labour presence.',
        href: '/services/birth-doula-support',
      },
      {
        title: 'General Consultation',
        description:
          'Personalised guidance on pregnancy wellness, prenatal care, birth preparation and general pregnancy-related concerns.',
        href: '/services/holistic-care-guidance-consultation',
      },
    ],
  },
  {
    id: 'labour-birth',
    title: 'I want support for labour and birth',
    ctaHref: '/services/birth-doula-support',
    services: [
      {
        title: 'Birth Doula Support',
        description:
          'Personalised support before, during and after birth, including comfort measures, partner support and continuous labour presence.',
        href: '/services/birth-doula-support',
      },
      {
        title: 'General Consultation',
        description:
          'Personalised guidance on labour preparation, birth preferences, delivery expectations and general concerns leading up to childbirth.',
        href: '/services/holistic-care-guidance-consultation',
      },
    ],
  },
  {
    id: 'postpartum-recovery',
    title: 'I need help recovering after delivery',
    ctaHref: '/services/postpartum-massage-and-wrap',
    services: [
      {
        title: 'Postpartum Massage & Wrap',
        description:
          'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
        href: '/services/postpartum-massage-and-wrap',
      },
      {
        title: 'Mother & Baby Combo Packages',
        description:
          'In-home postpartum massage and wrap for the mother, paired with traditional baby massage and bathing for the newborn.',
        href: '/services/mother-and-baby-combo-packages',
      },
      {
        title: 'Stay-In Confinement Nanny Support',
        description:
          'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
        href: '/services/stay-in-confinement-nanny-support',
      },
    ],
  },
  {
    id: 'newborn-care',
    title: 'I need help caring for my newborn',
    ctaHref: '/services/infant-massage-and-bath',
    services: [
      {
        title: 'Signature Infant Massage & Bath',
        description:
          'Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.',
        href: '/services/infant-massage-and-bath',
      },
      {
        title: 'Hourly Newborn Support',
        description:
          'Flexible newborn care by the hour to support recovering parents.',
        href: '/services/hourly-newborn-support',
      },
      {
        title: 'Stay-In Confinement Nanny Support',
        description:
          'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
        href: '/services/stay-in-confinement-nanny-support',
      },
      {
        title: 'Mother & Baby Combo Packages',
        description:
          'In-home postpartum massage and wrap for the mother, paired with traditional baby massage and bathing for the newborn.',
        href: '/services/mother-and-baby-combo-packages',
      },
    ],
  },
  {
    id: 'breastfeeding-feeding',
    title: 'I need help with breastfeeding or feeding',
    ctaHref: '/services/lactation-and-breastfeeding-support',
    services: [
      {
        title: 'Lactation & Feeding Support',
        description:
          'Personalised breastfeeding support covering latch, feeding positions, pumping, milk storage and common feeding concerns.',
        href: '/services/lactation-and-breastfeeding-support',
      },
      {
        title: 'Hourly Newborn Support',
        description:
          'Flexible newborn care by the hour to support recovering parents.',
        href: '/services/hourly-newborn-support',
      },
      {
        title: 'Stay-In Confinement Nanny Support',
        description:
          'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
        href: '/services/stay-in-confinement-nanny-support',
      },
    ],
  },
  {
    id: 'ongoing-home-support',
    title: 'I need ongoing support at home',
    ctaHref: '/services/stay-in-confinement-nanny-support',
    services: [
      {
        title: 'Stay-In Confinement Nanny Support',
        description:
          'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
        href: '/services/stay-in-confinement-nanny-support',
      },
      {
        title: 'Hourly Newborn Support',
        description:
          'Flexible newborn care by the hour to support recovering parents.',
        href: '/services/hourly-newborn-support',
      },
      {
        title: 'Mother & Baby Combo Packages',
        description:
          'In-home postpartum massage and wrap for the mother, paired with traditional baby massage and bathing for the newborn.',
        href: '/services/mother-and-baby-combo-packages',
      },
    ],
  },
];

export function TellUsWhatYouNeedHelpWith() {
  const [selectedNeedId, setSelectedNeedId] = useState<string>(CUSTOMER_NEEDS[0].id);

  const activeNeed =
    CUSTOMER_NEEDS.find((item) => item.id === selectedNeedId) || CUSTOMER_NEEDS[0];

  return (
    <section
      id="tell-us-what-you-need"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white text-[#3A1D1D] border-b border-[#EAE1D5] font-sans"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        {/* Heading & Description matching site typography */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#70152B] tracking-tight leading-[1.2]">
            Tell Us What You{' '}
            <strong
              className="font-bold italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
            >
              Need Help With
            </strong>
          </h2>

          <p className="font-sans text-sm sm:text-base text-[#55403D] leading-relaxed">
            Whatever your needs, discover the right care and professional support for you and your family.
          </p>
        </div>

        {/* Interactive Two-Column Layout: 7 Selectable Needs (Left) + Related Services (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: 7 Selectable Customer Need Tabs / Cards */}
          <div
            role="tablist"
            aria-label="Customer care needs"
            className="lg:col-span-5 flex flex-col gap-2.5"
          >
            {CUSTOMER_NEEDS.map((need, idx) => {
              const isSelected = need.id === activeNeed.id;
              return (
                <button
                  key={need.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedNeedId(need.id)}
                  className={`group w-full text-left px-5 py-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#7B1131] text-white border-[#7B1131] shadow-warm-md'
                      : 'bg-[#FAF6EE] hover:bg-[#F5EBE2] text-[#3A1D1D] border-[#EAE1D5] hover:border-[#7B1131]/40'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`text-xs font-heading font-extrabold w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-white text-[#7B1131] border border-[#EAE1D5]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-heading font-bold text-sm sm:text-[15px] leading-snug">
                      {need.title}
                    </span>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'text-white translate-x-0.5'
                        : 'text-[#7B1131]/70 group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Recommended Services & Descriptions + CTA */}
          <div
            role="tabpanel"
            className="lg:col-span-7 bg-[#FAF6EE] rounded-3xl p-6 sm:p-8 lg:p-9 border border-[#EAE1D5] shadow-warm-lg space-y-6 animate-fadeIn"
          >
            <div className="space-y-1.5 border-b border-[#E5D9CA] pb-5">
              <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-[#7B1131]">
                Recommended Care Support
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#3A1D1D] leading-snug">
                {activeNeed.title}
              </h3>
            </div>

            <div className="space-y-3.5">
              {activeNeed.services.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group block bg-white hover:bg-[#FFFCFA] rounded-2xl p-5 border border-[#EAE1D5] hover:border-[#7B1131] shadow-2xs hover:shadow-warm-md transition-all duration-200"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <h4 className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors">
                        {service.title}
                      </h4>
                      <p className="font-sans text-xs sm:text-sm text-[#55403D] leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#7B1131] shrink-0 mt-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="pt-2 flex justify-start">
              <Link
                href={activeNeed.ctaHref}
                className="px-7 py-3.5 rounded-full bg-[#7B1131] hover:bg-[#5E0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-[1.02] active:scale-[0.98] transition-all inline-flex items-center gap-2 cursor-pointer"
              >
                <span>See how we can help →</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TellUsWhatYouNeedHelpWith;
