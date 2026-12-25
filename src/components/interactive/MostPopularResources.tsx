'use client';

import React, { useMemo } from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import {
  CANONICAL_BUNDLE_BY_ID,
  INDIVIDUAL_RESOURCE_BY_ID,
} from '../../data/resourcesCatalog';
import { DigitalResourceProductCard } from '../resources/DigitalResourceProductCard';

export default function MostPopularResources() {
  const { resourcesMostPopularData } = useCmsContent();

  const title = resourcesMostPopularData?.sectionTitle || 'Popular Resources';
  const subtitle =
    resourcesMostPopularData?.sectionSubtitle ||
    'Discover our most popular guides, checklists and toolkits, created to make pregnancy and early parenthood a little easier.';

  const cards = useMemo(() => {
    const cmsById = new Map(
      (resourcesMostPopularData?.resources || []).map((item) => [item.id, item]),
    );
    const parsePrice = (raw: string | undefined, fallback: number) => {
      if (!raw) return fallback;
      if (raw.trim().toUpperCase() === 'FREE') return 0;
      const n = Number(raw.replace(/[^\d.]/g, ''));
      return Number.isFinite(n) ? n : fallback;
    };

    // 1. Free New Parent Starter Pack – FREE (Most Downloaded)
    const b1 = CANONICAL_BUNDLE_BY_ID['bundle-free-new-parent-starter-pack'];
    const c1 = cmsById.get(b1.id);
    // 2. Newborn Care Starter Bundle – S$12.90 (Parent Favourite)
    const b2 = CANONICAL_BUNDLE_BY_ID['bundle-newborn-care-starter'];
    const c2 = cmsById.get(b2.id);
    // 3. Baby Massage & Bath Bundle – S$15.90
    const b3 = CANONICAL_BUNDLE_BY_ID['bundle-baby-massage-bath'];
    const c3 = cmsById.get(b3.id);
    // 4. Birth Preparation Toolkit – S$19.90
    const b4 = CANONICAL_BUNDLE_BY_ID['bundle-birth-preparation-toolkit'];
    const c4 = cmsById.get(b4.id);
    // 5. Postpartum Recovery & Confinement Bundle – S$24.90
    const b5 = CANONICAL_BUNDLE_BY_ID['bundle-postpartum-recovery-confinement'];
    const c5 = cmsById.get(b5.id);
    // 6. Baby Cry & Soothing Techniques Chart – S$3.90
    const r6 = INDIVIDUAL_RESOURCE_BY_ID['res-baby-cry-soothing-techniques'];
    const c6 = cmsById.get(r6.id);

    return [
      {
        id: b1.id,
        title: c1?.title || b1.title,
        description: c1?.description || b1.description,
        price: parsePrice(c1?.price, b1.price),
        image: c1?.image || b1.image,
        badge: c1?.badge || 'Most Downloaded',
        badgeVariant: 'maroon' as const,
        inclusions: c1?.inclusions?.length ? c1.inclusions : b1.includedTitles,
        volumeOrType: 'Digital Bundle',
      },
      {
        id: b2.id,
        title: c2?.title || b2.title,
        description: c2?.description || b2.description,
        price: parsePrice(c2?.price, b2.price),
        image: c2?.image || b2.image,
        badge: c2?.badge || 'Parent Favourite',
        badgeVariant: 'gold' as const,
        inclusions: c2?.inclusions?.length ? c2.inclusions : b2.includedTitles,
        volumeOrType: 'Digital Bundle',
      },
      {
        id: b3.id,
        title: c3?.title || b3.title,
        description: c3?.description || b3.description,
        price: parsePrice(c3?.price, b3.price),
        image: c3?.image || b3.image,
        badge: c3?.badge,
        badgeVariant: 'maroon' as const,
        inclusions: c3?.inclusions?.length ? c3.inclusions : b3.includedTitles,
        volumeOrType: 'Digital Bundle',
      },
      {
        id: b4.id,
        title: c4?.title || b4.title,
        description: c4?.description || b4.description,
        price: parsePrice(c4?.price, b4.price),
        image: c4?.image || b4.image,
        badge: c4?.badge,
        badgeVariant: 'maroon' as const,
        inclusions: c4?.inclusions?.length ? c4.inclusions : b4.includedTitles,
        volumeOrType: 'Digital Bundle',
      },
      {
        id: b5.id,
        title: c5?.title || b5.title,
        description: c5?.description || b5.description,
        price: parsePrice(c5?.price, b5.price),
        image: c5?.image || b5.image,
        badge: c5?.badge,
        badgeVariant: 'maroon' as const,
        inclusions: c5?.inclusions?.length ? c5.inclusions : b5.includedTitles,
        volumeOrType: 'Digital Bundle',
      },
      {
        id: r6.id,
        title: c6?.title || r6.title,
        description:
          c6?.description ||
          "Understand your baby's different cries and ways to soothe them.",
        price: parsePrice(c6?.price, r6.price),
        image: c6?.image || r6.image,
        badge: c6?.badge,
        badgeVariant: 'gold' as const,
        volumeOrType: 'Digital PDF Resource',
      },
    ];
  }, [resourcesMostPopularData]);

  return (
    <section
      id="most-popular-resources"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5]"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12 font-sans">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {title.includes('Resources') ? (
              <>
                {title.replace('Resources', '')}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Resources
                </span>
              </>
            ) : (
              title
            )}
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* 6 Popular Resources Grid (Filter row removed) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {cards.map((item) => (
            <DigitalResourceProductCard
              key={item.id}
              id={item.id}
              title={item.title}
              description={item.description}
              price={item.price}
              image={item.image}
              badge={item.badge}
              badgeVariant={item.badgeVariant}
              inclusions={item.inclusions}
              volumeOrType={item.volumeOrType}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
