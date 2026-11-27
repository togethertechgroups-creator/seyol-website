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
  // 1. BABY CARE ROUTINE (6 PRODUCTS)
  // =========================================================================
  {
    id: 'baby-care',
    title: 'Baby Care Routine',
    badge: 'NEWBORN & INFANT CARE',
    icon: Baby,
    description:
      'Gentle everyday rituals designed for your baby’s delicate skin, safe bath-time comfort, and peaceful sleep.',
    products: [
      {
        id: 'product-soothing-baby-oil',
        name: 'Soothing Baby Massage Oil',
        shortBenefit: 'Nourishes delicate newborn skin barrier and promotes longer, deeper sleep cycles.',
        keyBenefit: '100% Edible-Grade Botanicals',
        categoryTag: 'Baby Massage',
        price: '₹680',
        numericPrice: 680,
        volume: '200 ml',
        image: '/images/soothing-baby-massage-oil.png',
        link: '/products/soothing-baby-massage-oil',
        rating: 4.9,
        reviewCount: 342,
      },
      {
        id: 'product-nourishing-baby-oil',
        name: 'Nourishing Baby Massage Oil',
        shortBenefit: 'Fortified herbal sesame base with Ashwagandha & Bala to support muscle tone & growth.',
        keyBenefit: 'Supports Muscle & Bone Tone',
        categoryTag: 'Strengthening Massage',
        price: '₹740',
        numericPrice: 740,
        volume: '200 ml',
        image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
        link: '/products/nourishing-baby-massage-oil-traditional-herbal',
        rating: 4.8,
        reviewCount: 215,
      },
      {
        id: 'product-bath-powder',
        name: 'Gentle Baby Bath Powder',
        shortBenefit: 'Traditional soap-free Nalangu Maavu with green gram & turmeric; prevents rashes.',
        keyBenefit: 'Soap-Free Nalangu Maavu',
        categoryTag: 'Daily Bathing',
        price: '₹520',
        numericPrice: 520,
        volume: '250 g',
        image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800',
        link: '/products/gentle-baby-bath-powder-nalangu-maavu',
        rating: 4.9,
        reviewCount: 198,
      },
      {
        id: 'traditional-sambirani-set',
        name: 'Traditional Sambirani Care Set',
        shortBenefit: 'Pure benzoin dhoop fumer safely dries baby hair after bath and prevents chills.',
        keyBenefit: 'Prevents Post-Bath Chills',
        categoryTag: 'Bath Drying Ritual',
        price: '₹580',
        numericPrice: 580,
        volume: 'Complete Kit',
        image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=800',
        link: '/products',
        rating: 4.7,
        reviewCount: 146,
      },
      {
        id: 'product-tummy-roll-on',
        name: 'Tummy Comfort Roll-On',
        shortBenefit: 'Rapid relief from trapped infant colic, gas & indigestion with Hing & Ajwain.',
        keyBenefit: 'Fast Colic & Gas Relief',
        categoryTag: 'Digestive Comfort',
        price: '₹390',
        numericPrice: 390,
        volume: '40 ml',
        image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=800',
        link: '/products/colic-relief-tummy-roll-on',
        rating: 4.8,
        reviewCount: 289,
      },
      {
        id: 'ayurvedic-baby-kajal',
        name: 'Ayurvedic Baby Kajal',
        shortBenefit: 'Cooling castor oil, cow ghee & almond soot for 100% lead-free eye cleansing.',
        keyBenefit: '100% Herbal & Lead-Free',
        categoryTag: 'Traditional Eye Care',
        price: '₹350',
        numericPrice: 350,
        volume: '5 g',
        image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
        link: '/products',
        rating: 4.9,
        reviewCount: 172,
      },
    ],
  },

  // =========================================================================
  // 2. MOTHER'S POSTPARTUM RECOVERY ROUTINE (3 PRODUCTS)
  // =========================================================================
  {
    id: 'mother-recovery',
    title: "Mother’s Postpartum Recovery Routine",
    badge: 'SACRED 40-DAY CONFINEMENT',
    icon: Heart,
    description:
      'Time-honoured South Indian herbal therapies formulated to restore physical strength, relieve muscular aches, and nourish new mothers.',
    products: [
      {
        id: 'traditional-prasava-legiyam',
        name: 'Traditional Prasava Legiyam',
        shortBenefit: 'Ancient postpartum medicinal jam formulated to aid digestion & stimulate lactation.',
        keyBenefit: 'Aids Digestion & Lactation',
        categoryTag: 'Postpartum Nutrition',
        price: '₹750',
        numericPrice: 750,
        volume: '400 g',
        image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=800',
        link: '/products',
        rating: 4.9,
        reviewCount: 265,
      },
      {
        id: 'product-restorative-oil',
        name: 'Restorative Mother Massage Oil',
        shortBenefit: 'Fortified herbal sesame oil with 28 classical herbs for maternal abhyanga & uterine toning.',
        keyBenefit: '28 Classical Healing Herbs',
        categoryTag: 'Maternal Abhyanga',
        price: '₹890',
        numericPrice: 890,
        volume: '300 ml',
        image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
        link: '/products/restorative-mother-postpartum-massage-oil',
        rating: 4.8,
        reviewCount: 318,
      },
      {
        id: 'product-bath-sachet',
        name: 'Rejuvenating Herbal Bath Sachet',
        shortBenefit: 'Mess-free Vethu Kuli steeping sachets with Nirgundi & Neem to soothe perineal soreness.',
        keyBenefit: 'Soothes Perineal Soreness',
        categoryTag: 'Herbal Sitz Bath',
        price: '₹650',
        numericPrice: 650,
        volume: 'Pack of 10',
        image: 'https://images.unsplash.com/photo-1512290900672-1f5be1c6e1dc?auto=format&fit=crop&q=80&w=800',
        link: '/products/warming-mother-herbal-bath-sachet-vethu-kuli',
        rating: 4.7,
        reviewCount: 183,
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
      volumeOrType: product.volume || (product as any).volumeOrType || '',
      image: product.image || '/images/soothing-baby-massage-oil.png',
    });
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId(null);
    }, 1800);
  };

  const sectionTitle = shopByRoutineData?.sectionTitle || 'Shop by Routine';
  const sectionSubtitle = shopByRoutineData?.sectionSubtitle || 'Simple, time-tested products created for everyday moments of care.';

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
            {ROUTINE_CATEGORIES.map((category) => {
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

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full bg-[#7B1131] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                      {product.categoryTag}
                    </span>
                    <span className="bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-[#3a1d1d] shadow-xs border border-white/80">
                      {product.volume}
                    </span>
                  </div>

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
                      <span className="text-base sm:text-lg font-bold text-[#3a1d1d]">{product.price}</span>
                      <span className="text-[11px] text-neutral-400 block -mt-0.5">incl. taxes</span>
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

        {/* Section Footer: Solid Maroon CTA Button */}
        <div className="pt-4 sm:pt-6 flex flex-col items-center justify-center gap-3 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-[#7B1131] hover:bg-[#5A0C24] text-white px-8 sm:px-10 py-4 rounded-full text-xs sm:text-sm font-heading font-bold tracking-wide transition-all duration-200 shadow-warm-md hover:shadow-warm-lg hover:scale-[1.02] border-none cursor-pointer"
          >
            <span>Explore All Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
