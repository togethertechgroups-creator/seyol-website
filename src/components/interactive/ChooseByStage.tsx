'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useCmsContent } from '../../context/CmsDynamicContext';
import { 
  FileText, 
  CheckCircle2, 
  Download, 
  BookOpen, 
  ArrowRight, 
  Sparkles,
  Layers
} from 'lucide-react';

interface StageData {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  resources: {
    title: string;
    type: 'Guide' | 'Checklist' | 'Template' | 'Sheet' | 'Chart' | 'e-Booklet' | 'Log' | 'Planner' | 'Poster';
  }[];
}

const STAGES: StageData[] = [
  {
    id: 'during-pregnancy',
    title: 'During Pregnancy',
    subtitle: 'Nurture comfort, movement and trimester wellness',
    image: '/images/during-pregnancy.jpg',
    resources: [
      { title: 'Prenatal Massage Safety Guide', type: 'Guide' },
      { title: 'Pregnancy-Safe Exercise Guide by Trimester', type: 'Guide' },
      { title: 'Birth Ball Exercises Guide', type: 'Guide' },
      { title: 'Pelvic Floor Exercise Routine', type: 'Guide' },
      { title: 'Partner Massage Techniques', type: 'Guide' },
      { title: 'Breathing & Relaxation Techniques', type: 'Guide' },
    ],
  },
  {
    id: 'preparing-for-birth',
    title: 'Preparing for Birth',
    subtitle: 'Labour support, birthing plans and birth pack checklists',
    image: '/images/preparing-for-baby.jpg',
    resources: [
      { title: 'Hospital Bag Checklist', type: 'Checklist' },
      { title: 'Birth Plan Template', type: 'Template' },
      { title: 'Stages of Labour Explained Guide', type: 'Guide' },
      { title: 'Birthing Positions Illustrated Sheet', type: 'Sheet' },
      { title: 'Partner’s Guide to Labour Support', type: 'Guide' },
      { title: 'Acupressure Points for Labour Comfort Chart', type: 'Chart' },
    ],
  },
  {
    id: 'first-days-after-birth',
    title: 'The First Days After Birth',
    subtitle: 'Immediate neonatal handling, latching and feeding routines',
    image: '/images/baby-arrived.jpg',
    resources: [
      { title: 'Newborn Care Guide: The First 30 Days', type: 'Guide' },
      { title: 'Newborn Feeding & Sleep Log', type: 'Log' },
      { title: 'Diaper Changing & Umbilical Cord Care Guide', type: 'Guide' },
      { title: 'Safe Swaddling Step-by-Step Sheet', type: 'Sheet' },
      { title: 'Baby Cry & Soothing Techniques Chart', type: 'Chart' },
      { title: 'Latching Techniques Illustrated Guide', type: 'Guide' },
      { title: 'Breastfeeding Positions Poster', type: 'Poster' },
      { title: 'Bottle Feeding & Sterilisation Checklist', type: 'Checklist' },
      { title: 'Pumping & Milk Storage Guide', type: 'Guide' },
      { title: 'Breastfeeding Troubleshooting Guide', type: 'Guide' },
    ],
  },
  {
    id: 'postpartum-confinement',
    title: 'Postpartum & Confinement',
    subtitle: 'Sacred maternal recovery, belly wrap & nutrition wisdom',
    image: '/images/preparing-postpartum.jpg',
    resources: [
      { title: 'Postpartum Recovery Timeline', type: 'Chart' },
      { title: 'Benefits of Postpartum Massage e-Booklet', type: 'e-Booklet' },
      { title: 'Abdominal Binding Guide', type: 'Guide' },
      { title: 'Confinement Meal Planner', type: 'Planner' },
      { title: 'Traditional Confinement Recipes e-Book', type: 'e-Booklet' },
      { title: 'Breastfeeding Nutrition Guide', type: 'Guide' },
      { title: 'Self-Massage Techniques', type: 'Guide' },
    ],
  },
  {
    id: 'newborn-early-baby-care',
    title: 'Newborn & Early Baby Care',
    subtitle: 'Daily infant hygiene, bath holds, cord care and sleep safety',
    image: '/assets4/stage-baby-care.png',
    resources: [
      { title: 'Newborn Care Guide: The First 30 Days', type: 'Guide' },
      { title: 'Diaper, Changing & Umbilical Cord Care Guide', type: 'Guide' },
      { title: 'Safe Swaddling Step-by-Step Sheet', type: 'Sheet' },
      { title: 'Baby Cry & Soothing Techniques Chart', type: 'Chart' },
      { title: 'Newborn Feeding & Sleep Log', type: 'Log' },
    ],
  },
];

interface ChooseByStageProps {
  onBrowseResources?: (stage: string) => void;
}

export default function ChooseByStage({ onBrowseResources }: ChooseByStageProps) {
  const { resourcesChooseStageData } = useCmsContent();
  const stagesList = (resourcesChooseStageData?.stages && resourcesChooseStageData.stages.length > 0)
    ? resourcesChooseStageData.stages
    : STAGES;

  const [activeStageId, setActiveStageId] = useState<string>('during-pregnancy');

  const activeStage = stagesList.find((s) => s.id === activeStageId) || stagesList[0] || STAGES[0];

  const handleStageClick = (stageId: string) => {
    setActiveStageId(stageId);
    if (onBrowseResources) {
      onBrowseResources(stageId);
    }
  };

  const title = resourcesChooseStageData?.sectionTitle || 'Choose by Stage';
  const subtitle = resourcesChooseStageData?.sectionSubtitle || 'Select where you are in your parenthood journey to explore curated educational guides, checklists and safe traditional care tools.';

  return (
    <section id="choose-stage" className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5]">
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

        {/* 5 Stage Cards Grid Following Previous Pages Format */}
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
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20 z-[1]" />
                </div>

                {/* Card Content */}
                <div className="relative z-10 w-full space-y-1.5 text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E8C574]">
                      {stage.resources.length} Resources
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#E8C574] ring-2 ring-white" />
                    )}
                  </div>

                  <h3 className="font-heading text-base sm:text-[17px] font-extrabold text-white leading-snug drop-shadow-md">
                    {stage.title}
                  </h3>

                  <p className="text-[11px] text-[#FAF0EB]/90 leading-snug line-clamp-2">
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

        {/* Selected Stage Resources Panel */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border-2 border-[#EAE1D5] shadow-warm-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#EAE1D5]">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7B1131]">
                Active Stage Collection
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3A1D1D]">
                {activeStage.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5652]">
                {activeStage.subtitle}
              </p>
            </div>

            <div className="shrink-0 flex items-center space-x-2">
              <span className="px-3.5 py-1.5 rounded-full bg-[#FAF0EB] text-[#7B1131] border border-[#EAC8D2] text-xs font-bold">
                {activeStage.resources.length} Guides &amp; Checklists
              </span>
            </div>
          </div>

          {/* Resources Grid for this stage */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
            {activeStage.resources.map((res, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#EAE1D5] hover:border-[#7B1131]/40 hover:bg-white transition-all shadow-xs flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-end">
                    <FileText className="w-4 h-4 text-[#C8A45D]" />
                  </div>

                  <h4 className="font-heading font-bold text-sm sm:text-base text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                    {res.title}
                  </h4>
                </div>

                <div className="pt-2 border-t border-[#EAE1D5]/60 flex items-center justify-between text-xs font-semibold text-[#7B1131]">
                  <span>Free PDF Resource</span>
                  <span className="flex items-center space-x-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Instant View</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
