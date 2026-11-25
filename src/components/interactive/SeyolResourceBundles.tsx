'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check, X, Sparkles, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCmsContent } from '../../context/CmsDynamicContext';

export interface BundleItem {
  id: number;
  category: string;
  categoryKicker: string;
  title: string;
  description: string;
  price: string;
  numericPrice: number;
  oldPrice: string;
  image: string;
  resources: string[];
  tag: string;
}

const bundles: BundleItem[] = [
  {
    id: 1,
    category: 'Pregnancy',
    categoryKicker: 'PREGNANCY',
    title: 'Pregnancy Essentials Bundle',
    description:
      'Helpful resources to support your pregnancy journey and preparation for your little one.',
    price: 'S$ 29.00',
    numericPrice: 29,
    oldPrice: 'S$ 39.00',
    image: '/images/pregnancy-bundle.jpg',
    tag: 'POPULAR BUNDLE',
    resources: [
      'Pregnancy Preparation Guide',
      'Hospital Bag Checklist',
      'Birth Planning Worksheet',
      'Pregnancy Self-Care Guide',
    ],
  },
  {
    id: 2,
    category: 'Newborn Care',
    categoryKicker: 'NEWBORN CARE',
    title: 'Newborn Care Bundle',
    description:
      'Explore practical guides and checklists for preparing to care for your newborn.',
    price: 'S$ 25.00',
    numericPrice: 25,
    oldPrice: 'S$ 35.00',
    image: '/images/newborn-bundle.jpg',
    tag: 'NEW PARENT FAVOURITE',
    resources: [
      'Newborn Care Guide',
      'Baby Essentials Checklist',
      'Newborn Daily Routine Planner',
      'New Parent Checklist',
    ],
  },
  {
    id: 3,
    category: 'Baby Massage',
    categoryKicker: 'BABY MASSAGE',
    title: 'Baby Massage Bundle',
    description:
      'A collection of educational resources to help parents learn about baby massage routines.',
    price: 'S$ 19.00',
    numericPrice: 19,
    oldPrice: 'S$ 29.00',
    image: '/images/baby-massage-bundle.jpg',
    tag: 'LEARNING BUNDLE',
    resources: [
      'Baby Massage Learning Guide',
      'Massage Routine Checklist',
      'Preparation Guide',
      'Parent Reference Sheet',
    ],
  },
  {
    id: 4,
    category: 'Mother Care',
    categoryKicker: 'MOTHER CARE',
    title: 'Mum\'s Wellness Bundle',
    description:
      'Thoughtfully organised resources for personal wellbeing and everyday self-care.',
    price: 'S$ 22.00',
    numericPrice: 22,
    oldPrice: 'S$ 30.00',
    image: '/images/mum-wellness-bundle.jpg',
    tag: 'FOR MUMS',
    resources: [
      'Mum\'s Self-Care Guide',
      'Daily Wellness Planner',
      'Self-Care Checklist',
      'Reflection Worksheet',
    ],
  },
];

const filters = [
  'All Resources',
  'Pregnancy',
  'Newborn Care',
  'Baby Massage',
  'Mother Care',
];

interface SeyolResourceBundlesProps {
  onCheckout?: (bundle: BundleItem) => void;
}

