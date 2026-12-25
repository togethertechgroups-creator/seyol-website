'use client';

import React, { useMemo } from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import { CANONICAL_RESOURCE_BUNDLES } from '../../data/resourcesCatalog';
import { DigitalResourceProductCard } from '../resources/DigitalResourceProductCard';

export default function SeyolResourceBundles() {
  const { resourcesBundlesData } = useCmsContent();
  const title = resourcesBundlesData?.sectionTitle || 'Resource Bundles';
  const subtitle =
    resourcesBundlesData?.sectionSubtitle ||
    'Learn more for less with our specially curated collections of guides, checklists and practical tools for every stage of parenthood.';

  const bundlesList = useMemo(() => {
    const cmsBundles = resourcesBundlesData?.bundles || [];
    return CANONICAL_RESOURCE_BUNDLES.map((bdl, idx) => {
      const cmsMatch = cmsBundles[idx];
      return {
        ...bdl,
        title: cmsMatch?.title || bdl.title,
        description: cmsMatch?.description || bdl.description,
        price:
          typeof cmsMatch?.numericPrice === 'number'
            ? cmsMatch.numericPrice
            : bdl.price,
        image: cmsMatch?.image || bdl.image,
        includedTitles:
          cmsMatch?.resources && cmsMatch.resources.length > 0
            ? cmsMatch.resources
            : bdl.includedTitles,
      };
    });
  }, [resourcesBundlesData]);

  return (
    <section
      id="resource-bundles"
      style={{ backgroundColor: '#EEDDE2' }}
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#EEDDE2] text-[#3A1D1D] border-y border-[#E2CCD3] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12 font-sans">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {title.includes('Bundles') ? (
              <>
                {title.replace('Bundles', '')}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Bundles
                </span>
              </>
            ) : (
              title
            )}
          </h2>

          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* 8 Bundle Cards Grid (Filter row removed) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {bundlesList.map((bundle) => (
            <DigitalResourceProductCard
              key={bundle.id}
              id={bundle.id}
              title={bundle.title}
              description={bundle.description}
              price={bundle.price}
              image={bundle.image}
              inclusions={bundle.includedTitles}
              volumeOrType="Digital Bundle"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
