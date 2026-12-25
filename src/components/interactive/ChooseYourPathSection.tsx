'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { caregiverPathwaysList } from '../../data/careers';
import { SeyolCareerPathwayId } from '../../types';

interface ChooseYourPathSectionProps {
  /**
   * Optional controlled/callback handler when used directly on `/careers`
   * so clicking Yes/No or a pathway card updates the application form below
   * and scrolls to `#apply-to-join`.
   */
  onSelectPathway?: (
    pathwayId: SeyolCareerPathwayId,
    hasExperience: boolean,
    hasCertification: boolean,
  ) => void;
  onAnswersChange?: (hasExperience: boolean, hasCertification: boolean) => void;
}

export default function ChooseYourPathSection({
  onSelectPathway,
  onAnswersChange,
}: ChooseYourPathSectionProps) {
  const [hasExperience, setHasExperience] = useState<boolean>(false);
  const [hasTraining, setHasTraining] = useState<boolean>(false);

  // Mapping:
  // No exp + No training  => Foundation Care Training Pathway
  // No exp + Training     => Practical Care Training Pathway
  // Exp + No training     => Experienced Care Provider Pathway
  // Exp + Training        => Professional Care Provider Pathway
  const recommendedPathwayId: SeyolCareerPathwayId = useMemo(() => {
    if (!hasExperience && !hasTraining) return 'pathway-1-foundation';
    if (!hasExperience && hasTraining) return 'pathway-2-practical';
    if (hasExperience && !hasTraining) return 'pathway-3-experienced';
    return 'pathway-4-professional';
  }, [hasExperience, hasTraining]);

  const handleExperienceChange = (val: boolean) => {
    setHasExperience(val);
    onAnswersChange?.(val, hasTraining);
  };

  const handleTrainingChange = (val: boolean) => {
    setHasTraining(val);
    onAnswersChange?.(hasExperience, val);
  };

  return (
    <section
      id="choose-path"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10 sm:space-y-12"
    >
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold text-[#3A1D1D] leading-[1.18]">
          Choose Your{' '}
          <span
            className="italic font-serif text-[#7B1131]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Path
          </span>
        </h2>
        <p className="text-sm sm:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
          Whether you&apos;re just starting out or bringing years of experience, answer two simple questions to discover the right pathway for you at SEYOL.
        </p>
      </div>

      {/* Interactive Experience & Training Questions Box */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-[#EAE1D5] p-6 sm:p-8 md:p-10 shadow-warm-md space-y-5 sm:space-y-6">
        {/* Question 1: Experience */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#EAE1D5]/70">
          <div className="space-y-1 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wide text-[#C8A45D]">
              Question 1
            </span>
            <p className="font-heading font-semibold text-sm sm:text-base text-[#3A1D1D]">
              Do you already have hands-on experience in confinement, mother or newborn care?
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleExperienceChange(true)}
              aria-pressed={hasExperience === true}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                hasExperience === true
                  ? 'bg-[#7B1131] text-white shadow-md ring-2 ring-[#7B1131]/20 scale-105'
                  : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
              }`}
            >
              {hasExperience === true && <Check className="w-3.5 h-3.5 text-[#E8C574]" />}
              <span>Yes</span>
            </button>
            <button
              type="button"
              onClick={() => handleExperienceChange(false)}
              aria-pressed={hasExperience === false}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                hasExperience === false
                  ? 'bg-[#7B1131] text-white shadow-md ring-2 ring-[#7B1131]/20 scale-105'
                  : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
              }`}
            >
              {hasExperience === false && <Check className="w-3.5 h-3.5 text-[#E8C574]" />}
              <span>No</span>
            </button>
          </div>
        </div>

        {/* Question 2: Training */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl bg-[#FAF6EE] border border-[#EAE1D5]/70">
          <div className="space-y-1 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wide text-[#C8A45D]">
              Question 2
            </span>
            <p className="font-heading font-semibold text-sm sm:text-base text-[#3A1D1D]">
              Have you completed any relevant confinement or mother and baby care training?
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleTrainingChange(true)}
              aria-pressed={hasTraining === true}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                hasTraining === true
                  ? 'bg-[#7B1131] text-white shadow-md ring-2 ring-[#7B1131]/20 scale-105'
                  : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
              }`}
            >
              {hasTraining === true && <Check className="w-3.5 h-3.5 text-[#E8C574]" />}
              <span>Yes</span>
            </button>
            <button
              type="button"
              onClick={() => handleTrainingChange(false)}
              aria-pressed={hasTraining === false}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center space-x-1.5 cursor-pointer ${
                hasTraining === false
                  ? 'bg-[#7B1131] text-white shadow-md ring-2 ring-[#7B1131]/20 scale-105'
                  : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
              }`}
            >
              {hasTraining === false && <Check className="w-3.5 h-3.5 text-[#E8C574]" />}
              <span>No</span>
            </button>
          </div>
        </div>
      </div>

      {/* Four Pathway Cards Overview Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {caregiverPathwaysList.map((path) => {
          const isRecommended = path.id === recommendedPathwayId;
          const targetHref = `/careers?pathway=${path.id}&cert=${
            path.hasCertification ? 'yes' : 'no'
          }&exp=${path.hasExperience ? 'yes' : 'no'}#apply-to-join`;

          return (
            <div
              key={path.id}
              className={`rounded-3xl border p-6 flex flex-col justify-between shadow-warm-sm transition-all duration-300 hover:-translate-y-1 relative ${
                isRecommended
                  ? 'bg-white border-2 border-[#7B1131] ring-2 ring-[#7B1131]/20 shadow-warm-md'
                  : 'bg-cream-light border-[#EAE1D5] hover:border-[#C8A45D]/80'
              }`}
            >
              <div className="space-y-3">
                <div>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D] leading-snug">
                    {path.subtitle}
                  </h3>
                  <div className="text-xs font-semibold text-[#7B1131] mt-0.5">
                    {path.title}
                  </div>
                </div>

                <p className="text-xs text-[#6E5652] leading-relaxed">
                  {path.targetAudience}
                </p>
              </div>

              <div className="pt-5 border-t border-[#EAE1D5] mt-5">
                {onSelectPathway ? (
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPathway(
                        path.id as SeyolCareerPathwayId,
                        path.hasExperience,
                        path.hasCertification,
                      )
                    }
                    className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer ${
                      isRecommended
                        ? 'bg-[#7B1131] text-white shadow-sm hover:bg-[#5A0C24]'
                        : 'bg-[#FAF6EE] text-[#3A1D1D] border border-[#EAE1D5] hover:bg-[#EFE6D7]'
                    }`}
                  >
                    <span>
                      {isRecommended ? 'Recommended Track · Apply' : 'Select Track & Apply'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <Link
                    href={targetHref}
                    className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors ${
                      isRecommended
                        ? 'bg-[#7B1131] text-white shadow-sm hover:bg-[#5A0C24]'
                        : 'bg-[#FAF6EE] text-[#3A1D1D] border border-[#EAE1D5] hover:bg-[#EFE6D7]'
                    }`}
                  >
                    <span>
                      {isRecommended ? 'Recommended Track · Apply' : 'Select Track & Apply'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
