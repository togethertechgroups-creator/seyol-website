'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Check,
  ShoppingBag,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { productsData } from '../../data/products';

// =========================================================================
// TYPES & DATA DEFINITIONS
// =========================================================================

export type SupportTarget = 'baby' | 'mother' | 'both';

export type RoutineRequirement =
  | 'baby-massage'
  | 'baby-tummy'
  | 'mother-massage'
  | 'traditional-postpartum'
  | 'complete-routine';

interface BundleRecommendation {
  id: string;
  name: string;
  productIds: string[];
}

const REQUIREMENT_RECOMMENDATIONS: Record<RoutineRequirement, BundleRecommendation> = {
  'baby-massage': {
    id: 'bundle-baby-massage-tummy',
    name: 'Baby Massage & Tummy Care Essentials Bundle',
    productIds: [
      'product-soothing-baby-oil',
      'product-bath-powder',
      'product-nourishing-baby-oil',
      'product-tummy-roll-on',
    ],
  },
  'baby-tummy': {
    id: 'bundle-baby-tummy',
    name: 'Baby Massage & Tummy Care Essentials Bundle',
    productIds: [
      'product-soothing-baby-oil',
      'product-tummy-roll-on',
    ],
  },
  'mother-massage': {
    id: 'bundle-mother-comfort',
    name: 'Mother’s Postpartum Comfort Bundle',
    productIds: [
      'traditional-prasava-legiyam',
      'product-bath-sachet',
      'product-restorative-oil',
      'traditional-sambirani-set',
    ],
  },
  'traditional-postpartum': {
    id: 'bundle-mother-traditional',
    name: 'Mother’s Postpartum Comfort Bundle',
    productIds: [
      'traditional-prasava-legiyam',
      'product-bath-sachet',
      'product-restorative-oil',
      'traditional-sambirani-set',
    ],
  },
  'complete-routine': {
    id: 'bundle-complete-care',
    name: 'Mother & Baby Complete Care Bundle',
    productIds: [
      'product-soothing-baby-oil',
      'product-bath-powder',
      'product-tummy-roll-on',
      'traditional-prasava-legiyam',
      'ayurvedic-baby-kajal',
      'product-bath-sachet',
      'product-restorative-oil',
      'traditional-sambirani-set',
    ],
  },
};

function computeRecommendation(
  target: SupportTarget,
  requirement: RoutineRequirement
): BundleRecommendation {
  if (REQUIREMENT_RECOMMENDATIONS[requirement]) {
    return REQUIREMENT_RECOMMENDATIONS[requirement];
  }
  if (target === 'mother') {
    return REQUIREMENT_RECOMMENDATIONS['mother-massage'];
  }
  if (target === 'baby') {
    return REQUIREMENT_RECOMMENDATIONS['baby-massage'];
  }
  return REQUIREMENT_RECOMMENDATIONS['complete-routine'];
}

