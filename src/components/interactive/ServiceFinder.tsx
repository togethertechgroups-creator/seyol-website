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

    const rawCmsImage = cmsItem?.image;
    const image =
      item.slug === 'stay-in-confinement-nanny-support' &&
      rawCmsImage?.includes('Stay-In Confinement Nanny.JPG')
        ? item.fallbackImage
        : rawCmsImage || base?.heroImage || item.fallbackImage;
    const imagePosition =
      item.slug === 'stay-in-confinement-nanny-support'
        ? '60% 32%'
        : item.slug === 'mother-and-baby-combo-packages' ||
            item.slug === 'postpartum-massage-and-wrap'
          ? 'center 18%'
          : base?.imagePosition || 'center 25%';
    return {
      slug: item.slug,
      href: `/services/${item.slug}`,
      categoryLabel: item.categoryLabel,
      title: item.title,
      summary: item.summary,
      image,
      imagePosition,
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
    <div className="w-full max-w-6xl xl:max-w-[1280px] mx-auto space-y-10 sm:space-y-12 font-sans">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.2]">
          {renderTitle()}
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-white/90 leading-relaxed">
          {sectionSubtitle}
        </p>
      </div>

      {/* Asymmetric 3-Column Bento Mosaic (Tall Left + 2 Top Right + Wide Bottom Right, No Buttons) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2 gap-4 sm:gap-5 lg:gap-6 items-stretch">
        {cards.map((card, idx) => {
          const layoutClasses =
            idx === 0
              ? 'lg:row-span-2 min-h-[340px] sm:min-h-[390px] lg:min-h-[540px]'
              : idx === 3
                ? 'md:col-span-2 lg:col-span-2 min-h-[260px] sm:min-h-[270px] lg:min-h-[258px]'
                : 'lg:col-span-1 min-h-[250px] sm:min-h-[260px] lg:min-h-[258px]';

          return (
            <Link
              key={card.slug}
              href={card.href}
              className={`group relative rounded-[22px] sm:rounded-[26px] border border-[#E8C574]/30 hover:border-[#E8C574]/75 overflow-hidden shadow-[0_16px_40px_rgba(20,3,8,0.35)] hover:shadow-[0_24px_52px_rgba(14,2,6,0.5)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-end cursor-pointer text-left bg-[#2B0610] ${layoutClasses}`}
            >
              {/* Full-Bleed Background Photography */}
              <img
                src={card.image}
                alt={card.title}
                style={{ objectPosition: card.imagePosition }}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Rich SEYOL Maroon-Anchored Gradient Vignette for Readability */}
              {idx === 3 ? (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#1A0308]/95 via-[#26060F]/82 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0308]/90 via-[#26060F]/35 to-transparent pointer-events-none" />
                </>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A0308]/95 via-[#2B0712]/65 to-[#1A0308]/20 pointer-events-none" />
              )}

              {/* Overlay Content Anchored at Bottom-Left (No buttons; whole card navigates) */}
              <div className="relative z-10 p-5 sm:p-6 lg:p-7 space-y-1.5 sm:space-y-2">
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#7B1131]/95 backdrop-blur-xs border border-[#E8C574]/50 text-[10px] sm:text-[10.5px] font-heading font-extrabold uppercase tracking-[0.16em] text-[#F6DF9F] shadow-sm">
                  {card.categoryLabel}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl lg:text-[23px] font-extrabold text-white group-hover:text-[#F6DF9F] transition-colors leading-snug drop-shadow-sm">
                  {card.title}
                </h3>
                <p
                  className={`font-sans text-xs sm:text-[13.5px] text-white/95 leading-relaxed drop-shadow-xs ${
                    idx === 3 ? 'max-w-lg' : 'max-w-md'
                  }`}
                >
                  {card.summary}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
