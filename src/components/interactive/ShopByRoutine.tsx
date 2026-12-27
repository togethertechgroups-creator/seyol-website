'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Star, ShoppingBag, Check, ArrowRight, Baby, Heart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCmsContent } from '../../context/CmsDynamicContext';

interface RoutineProduct {
  id: string;
  name: string;
  shortBenefit: string;
  keyBenefit: string;
  categoryTag: string;
  price: string;
  numericPrice: number;
  volume: string;
  image: string;
  link: string;
  rating: number;
  reviewCount: number;
}

interface RoutineCategory {
  id: 'baby-care' | 'mother-recovery';
  title: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  products: RoutineProduct[];
}

const ROUTINE_CATEGORIES: RoutineCategory[] = [
  // =========================================================================
  // 1. BABY'S CARE ROUTINE (6 PRODUCTS)
  // =========================================================================
  {
    id: 'baby-care',
    title: 'Baby’s Care Routine',
    badge: 'NEWBORN & INFANT CARE',
    icon: Baby,
    description:
      'Gentle everyday rituals designed for your baby’s delicate skin, safe bath-time comfort, and peaceful sleep.',
    products: [
      {
        id: 'product-soothing-baby-oil',
        name: 'Soothing Baby Massage Oil',
        shortBenefit: 'Coconut oil-based massage oil for everyday skin moisturisation and softness.',
        keyBenefit: '100% Edible-Grade Botanicals',
        categoryTag: 'Baby Massage',
        price: 'S$21.00',
        numericPrice: 21,
        volume: '200 ml',
        image: '/images/soothing-baby-massage-oil.png',
        link: '/products/soothing-baby-massage-oil',
        rating: 4.9,
        reviewCount: 342,
      },
      {
        id: 'product-nourishing-baby-oil',
        name: 'Nourishing Baby Massage Oil',
        shortBenefit: 'Rich almond oil-based massage oil for skin nourishment and moisturisation.',
        keyBenefit: 'Supports Muscle & Bone Tone',
        categoryTag: 'Strengthening Massage',
        price: 'S$41.00',
        numericPrice: 41,
        volume: '200 ml',
        image: '/images/product-massage.jpg',
        link: '/products/nourishing-baby-massage-oil-traditional-herbal',
        rating: 4.8,
        reviewCount: 215,
      },
      {
        id: 'product-bath-powder',
        name: 'Gentle Baby Bath Powder',
        shortBenefit: 'Plant-based baby bath powder for everyday skin cleansing and freshness.',
        keyBenefit: 'Soap-Free Nalangu Maavu',
        categoryTag: 'Daily Bathing',
        price: 'S$17.00',
        numericPrice: 17,
        volume: '250g',
        image: '/images/product-bath.jpg',
        link: '/products/gentle-baby-bath-powder-nalangu-maavu',
        rating: 4.9,
        reviewCount: 198,
      },
      {
        id: 'traditional-sambirani-set',
        name: 'Traditional Sambirani Care Set',
        shortBenefit: 'Complete Sambirani set for aromatic treatment and relaxation.',
        keyBenefit: 'Prevents Post-Bath Chills',
        categoryTag: 'Bath Drying Ritual',
        price: 'S$45.00',
        numericPrice: 45,
        volume: '',
        image: '/images/routine-bedtime.jpg',
        link: '/products/traditional-sambirani-care-set',
        rating: 4.7,
        reviewCount: 146,
      },
      {
        id: 'product-tummy-roll-on',
        name: 'Tummy Comfort Roll-On',
        shortBenefit: 'Coconut oil-based herbal roll-on for tummy comfort and colic relief.',
        keyBenefit: 'Fast Colic & Gas Relief',
        categoryTag: 'Digestive Comfort',
        price: 'S$18.00',
        numericPrice: 18,
        volume: '20 ml',
        image: '/images/product-bedtime.jpg',
        link: '/products/colic-relief-tummy-roll-on',
        rating: 4.8,
        reviewCount: 289,
      },
      {
        id: 'ayurvedic-baby-kajal',
        name: 'Ayurvedic Baby Kajal',
        shortBenefit: 'Castor oil and almond-based kajal for evil eye protection.',
        keyBenefit: '100% Herbal & Lead-Free',
        categoryTag: 'Traditional Eye Care',
        price: 'S$18.00',
        numericPrice: 18,
        volume: '8g',
        image: '/images/product-baby-care.jpg',
        link: '/products/ayurvedic-baby-kajal',
        rating: 4.9,
        reviewCount: 172,
      },
    ],
  },

  // =========================================================================
  // 2. MOTHER'S POSTPARTUM RECOVERY (3 PRODUCTS)
  // =========================================================================
  {
    id: 'mother-recovery',
    title: 'Mother’s Postpartum Recovery',
    badge: 'SACRED 40-DAY CONFINEMENT',
    icon: Heart,
    description:
      'Time-honoured South Indian herbal therapies formulated to restore physical strength, relieve muscular aches, and nourish new mothers.',
    products: [
      {
        id: 'traditional-prasava-legiyam',
        name: 'Traditional Prasava Legiyam',
        shortBenefit: 'Herbal paste for improved digestive comfort and maternal well-being.',
        keyBenefit: 'Digestive Comfort & Well-Being',
        categoryTag: 'Postpartum Nutrition',
        price: 'S$45.00',
        numericPrice: 45,
        volume: '250g',
        image: '/images/sey-ingredients.jpg',
        link: '/products/traditional-prasava-legiyam',
        rating: 4.9,
        reviewCount: 265,
      },
      {
        id: 'product-bath-sachet',
        name: 'Rejuvenating Herbal Bath Sachet',
        shortBenefit: 'Herbal and floral blend for refreshing baths and postpartum rejuvenation.',
        keyBenefit: 'Soothes Perineal Soreness',
        categoryTag: 'Herbal Sitz Bath',
        price: 'S$45.00',
        numericPrice: 45,
        volume: '15 sachets',
        image: '/images/routine-bath.jpg',
        link: '/products/warming-mother-herbal-bath-sachet-vethu-kuli',
        rating: 4.7,
        reviewCount: 183,
      },
      {
        id: 'product-restorative-oil',
        name: 'Restorative Mother Massage Oil',
        shortBenefit: 'Coconut and almond oil blend for skin nourishment and massage relaxation.',
        keyBenefit: 'Skin Nourishment & Relaxation',
        categoryTag: 'Maternal Abhyanga',
        price: 'S$41.00',
        numericPrice: 41,
        volume: '200 ml',
        image: '/images/product-mom.jpg',
        link: '/products/restorative-mother-postpartum-massage-oil',
        rating: 4.8,
        reviewCount: 318,
      },
    ],
  },
];

