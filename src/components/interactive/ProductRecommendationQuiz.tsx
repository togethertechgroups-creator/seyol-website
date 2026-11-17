'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  ArrowLeft, 
  RotateCcw, 
  Check, 
  ShoppingBag, 
  Star,
  CheckCircle2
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
  badge: string;
  subtitle: string;
  shortDescription: string;
  keyBenefits: string[];
  price: number;
  originalPrice: number;
  savings: number;
  image: string;
  productIds: string[];
  link: string;
}

const BUNDLE_RECOMMENDATIONS: Record<string, BundleRecommendation> = {
  'baby-essentials': {
    id: 'bundle-baby-essentials',
    name: 'Baby Massage & Tummy Care Essentials Bundle',
    badge: 'NEWBORN & INFANT CARE',
    subtitle: 'Daily infant massage and fast colic comfort ritual.',
    shortDescription:
      'A thoughtful pairing of cold-pressed soothing baby oil and pure Hing colic roll-on designed for peaceful digestion, calm sleep, and sacred daily bonding.',
    keyBenefits: [
      '100% edible-grade sweet almond & virgin coconut oil for delicate skin barrier hydration',
      'Fast topical colic & gas relief roll-on formulated with pure Hing (Asafoetida) and Ajwain',
      'Pediatrician approved, chemical-free and completely safe from newborn day one',
      'Encourages deeper, longer night sleep cycles and calms fussy evening crying'
    ],
    price: 1070,
    originalPrice: 1250,
    savings: 180,
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=800',
    productIds: ['product-soothing-baby-oil', 'product-tummy-roll-on'],
    link: '/products',
  },
  'mother-comfort': {
    id: 'bundle-mother-comfort',
    name: "Mother's Postpartum Comfort Bundle",
    badge: 'MATERNAL HEALING SUITE',
    subtitle: 'Sacred 40-day confinement recovery & herbal bath ritual.',
    shortDescription:
      'Time-honoured South Indian confinement recovery suite featuring warming restorative abhyanga oil and authentic Vethu Kuli herbal sitz bath sachets.',
    keyBenefits: [
      'Fortified sesame base infused with 28 classical Ayurvedic herbs for uterine involution',
      'Mess-free Vethu Kuli steeping sachets with Nirgundi & Neem soothe perineal soreness',
      'Relieves intense nursing shoulder strain, lower back stiffness, and joint aches',
      'Drives away postpartum bodily chills and promotes deep restorative sleep'
    ],
    price: 1540,
    originalPrice: 1790,
    savings: 250,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    productIds: ['product-restorative-oil', 'product-bath-sachet'],
    link: '/products',
  },
  'complete-care': {
    id: 'bundle-complete-care',
    name: 'Mother & Baby Complete Care Bundle',
    badge: 'GRAND CONFINEMENT SUITE',
    subtitle: 'All-in-one harmonious care for mother’s healing and baby’s first 100 days.',
    shortDescription:
      'The complete grandmother-perfected heirloom collection providing all essentials for infant massage, bath & colic relief paired with mother’s full physical postpartum recovery.',
    keyBenefits: [
      'All-in-one comprehensive solution for both mother and infant throughout the fourth trimester',
      'Complete infant suite: Soothing Baby Massage Oil + Soap-Free Bath Powder + Colic Roll-On',
      'Complete maternal suite: Restorative Mother Oil + Warming Herbal Bath Sachets',
      'Substantial bundle savings packaged in our signature keepsake gift box'
    ],
    price: 2490,
    originalPrice: 3130,
    savings: 640,
    image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=800',
    productIds: [
      'product-soothing-baby-oil',
      'product-bath-powder',
      'product-tummy-roll-on',
      'product-restorative-oil',
      'product-bath-sachet',
    ],
    link: '/products',
  },
};

// =========================================================================
// MAPPING LOGIC
// =========================================================================