export default function SeyolResourceBundles({ onCheckout }: SeyolResourceBundlesProps = {}) {
  const { addToCart, openCart } = useCart();
  const { resourcesBundlesData } = useCmsContent();
  const title = resourcesBundlesData?.sectionTitle || 'Resource Bundles';
  const subtitle = resourcesBundlesData?.sectionSubtitle || 'Discover thoughtfully grouped digital guides, practical checklists and learning resources to support your parenting journey.';
  const bundleList = (resourcesBundlesData?.bundles && resourcesBundlesData.bundles.length > 0)
    ? resourcesBundlesData.bundles
    : bundles;

  const [activeFilter, setActiveFilter] = useState('All Resources');
  const [selectedBundle, setSelectedBundle] = useState<BundleItem | null>(null);
  const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});

  const filteredBundles =
    activeFilter === 'All Resources'
      ? bundleList
      : bundleList.filter((bundle) => bundle.category === activeFilter);

  const handlePurchase = (bundle: any) => {
    if (onCheckout) {
      onCheckout(bundle);
      return;
    }

    addToCart({
      id: `bundle-${bundle.id}`,
      title: bundle.title,
      price: (bundle.numericPrice || 25) * 60, // S$ to approx INR for cart
      volumeOrType: 'Digital Bundle / PDF',
      image: bundle.image,
      isDigital: true,
    });

    setAddedIds((prev) => ({ ...prev, [bundle.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [bundle.id]: false }));
    }, 2000);

    openCart();
  };

  return (
    <section 
      id="resource-bundles"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5]"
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

          <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {filters.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#7B1131] text-white shadow-xs'
                    : 'bg-white text-[#5C4541] hover:text-[#7B1131] border border-[#E0D4C7] hover:border-[#7B1131]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* 4 Bundle Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6.5 lg:gap-6 items-stretch">
          {filteredBundles.map((bundle) => {
            const isAdded = !!addedIds[bundle.id];

            return (
              <article
                key={bundle.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#EAE1D5] hover:border-[#7B1131]/40 shadow-[0_4px_24px_rgba(58,29,29,0.05)] hover:shadow-[0_16px_36px_rgba(123,17,49,0.12)] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                {/* Image Container with Badge */}
                <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#FAF6EE]">
                  <Image
                    src={bundle.image}
                    alt={bundle.title}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />

                  {/* Top-Left Tag Badge */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-heading font-extrabold uppercase tracking-wider bg-[#7B1131] text-white shadow-xs">
                      {bundle.tag}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-5.5 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2">
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#C8A45D] block">
                      {bundle.categoryKicker}
                    </span>

                    <h3 className="font-heading text-lg sm:text-[19px] font-extrabold text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug min-h-[48px] flex items-center">
                      {bundle.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-[#6E5652] leading-relaxed line-clamp-3 min-h-[54px]">
                      {bundle.description}
                    </p>

                    {/* What's Included Box */}
                    <div className="bg-[#FAF6EE] p-3.5 rounded-2xl border border-[#EAE1D5]/70 space-y-2 mt-2">
                      <strong className="text-[10px] font-bold uppercase tracking-wider text-[#7B1131] block">
                        WHAT&apos;S INCLUDED
                      </strong>

                      <div className="space-y-1.5 text-xs text-[#3A1D1D]">
                        {bundle.resources.slice(0, 3).map((item) => (
                          <div key={item} className="flex items-start space-x-1.5">
                            <span className="text-[#7B1131] font-bold text-xs mt-0.5">✓</span>
                            <span className="leading-snug text-[#4A2626] line-clamp-1">{item}</span>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedBundle(bundle)}
                        className="text-[11px] font-bold text-[#7B1131] hover:text-[#5A0C24] hover:underline flex items-center gap-1 pt-1 cursor-pointer transition-colors"
                      >
                        <span>View all {bundle.resources.length} resources</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Price & Action Button */}
                  <div className="pt-3 border-t border-[#EAE1D5]/80 flex items-center justify-between gap-2">
                    <div className="flex items-baseline gap-1.5">
                      <strong className="font-heading text-lg sm:text-xl font-extrabold text-[#7B1131]">
                        {bundle.price}
                      </strong>
                      <del className="text-xs text-[#8C7672]">
                        {bundle.oldPrice}
                      </del>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePurchase(bundle)}
                      className={`px-4 py-2.5 rounded-xl font-heading font-bold text-xs tracking-wider transition-all duration-200 flex items-center gap-1.5 shadow-xs cursor-pointer hover:scale-[1.02] ${
                        isAdded
                          ? 'bg-emerald-700 text-white'
                          : 'bg-[#7B1131] hover:bg-[#5A0C24] text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-white" />
                          <span>Added ✓</span>
                        </>
                      ) : (
                        <>
                          <span>Get Bundle</span>
                          <ArrowRight className="w-3 h-3" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* Bundle Details Modal */}
      {selectedBundle && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setSelectedBundle(null)}
        >
          <div
            className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE1D5] shadow-2xl text-[#3A1D1D]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedBundle(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#FAF6EE] text-[#8C7672] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C8A45D]">
                  {selectedBundle.categoryKicker}
                </span>
                <h3 className="font-heading text-2xl font-extrabold text-[#3A1D1D]">
                  {selectedBundle.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#6E5652] leading-relaxed">
                  {selectedBundle.description}
                </p>
              </div>

              <div className="bg-[#FAF6EE] p-4 rounded-2xl border border-[#EAE1D5] space-y-2.5">
                <strong className="text-xs font-bold uppercase tracking-wider text-[#7B1131] block">
                  All Resources Included:
                </strong>
                <ul className="space-y-2 text-xs text-[#3A1D1D]">
                  {selectedBundle.resources.map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-[#7B1131] font-bold mt-0.5">✓</span>
                      <span className="leading-snug text-[#4A2626]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-2xl font-extrabold text-[#7B1131]">
                    {selectedBundle.price}
                  </span>
                  <del className="text-sm text-[#8C7672]">
                    {selectedBundle.oldPrice}
                  </del>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    handlePurchase(selectedBundle);
                    setSelectedBundle(null);
                  }}
                  className="px-6 py-3 rounded-xl bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs tracking-wider transition-all flex items-center gap-2 shadow-xs cursor-pointer hover:scale-[1.02]"
                >
                  <ShoppingBag className="w-4 h-4 text-[#C8A45D]" />
                  <span>Get Bundle Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