export function ShopByRoutine() {
  const { shopByRoutineData } = useCmsContent();
  const categories = shopByRoutineData?.categories && shopByRoutineData.categories.length > 0 
    ? shopByRoutineData.categories 
    : ROUTINE_CATEGORIES;

  const [activeTab, setActiveTab] = useState<string>('baby-care');
  const [addedId, setAddedId] = useState<string | null>(null);
  const { addToCart } = useCart();

  const currentCategory =
    categories.find((cat) => cat.id === activeTab) || categories[0] || ROUTINE_CATEGORIES[0];

  const handleAddToCart = (product: RoutineProduct) => {
    const parsedPrice =
      Number(product.numericPrice) ||
      Number(String(product.price || '').replace(/[^\d.]/g, '')) ||
      0;

    addToCart({
      id: product.id,
      title: product.name || (product as any).title || 'SEYOL Product',
      price: parsedPrice,
      currency: 'SGD',
      volumeOrType: product.volume || (product as any).volumeOrType || '',
      image: product.image || '/images/soothing-baby-massage-oil.png',
    });
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId(null);
    }, 1800);
  };

  const sectionTitle = shopByRoutineData?.sectionTitle || 'Shop by Routine';
  const sectionSubtitle = shopByRoutineData?.sectionSubtitle || 'Build your care routine with products selected for everyday baby care and postpartum support.';

  return (
    <section id="shop-by-routine" className="w-full bg-[#FAF6EE] text-[#3A1D1D] py-16 sm:py-20 lg:py-24 border-y border-[#EAE1D5] font-heading relative overflow-hidden scroll-mt-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <header className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {sectionTitle.includes('Routine') ? (
              <>
                {sectionTitle.replace('Routine', '')}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Routine
                </span>
              </>
            ) : (
              sectionTitle
            )}
          </h2>
          <p className="font-sans text-sm sm:text-base md:text-lg text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
            {sectionSubtitle}
          </p>
        </header>

        {/* 2-Way Routine Category Switcher */}
        <div className="flex items-center justify-center">
          <div 
            role="tablist"
            aria-label="Routine Categories"
            className="inline-flex p-1.5 sm:p-2 bg-[#F0EBE1] rounded-2xl sm:rounded-full border border-[#E0D6C8] shadow-warm-xs gap-1.5 sm:gap-2 max-w-full overflow-x-auto scrollbar-none"
          >
            {categories.map((category) => {
              const isActive = activeTab === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(category.id)}
                  className={`flex-shrink-0 px-6 sm:px-8 py-3 rounded-xl sm:rounded-full text-xs sm:text-sm font-heading font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer focus:outline-none ${
                    isActive
                      ? 'bg-[#7B1131] text-white shadow-warm-md scale-[1.01]'
                      : 'text-[#3A1D1D] hover:text-[#7B1131] hover:bg-white/70'
                  }`}
                >
                  <span>{category.title}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-sans font-semibold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#EAE1D5] text-[#6E5652]'
                  }`}>
                    {category.products.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Routine Panel */}
        <div 
          key={currentCategory.id}
          role="tabpanel"
          className="space-y-8 animate-fadeIn"
        >
          {/* Product Cards Grid (Matching Homepage ProductCard format) */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${
            currentCategory.products.length === 3 
              ? 'lg:grid-cols-3 max-w-5xl mx-auto' 
              : 'lg:grid-cols-3'
          } gap-6 sm:gap-7 items-stretch`}>
            {currentCategory.products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-[#EADBCC]/90 overflow-hidden shadow-warm-sm hover:shadow-warm-xl hover:border-[#7B1131]/30 transition-all duration-500 flex flex-col group h-full font-sans relative border-t-4 hover:border-t-[#7B1131] hover:-translate-y-1.5"
              >
                {/* Product Image Container */}
                <Link 
                  href={product.link}
                  className="relative block overflow-hidden h-52 sm:h-56 w-full bg-[#FAF7F2] shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Rating Floating Badge on Image */}
                  <div className="absolute bottom-3 left-3.5 z-10 flex items-center space-x-1.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-[#3a1d1d] shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-[#F5A623] text-[#F5A623]" />
                    <span>{product.rating}</span>
                    <span className="text-[10px] text-neutral-500 font-normal">({product.reviewCount})</span>
                  </div>
                </Link>

                {/* Content Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <Link href={product.link} className="block group-hover:text-[#7B1131] transition-colors">
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3a1d1d] leading-snug line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>

                    {/* Short Benefit Text */}
                    <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed font-normal">
                      {product.shortBenefit}
                    </p>
                  </div>

                  {/* Price & Add to Cart Button (Homepage ProductCard Format) */}
                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                    <div>
                      {product.volume && (
                        <span className="block text-[11px] text-neutral-500 font-semibold">{product.volume}</span>
                      )}
                      <span className="text-base sm:text-lg font-bold text-[#3a1d1d]">
                        {String(product.price || '').replace(/₹/g, 'S$')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center space-x-1.5 shadow-xs cursor-pointer ${
                        addedId === product.id
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#7B1131] hover:bg-[#5A0C24] text-white hover:scale-105 active:scale-95'
                      }`}
                    >
                      {addedId === product.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
