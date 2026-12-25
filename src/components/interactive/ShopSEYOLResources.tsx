'use client';

import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import { INDIVIDUAL_DIGITAL_RESOURCES } from '../../data/resourcesCatalog';
import { DigitalResourceProductCard } from '../resources/DigitalResourceProductCard';

export default function ShopSEYOLResources() {
  const { resourcesDigitalData } = useCmsContent();
  const title = resourcesDigitalData?.sectionTitle || 'Shop SEYOL Digital Resources';
  const subtitle =
    resourcesDigitalData?.sectionSubtitle ||
    'Explore our collection of downloadable guides, illustrated charts, checklists and resource bundles for every stage of pregnancy and parenthood.';

  const [searchQuery, setSearchQuery] = useState('');

  // Single unique record per individual digital resource (no bundles here, no duplicate records across stages)
  const uniqueIndividualResources = useMemo(() => {
    const cmsOverrides = new Map(
      (resourcesDigitalData?.resources || []).map((r) => [r.id, r]),
    );
    return INDIVIDUAL_DIGITAL_RESOURCES.map((item) => {
      const ov = cmsOverrides.get(item.id);
      return {
        ...item,
        title: ov?.title || item.title,
        description: ov?.whoItIsFor || item.description,
        price: typeof ov?.price === 'number' ? ov.price : item.price,
        image: ov?.image || item.image,
      };
    });
  }, [resourcesDigitalData]);

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return uniqueIndividualResources;
    return uniqueIndividualResources.filter(
      (res) =>
        res.title.toLowerCase().includes(q) ||
        res.description.toLowerCase().includes(q),
    );
  }, [searchQuery, uniqueIndividualResources]);

  return (
    <section
      id="shop-digital-resources"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12 font-sans">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {title.includes('Digital Resources') ? (
              <>
                {title.replace('Digital Resources', '')}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Digital Resources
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

        {/* Search Toolbar (Category filters removed as requested) */}
        <div className="max-w-md mx-auto">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-[#8C7672] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides, checklists or charts..."
              className="w-full pl-10 pr-9 py-2.5 rounded-full text-xs sm:text-sm border border-[#E0D4C7] focus:outline-none focus:border-[#7B1131] bg-white text-[#3A1D1D] placeholder:text-[#8C7672]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear resource search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7672] hover:text-[#3A1D1D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Individual Resource Cards Grid (Products page card design) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {filteredResources.map((item) => (
            <DigitalResourceProductCard
              key={item.id}
              id={item.id}
              title={item.title}
              description={item.description}
              price={item.price}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
