'use client';

import React from 'react';
import Link from 'next/link';
import { useAdminData } from '../../context/AdminDataContext';
import { useCmsContent } from '../../context/CmsDynamicContext';
import { servicesData } from '../../data/services';

interface PopularCategoryOverride {
  slug: string;
  categoryLabel: string;
  title: string;
  summary: string;
  fallbackImage: string;
}

const POPULAR_SERVICE_OVERRIDES: PopularCategoryOverride[] = [
  {
    slug: 'infant-massage-and-bath',
    categoryLabel: 'BABY CARE',
    title: 'Signature Infant Massage & Bath',
    summary:
      "From your baby's first bath to establishing a daily routine, let experienced hands guide you through these precious early months.",
    fallbackImage: '/assets4/baby bath.jpg',
  },
  {
    slug: 'postpartum-massage-and-wrap',
    categoryLabel: 'MOTHER CARE',
    title: 'Postpartum Massage & Wrap',
    summary:
      'While you adjust to life with your newborn, make time for your own body, comfort and recovery in your own home.',
    fallbackImage: '/assets4/postpartum-massage-wrap.jpg',
  },
  {
    slug: 'mother-and-baby-combo-packages',
    categoryLabel: 'COMBINED CARE',
    title: 'Mother & Baby Combo Packages',
    summary:
      'Why arrange sessions separately when both mother and baby can receive dedicated attention in a single coordinated visit?',
    fallbackImage: '/assets4/mother and baby.jpg',
  },
  {
    slug: 'stay-in-confinement-nanny-support',
    categoryLabel: 'LIVE-IN CARE',
    title: 'Stay-In Confinement Nanny Support',
    summary:
      'Navigate the early weeks with an experienced caregiver by your side, giving you more time to rest, recover and settle.',
    fallbackImage: '/assets4/stay-in-confinement-nanny.jpg',
  },
];

export const ServiceFinder: React.FC = () => {
  const { services, servicesSettings } = useAdminData();
  const { servicesPopularWaysData } = useCmsContent();
  const allServices = services && services.length > 0 ? services : servicesData;

  const cards = POPULAR_SERVICE_OVERRIDES.map((item) => {
    const base =
      allServices.find((s) => s.slug === item.slug) ||
      servicesData.find((s) => s.slug === item.slug);
    const cmsItem = servicesPopularWaysData?.services?.find(
      (s) => s.slug === item.slug || (base && s.id === base.id)
    );

    const image = cmsItem?.image || base?.heroImage || item.fallbackImage;
    return {
      slug: item.slug,
      href: `/services/${item.slug}`,
      categoryLabel: item.categoryLabel,
      title: item.title,
      summary: item.summary,
      image,
      imagePosition: base?.imagePosition || 'center center',
    };
  });

  const renderTitle = () => {
    const title =
      servicesPopularWaysData?.sectionTitle ||
      servicesSettings?.sectionTitle ||
      'Popular Ways Families Begin';
    if (title.includes('Begin')) {
      const parts = title.split('Begin');
      return (
        <>
          {parts[0]}
          <span
            className="italic font-serif font-bold text-[#E8C574]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Begin
          </span>
          {parts.slice(1).join('Begin')}
        </>
      );
    }
    return title;
  };

  const rawSubtitle =
    servicesPopularWaysData?.sectionSubtitle ||
    servicesSettings?.sectionSubtitle ||
    '';
  const sectionSubtitle =
    !rawSubtitle || rawSubtitle.includes('Choose what feels right for you')
      ? 'Explore the services most trusted by families for postpartum recovery, newborn care and dedicated confinement support.'
      : rawSubtitle;

  return (
    <div className="w-full space-y-10 sm:space-y-12 font-sans">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.2]">
          {renderTitle()}
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-white/90 leading-relaxed">
          {sectionSubtitle}
        </p>
      </div>

      {/* 4 Fully Clickable Service Cards (No Search Bar, No Inner Buttons) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
        {cards.map((card) => (
          <Link
            key={card.slug}
            href={card.href}
            className="group bg-white rounded-[26px] border border-white/20 overflow-hidden shadow-[0_14px_36px_rgba(30,5,12,0.28)] hover:shadow-[0_22px_48px_rgba(20,3,8,0.4)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full cursor-pointer text-left"
          >
            {/* Card Image */}
            <div className="relative h-[225px] sm:h-[245px] w-full overflow-hidden shrink-0 bg-[#FAF0EB]">
              <img
                src={card.image}
                alt={card.title}
                style={{ objectPosition: card.imagePosition }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>

            {/* Card Content */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-start space-y-2.5 bg-white">
              <span className="text-[11px] font-heading font-extrabold uppercase tracking-[0.16em] text-[#7B1131]">
                {card.categoryLabel}
              </span>
              <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                {card.title}
              </h3>
              <p className="font-sans text-xs sm:text-[13.5px] text-[#55403D] leading-relaxed">
                {card.summary}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
