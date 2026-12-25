'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import {
  INDIVIDUAL_DIGITAL_RESOURCES,
  INDIVIDUAL_RESOURCE_BY_ID,
  PARENTHOOD_STAGE_DEFINITIONS,
} from '../../data/resourcesCatalog';
import { DigitalResourceProductCard } from '../resources/DigitalResourceProductCard';

interface ChooseByStageProps {
  onBrowseResources?: (stage: string) => void;
}

export default function ChooseByStage({ onBrowseResources }: ChooseByStageProps) {
  const { resourcesChooseStageData, resourcesDigitalData } = useCmsContent();

  // Merge CMS stage titles/subtitles/images while resolving linked single records cleanly
  const stagesList = useMemo(() => {
    return PARENTHOOD_STAGE_DEFINITIONS.map((canonicalStage) => {
      const cmsStage = resourcesChooseStageData?.stages?.find(
        (s) => s.id === canonicalStage.id,
      );
      return {
        id: canonicalStage.id,
        title: cmsStage?.title || canonicalStage.title,
        subtitle: cmsStage?.subtitle || canonicalStage.subtitle,
        image: cmsStage?.image || canonicalStage.image,
        resourceIds: canonicalStage.resourceIds,
      };
    });
  }, [resourcesChooseStageData]);

  // Build single-record lookup allowing CMS overrides of individual digital resources
  const resourceLookup = useMemo(() => {
    const map = { ...INDIVIDUAL_RESOURCE_BY_ID };
    resourcesDigitalData?.resources?.forEach((cmsItem) => {
      if (map[cmsItem.id]) {
        map[cmsItem.id] = {
          ...map[cmsItem.id],
          title: cmsItem.title || map[cmsItem.id].title,
          description: cmsItem.whoItIsFor || map[cmsItem.id].description,
          image: cmsItem.image || map[cmsItem.id].image,
          price: typeof cmsItem.price === 'number' ? cmsItem.price : map[cmsItem.id].price,
        };
      }
    });
    return map;
  }, [resourcesDigitalData]);

  const [activeStageId, setActiveStageId] = useState<string>('during-pregnancy');

  const activeStage =
    stagesList.find((s) => s.id === activeStageId) || stagesList[0];

  const activeResources = useMemo(() => {
    return activeStage.resourceIds
      .map((id) => resourceLookup[id])
      .filter(Boolean);
  }, [activeStage, resourceLookup]);

  const handleStageClick = (stageId: string) => {
    setActiveStageId(stageId);
    onBrowseResources?.(stageId);
  };

  const title = resourcesChooseStageData?.sectionTitle || 'Resources by Parenthood Stage';
  const subtitle =
    resourcesChooseStageData?.sectionSubtitle ||
    'From preparing for pregnancy to caring for your little one, discover helpful resources to guide you through every stage of your parenthood journey.';

  return (
    <section
      id="choose-stage"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5]"
    >
      <div className="max-w-7xl mx-auto space-y-12 sm:space-y-14 font-sans">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {title.includes('Stage') ? (
              <>
                {title.replace('Stage', '')}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Stage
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

        {/* 5 Stage Cards Grid (Clean without resource-count badges) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-4.5">
          {stagesList.map((stage) => {
            const isActive = stage.id === activeStageId;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => handleStageClick(stage.id)}
                aria-pressed={isActive}
                className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl aspect-[3/4] min-h-[300px] text-left transition-all duration-300 flex flex-col justify-end p-4 sm:p-5 cursor-pointer shadow-warm-sm border-2 ${
                  isActive
                    ? 'border-[#7B1131] ring-4 ring-[#7B1131]/15 -translate-y-1 shadow-warm-lg'
                    : 'border-white/40 hover:border-[#7B1131]/60 hover:-translate-y-1'
                }`}
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={stage.image}
                    alt={stage.title}
                    fill
                    unoptimized
                    className="object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20 z-[1]" />
                </div>

                {/* Card Content */}
                <div className="relative z-10 w-full space-y-1.5 text-white">
                  <h3 className="font-heading text-base sm:text-[17px] font-extrabold text-white leading-snug drop-shadow-md">
                    {stage.title}
                  </h3>

                  <p className="text-[11px] text-[#FAF0EB]/90 leading-snug line-clamp-3">
                    {stage.subtitle}
                  </p>

                  <div className="pt-1.5 text-[11px] font-bold text-white group-hover:text-[#E8C574] transition-colors flex items-center space-x-1">
                    <span>{isActive ? 'Currently Viewing' : 'View Resources'}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Resources Grid (No repeated descriptions, no count badges) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#EAE1D5] pb-4">
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3A1D1D]">
              {activeStage.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeResources.map((res) => (
              <DigitalResourceProductCard
                key={`${activeStage.id}-${res.id}`}
                id={res.id}
                title={res.title}
                description={res.description}
                price={res.price}
                image={res.image}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export { INDIVIDUAL_DIGITAL_RESOURCES };