export function ProductRecommendationQuiz() {
  const { addToCart, openCart } = useCart();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedTarget, setSelectedTarget] = useState<SupportTarget | null>(null);
  const [selectedRequirement, setSelectedRequirement] = useState<RoutineRequirement | null>(null);
  const [addedSuccess, setAddedSuccess] = useState(false);

  const handleNextFromStep1 = (target: SupportTarget) => {
    setSelectedTarget(target);
    setStep(2);
  };

  const handleNextFromStep2 = (requirement: RoutineRequirement) => {
    setSelectedRequirement(requirement);
    setStep(3);
  };

  const handleRestart = () => {
    setSelectedTarget(null);
    setSelectedRequirement(null);
    setStep(1);
  };

  const recommendedBundle: BundleRecommendation =
    selectedTarget && selectedRequirement
      ? computeRecommendation(selectedTarget, selectedRequirement)
      : REQUIREMENT_RECOMMENDATIONS['complete-routine'];

  const recommendedProducts = recommendedBundle.productIds
    .map((id) => productsData.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleAddAllToCart = () => {
    recommendedProducts.forEach((prod) => {
      addToCart(
        {
          id: prod.id,
          title: prod.title,
          price: prod.price,
          currency: prod.currency === 'INR' ? 'INR' : 'SGD',
          volumeOrType: prod.volume,
          image: prod.image,
        },
        1
      );
    });

    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      openCart();
    }, 500);
  };

  return (
    <div className="max-w-[1360px] mx-auto space-y-10 sm:space-y-12">
      {/* 1. QUIZ INTRODUCTION HEADER */}
      <header className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
          Build Your{' '}
          <span
            className="italic font-serif text-[#7B1131]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Routine
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base md:text-lg text-[#55403D] max-w-2xl mx-auto leading-relaxed">
          Answer two quick questions to find the right combination of products for your routines.
        </p>
      </header>

      {/* QUIZ INTERACTIVE CONTAINER */}
      <div className="max-w-4xl mx-auto bg-white rounded-3xl sm:rounded-[32px] border border-[#EAE1D5] p-6 sm:p-10 lg:p-12 shadow-[0_6px_30px_rgba(58,29,29,0.06)] relative overflow-hidden transition-all duration-300">
        {/* TOP PROGRESS INDICATOR */}
        <div className="mb-8 sm:mb-10">
          <div className="flex items-center justify-between text-xs font-heading font-extrabold tracking-wider uppercase text-[#7A6363] mb-3">
            <span className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${step === 3 ? 'bg-emerald-600' : 'bg-[#7B1131]'}`} />
              {step === 1 && 'Step 1 of 2: Identify Needs'}
              {step === 2 && 'Step 2 of 2: Care Requirements'}
              {step === 3 && 'Recommendation Ready'}
            </span>
            <span className="text-[#7B1131] font-bold">
              {step === 1 && '50% Complete'}
              {step === 2 && '100% Ready'}
              {step === 3 && 'Result'}
            </span>
          </div>

          <div className="h-2 w-full bg-[#FAF0EB] rounded-full overflow-hidden border border-[#EAC8D2]/40">
            <div
              className="h-full bg-[#7B1131] transition-all duration-500 ease-out rounded-full"
              style={{
                width: step === 1 ? '50%' : '100%',
              }}
            />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* STEP 1: QUESTION 1 – IDENTIFY CUSTOMER NEEDS                              */}
        {/* ========================================================================= */}
        {step === 1 && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div className="text-center sm:text-left space-y-1.5">
              <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-[#7B1131]">
                Question 1
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#3A1D1D] leading-snug">
                Who would you like the routine to support?
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={() => setSelectedTarget('baby')}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                  selectedTarget === 'baby'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <h4 className="font-heading font-extrabold text-base text-[#3A1D1D]">
                  Mainly Baby
                </h4>
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                    selectedTarget === 'baby'
                      ? 'border-[#7B1131] bg-[#7B1131] text-white'
                      : 'border-[#D1C2B5] bg-white'
                  }`}
                >
                  {selectedTarget === 'baby' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTarget('mother')}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                  selectedTarget === 'mother'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <h4 className="font-heading font-extrabold text-base text-[#3A1D1D]">
                  Mainly Mother
                </h4>
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                    selectedTarget === 'mother'
                      ? 'border-[#7B1131] bg-[#7B1131] text-white'
                      : 'border-[#D1C2B5] bg-white'
                  }`}
                >
                  {selectedTarget === 'mother' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setSelectedTarget('both')}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                  selectedTarget === 'both'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <h4 className="font-heading font-extrabold text-base text-[#3A1D1D]">
                  Both Mother and Baby
                </h4>
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                    selectedTarget === 'both'
                      ? 'border-[#7B1131] bg-[#7B1131] text-white'
                      : 'border-[#D1C2B5] bg-white'
                  }`}
                >
                  {selectedTarget === 'both' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="button"
                disabled={!selectedTarget}
                onClick={() => selectedTarget && handleNextFromStep1(selectedTarget)}
                className={`px-7 py-3.5 rounded-full font-heading font-bold text-xs sm:text-sm tracking-wide flex items-center gap-2 transition-all duration-200 ${
                  selectedTarget
                    ? 'bg-[#7B1131] hover:bg-[#5A0C24] text-white shadow-warm-md hover:scale-105 active:scale-95 cursor-pointer'
                    : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                }`}
              >
                <span>Continue to Question 2</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 2: QUESTION 2 – SELECT CARE REQUIREMENTS                            */}
        {/* ========================================================================= */}
        {step === 2 && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div className="text-center sm:text-left space-y-1.5">
              <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-[#7B1131]">
                Question 2
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#3A1D1D] leading-snug">
                What would you most like help building a routine around?
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { id: 'baby-massage' as RoutineRequirement, title: 'Baby massage and everyday care' },
                { id: 'baby-tummy' as RoutineRequirement, title: 'Baby tummy comfort' },
                {
                  id: 'mother-massage' as RoutineRequirement,
                  title: "Mother's postpartum massage and recovery",
                },
                {
                  id: 'traditional-postpartum' as RoutineRequirement,
                  title: 'Traditional postpartum care',
                },
                {
                  id: 'complete-routine' as RoutineRequirement,
                  title: 'A complete mother and baby routine',
                  spanFull: true,
                },
              ].map((opt) => {
                const isSelected = selectedRequirement === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedRequirement(opt.id)}
                    className={`${
                      opt.spanFull ? 'sm:col-span-2' : ''
                    } p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-3.5 ${
                      isSelected
                        ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                        : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                    }`}
                  >
                    <h4 className="font-heading font-extrabold text-sm sm:text-base text-[#3A1D1D] leading-snug">
                      {opt.title}
                    </h4>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'border-[#7B1131] bg-[#7B1131] text-white'
                          : 'border-[#D1C2B5] bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-3 rounded-full text-xs sm:text-sm font-heading font-bold text-[#6E5652] hover:text-[#7B1131] hover:bg-[#FAF0EB] transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                <span>Back</span>
              </button>

              <button
                type="button"
                disabled={!selectedRequirement}
                onClick={() => selectedRequirement && handleNextFromStep2(selectedRequirement)}
                className={`px-7 py-3.5 rounded-full font-heading font-bold text-xs sm:text-sm tracking-wide flex items-center gap-2 transition-all duration-200 ${
                  selectedRequirement
                    ? 'bg-[#7B1131] hover:bg-[#5A0C24] text-white shadow-warm-md hover:scale-105 active:scale-95 cursor-pointer'
                    : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'
                }`}
              >
                <span>View Recommendation</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* STEP 3: RECOMMENDATION RESULTS – INDIVIDUAL PRODUCTS IN BUNDLE            */}
        {/* ========================================================================= */}
        {step === 3 && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div className="text-center space-y-2 pb-1">
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3A1D1D]">
                Your Recommended Care Bundle
              </h3>
              <p className="font-serif italic font-bold text-xl sm:text-2xl text-[#7B1131]">
                {recommendedBundle.name}
              </p>
            </div>

            {/* Individual Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {recommendedProducts.map((prod) => (
                <Link
                  key={prod.id}
                  href={`/products/${prod.slug}`}
                  className="bg-[#FAF6EE] rounded-2xl border border-[#EAE1D5] hover:border-[#7B1131]/40 p-4 flex items-start gap-4 transition-all duration-200 hover:shadow-warm-sm group"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden bg-white border border-[#EAE1D5] shrink-0">
                    <img
                      src={prod.image}
                      alt={prod.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0 space-y-1 text-left">
                    <h4 className="font-heading font-bold text-sm sm:text-base text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                      {prod.title}
                    </h4>
                    <p className="font-sans text-xs text-[#6E5652] leading-relaxed">
                      {prod.shortDescription}
                    </p>
                    <div className="pt-1 flex items-center gap-2 text-xs">
                      {prod.volume && (
                        <span className="font-semibold text-[#55403D]">{prod.volume}</span>
                      )}
                      {prod.volume && <span className="text-[#C8B9AE]">•</span>}
                      <span className="font-heading font-extrabold text-[#7B1131]">
                        S${Number(prod.price).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Add All to Cart + Restart */}
            <div className="pt-2 flex flex-col items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleAddAllToCart}
                className={`px-8 sm:px-10 py-3.5 rounded-full font-heading font-bold text-xs sm:text-sm tracking-wide transition-all duration-200 cursor-pointer flex items-center gap-2 shadow-warm-md hover:scale-105 active:scale-95 ${
                  addedSuccess
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#7B1131] hover:bg-[#5A0C24] text-white'
                }`}
              >
                {addedSuccess ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Added All to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add All to Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="text-xs sm:text-sm font-heading font-bold text-[#6E5652] hover:text-[#7B1131] transition-colors inline-flex items-center gap-1.5 cursor-pointer hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Start Again (Change Answers)</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductRecommendationQuiz;