function computeRecommendation(target: SupportTarget, requirement: RoutineRequirement): BundleRecommendation {
  // If target is both, or requirement is complete-routine, recommend complete care bundle
  if (target === 'both' || requirement === 'complete-routine') {
    return BUNDLE_RECOMMENDATIONS['complete-care'];
  }

  // If target is mother, recommend mother's postpartum comfort bundle
  if (target === 'mother') {
    return BUNDLE_RECOMMENDATIONS['mother-comfort'];
  }

  // If target is baby, recommend baby essentials bundle
  if (target === 'baby') {
    return BUNDLE_RECOMMENDATIONS['baby-essentials'];
  }

  return BUNDLE_RECOMMENDATIONS['complete-care'];
}

// =========================================================================
// MAIN COMPONENT
// =========================================================================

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
      : BUNDLE_RECOMMENDATIONS['complete-care'];

  const handleAddBundleToCart = () => {
    const productsInBundle = productsData.filter((p) =>
      recommendedBundle.productIds.includes(p.id)
    );

    if (productsInBundle.length > 0) {
      productsInBundle.forEach((prod) => {
        addToCart(
          {
            id: prod.id,
            title: prod.title,
            price: prod.price,
            volumeOrType: prod.volume,
            image: prod.image,
          },
          1
        );
      });
    } else {
      // Fallback single bundle addition
      addToCart(
        {
          id: recommendedBundle.id,
          title: recommendedBundle.name,
          price: recommendedBundle.price,
          volumeOrType: recommendedBundle.badge,
          image: recommendedBundle.image,
        },
        1
      );
    }

    setAddedSuccess(true);
    setTimeout(() => {
      setAddedSuccess(false);
      openCart();
    }, 700);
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
        <p className="font-sans text-sm sm:text-base md:text-lg text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
          Answer two simple questions to discover the right care routine for you and your baby.
        </p>
      </header>

      {/* QUIZ INTERACTIVE CONTAINER */}
      <div className="max-w-3xl mx-auto bg-white rounded-3xl sm:rounded-[32px] border border-[#EAE1D5] p-6 sm:p-10 lg:p-12 shadow-[0_6px_30px_rgba(58,29,29,0.06)] relative overflow-hidden transition-all duration-300">
        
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

          {/* 2-Step Progress Bar Track */}
          <div className="h-2 w-full bg-[#FAF0EB] rounded-full overflow-hidden border border-[#EAC8D2]/40">
            <div 
              className="h-full bg-[#7B1131] transition-all duration-500 ease-out rounded-full"
              style={{
                width: step === 1 ? '50%' : '100%'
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

            {/* 3 Selectable Option Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              
              {/* Option A: Mainly Baby */}
              <button
                type="button"
                onClick={() => setSelectedTarget('baby')}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-4 group ${
                  selectedTarget === 'baby'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <div className="flex items-center justify-end w-full">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                    selectedTarget === 'baby' ? 'border-[#7B1131] bg-[#7B1131] text-white' : 'border-[#D1C2B5] bg-white'
                  }`}>
                    {selectedTarget === 'baby' && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-base text-[#3A1D1D] mb-1">
                    Mainly Baby
                  </h4>
                  <p className="font-sans text-xs text-[#6E5652] leading-relaxed">
                    Gentle touch, daily massage, baby bath-time & colic relief.
                  </p>
                </div>
              </button>

              {/* Option B: Mainly Mother */}
              <button
                type="button"
                onClick={() => setSelectedTarget('mother')}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-4 group ${
                  selectedTarget === 'mother'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <div className="flex items-center justify-end w-full">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                    selectedTarget === 'mother' ? 'border-[#7B1131] bg-[#7B1131] text-white' : 'border-[#D1C2B5] bg-white'
                  }`}>
                    {selectedTarget === 'mother' && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-base text-[#3A1D1D] mb-1">
                    Mainly Mother
                  </h4>
                  <p className="font-sans text-xs text-[#6E5652] leading-relaxed">
                    Postpartum recovery, uterine healing, herbal baths & abhyanga.
                  </p>
                </div>
              </button>

              {/* Option C: Both Mother and Baby */}
              <button
                type="button"
                onClick={() => setSelectedTarget('both')}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-4 group ${
                  selectedTarget === 'both'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <div className="flex items-center justify-end w-full">
                  <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                    selectedTarget === 'both' ? 'border-[#7B1131] bg-[#7B1131] text-white' : 'border-[#D1C2B5] bg-white'
                  }`}>
                    {selectedTarget === 'both' && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-base text-[#3A1D1D] mb-1">
                    Both Mother and Baby
                  </h4>
                  <p className="font-sans text-xs text-[#6E5652] leading-relaxed">
                    A harmonious collection caring for newborn growth and mother’s healing.
                  </p>
                </div>
              </button>

            </div>

            {/* Navigation Footer */}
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

            {/* 5 Selectable Requirement Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              
              {/* Option 1 */}
              <button
                type="button"
                onClick={() => setSelectedRequirement('baby-massage')}
                className={`p-4 sm:p-4.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-start justify-between gap-3.5 ${
                  selectedRequirement === 'baby-massage'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <div className="flex-1">
                  <h4 className="font-heading font-extrabold text-sm sm:text-base text-[#3A1D1D] leading-snug">
                    Baby massage and everyday care
                  </h4>
                  <p className="font-sans text-xs text-[#6E5652] mt-0.5 leading-relaxed">
                    Daily baby touch rituals, skin barrier nourishment & sleep comfort.
                  </p>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                  selectedRequirement === 'baby-massage' ? 'border-[#7B1131] bg-[#7B1131] text-white' : 'border-[#D1C2B5] bg-white'
                }`}>
                  {selectedRequirement === 'baby-massage' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>

              {/* Option 2 */}
              <button
                type="button"
                onClick={() => setSelectedRequirement('baby-tummy')}
                className={`p-4 sm:p-4.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-start justify-between gap-3.5 ${
                  selectedRequirement === 'baby-tummy'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <div className="flex-1">
                  <h4 className="font-heading font-extrabold text-sm sm:text-base text-[#3A1D1D] leading-snug">
                    Baby tummy comfort
                  </h4>
                  <p className="font-sans text-xs text-[#6E5652] mt-0.5 leading-relaxed">
                    Trapped gas relief, colic soothing & calming evening fussiness.
                  </p>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                  selectedRequirement === 'baby-tummy' ? 'border-[#7B1131] bg-[#7B1131] text-white' : 'border-[#D1C2B5] bg-white'
                }`}>
                  {selectedRequirement === 'baby-tummy' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>

              {/* Option 3 */}
              <button
                type="button"
                onClick={() => setSelectedRequirement('mother-massage')}
                className={`p-4 sm:p-4.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-start justify-between gap-3.5 ${
                  selectedRequirement === 'mother-massage'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <div className="flex-1">
                  <h4 className="font-heading font-extrabold text-sm sm:text-base text-[#3A1D1D] leading-snug">
                    Mother&apos;s postpartum massage and recovery
                  </h4>
                  <p className="font-sans text-xs text-[#6E5652] mt-0.5 leading-relaxed">
                    Maternal abhyanga, nursing back relief & gentle uterine toning.
                  </p>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                  selectedRequirement === 'mother-massage' ? 'border-[#7B1131] bg-[#7B1131] text-white' : 'border-[#D1C2B5] bg-white'
                }`}>
                  {selectedRequirement === 'mother-massage' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>

              {/* Option 4 */}
              <button
                type="button"
                onClick={() => setSelectedRequirement('traditional-postpartum')}
                className={`p-4 sm:p-4.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-start justify-between gap-3.5 ${
                  selectedRequirement === 'traditional-postpartum'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <div className="flex-1">
                  <h4 className="font-heading font-extrabold text-sm sm:text-base text-[#3A1D1D] leading-snug">
                    Traditional postpartum care
                  </h4>
                  <p className="font-sans text-xs text-[#6E5652] mt-0.5 leading-relaxed">
                    Warming herbal baths (Vethu Kuli), sitz steeping & sacred rest.
                  </p>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                  selectedRequirement === 'traditional-postpartum' ? 'border-[#7B1131] bg-[#7B1131] text-white' : 'border-[#D1C2B5] bg-white'
                }`}>
                  {selectedRequirement === 'traditional-postpartum' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>

              {/* Option 5: Span across columns */}
              <button
                type="button"
                onClick={() => setSelectedRequirement('complete-routine')}
                className={`sm:col-span-2 p-4 sm:p-4.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex items-start justify-between gap-3.5 ${
                  selectedRequirement === 'complete-routine'
                    ? 'bg-[#FAF0EB] border-[#7B1131] shadow-warm-sm ring-2 ring-[#7B1131]/20 scale-[1.01]'
                    : 'bg-[#FAF6EE]/50 hover:bg-[#FAF0EB]/60 border-[#EAE1D5] hover:border-[#7B1131]/40'
                }`}
              >
                <div className="flex-1">
                  <h4 className="font-heading font-extrabold text-sm sm:text-base text-[#3A1D1D] leading-snug">
                    A complete mother and baby routine
                  </h4>
                  <p className="font-sans text-xs text-[#6E5652] mt-0.5 leading-relaxed">
                    Complete all-in-one routine harmonizing infant care with mother’s recovery.
                  </p>
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                  selectedRequirement === 'complete-routine' ? 'border-[#7B1131] bg-[#7B1131] text-white' : 'border-[#D1C2B5] bg-white'
                }`}>
                  {selectedRequirement === 'complete-routine' && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
              </button>

            </div>

            {/* Navigation Footer */}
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
        {/* STEP 3: RECOMMENDATION RESULTS – RECOMMENDED BUNDLE                       */}
        {/* ========================================================================= */}
        {step === 3 && (
          <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            
            <div className="text-center space-y-1.5 pb-2">
              <span className="text-xs font-heading font-extrabold uppercase tracking-widest text-[#7B1131] bg-[#FAF0EB] border border-[#EAC8D2] px-3.5 py-1 rounded-full inline-block">
                Tailored for Your Answers
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3A1D1D]">
                Your Recommended Care Bundle
              </h3>
            </div>

            {/* Recommended Bundle Card */}
            <div className="bg-[#FAF6EE] rounded-3xl border border-[#EAE1D5] overflow-hidden p-6 sm:p-8 shadow-warm-sm flex flex-col md:flex-row gap-6 sm:gap-8 items-center">
              
              {/* Product Image */}
              <div className="relative w-full md:w-5/12 aspect-square rounded-2xl overflow-hidden bg-white border border-[#EAE1D5] shrink-0">
                <img
                  src={recommendedBundle.image}
                  alt={recommendedBundle.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-[#7B1131] text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                  {recommendedBundle.badge}
                </span>
              </div>

              {/* Bundle Content */}
              <div className="flex-1 space-y-4 text-left w-full">
                <div>
                  <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-[#3A1D1D] leading-snug">
                    {recommendedBundle.name}
                  </h4>
                  <p className="font-sans text-xs sm:text-sm text-[#6E5652] mt-1 leading-relaxed">
                    {recommendedBundle.shortDescription}
                  </p>
                </div>

                {/* Key Benefits */}
                <div className="space-y-2 pt-1 border-t border-[#EAE1D5]/70">
                  <div className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-[#7B1131]">
                    Key Routine Benefits:
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#55403D]">
                    {recommendedBundle.keyBenefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#7B1131] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Pricing & CTA Row */}
                <div className="pt-3 border-t border-[#EAE1D5]/70 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] text-emerald-700 font-bold">
                      Save ₹{recommendedBundle.savings} with Bundle
                    </div>
                    <div className="flex items-baseline space-x-2">
                      <span className="font-heading font-extrabold text-2xl text-[#7B1131]">
                        ₹{recommendedBundle.price}
                      </span>
                      <span className="text-xs text-neutral-400 line-through">
                        ₹{recommendedBundle.originalPrice}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleAddBundleToCart}
                      className={`px-6 sm:px-7 py-3 rounded-full font-heading font-bold text-xs sm:text-sm tracking-wide transition-all duration-200 cursor-pointer flex items-center gap-2 shadow-warm-md hover:scale-105 active:scale-95 ${
                        addedSuccess
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#7B1131] hover:bg-[#5A0C24] text-white'
                      }`}
                    >
                      {addedSuccess ? (
                        <>
                          <Check className="w-4 h-4 stroke-[3]" />
                          <span>Added to Cart!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" />
                          <span>Shop Bundle Now</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Restart Quiz Option */}
            <div className="pt-2 text-center flex items-center justify-center gap-4">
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
