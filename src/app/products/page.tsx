'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ShoppingBag, 
  ShieldCheck, 
  Star, 
  Check,
  CheckCircle2, 
  ArrowRight,
  Gift,
  Leaf,
  Flower2,
  ChevronRight,

  Truck,
  Award,
  Heart,
  Droplet
} from 'lucide-react';
import { productsData as fallbackProducts, bundlesData } from '../../data/products';
import { ProductCard } from '../../components/shared/ProductCard';
import { ProductRecommendationQuiz } from '../../components/interactive/ProductRecommendationQuiz';
import { SeyolProductTrust } from '../../components/interactive/SeyolProductTrust';
import { ShopByRoutine } from '../../components/interactive/ShopByRoutine';
import { FindProductsForYourStage } from '../../components/interactive/FindProductsForYourStage';
import { ShareSeyolPartnerSection } from '../../components/products/ShareSeyolPartnerSection';
import { ProductQuestionsFAQ } from '../../components/products/ProductQuestionsFAQ';
import { FirstSeyolResource } from '../../components/products/FirstSeyolResource';
import { AccordionFAQ } from '../../components/shared/AccordionFAQ';
import { useCart } from '../../context/CartContext';
import { useAdminData } from '../../context/AdminDataContext';
import { useCmsContent } from '../../context/CmsDynamicContext';
import { JourneyStage } from '../../types';

export default function ProductsPage() {
  const { products: adminProducts, isHydrated } = useAdminData();
  const products = isHydrated ? adminProducts : (adminProducts && adminProducts.length > 0 ? adminProducts : fallbackProducts);

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { addToCart, openCart } = useCart();
  const [addedFavId, setAddedFavId] = useState<string | null>(null);

  const { productsCatalogData, productsFavouritesData } = useCmsContent();

  const favouriteProducts = [
    {
      id: 'product-soothing-baby-oil',
      title: 'Soothing Baby Massage Oil',
      badge: 'BESTSELLER',
      volume: '200 ml',
      price: 680,
      displayPrice: '₹680',
      rating: 4.9,
      reviewCount: 342,
      shortBenefit: '100% edible-grade sweet almond & virgin coconut oil that nourishes the skin barrier and promotes deeper sleep.',
      image: '/images/soothing-baby-massage-oil.png',
      link: '/products/soothing-baby-massage-oil',
    },
    {
      id: 'product-tummy-roll-on',
      title: 'Tummy Comfort Roll-On',
      badge: 'HERO PRODUCT',
      volume: '40 ml',
      price: 390,
      displayPrice: '₹390',
      rating: 4.8,
      reviewCount: 289,
      shortBenefit: 'Instant on-the-go relief from infant colic, trapped gas, and tummy tightness infused with pure Hing & Ajwain.',
      image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=800',
      link: '/products/colic-relief-tummy-roll-on',
    },
    {
      id: 'product-restorative-oil',
      title: 'Restorative Mother Massage Oil',
      badge: 'HERO PRODUCT',
      volume: '300 ml',
      price: 890,
      displayPrice: '₹890',
      rating: 4.8,
      reviewCount: 318,
      shortBenefit: 'Fortified sesame oil with 28 classical Ayurvedic herbs for sacred maternal abhyanga and relieving nursing aches.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
      link: '/products/restorative-mother-postpartum-massage-oil',
    },
    {
      id: 'product-bath-sachet',
      title: 'Rejuvenating Herbal Bath Sachet',
      badge: 'NEW LAUNCH',
      volume: 'Pack of 10',
      price: 650,
      displayPrice: '₹650',
      rating: 4.7,
      reviewCount: 183,
      shortBenefit: 'Authentic Vethu Kuli steeping sachets with Nirgundi & Tamarind leaves to soothe perineal soreness and fatigue.',
      image: 'https://images.unsplash.com/photo-1512290900672-1f5be1c6e1dc?auto=format&fit=crop&q=80&w=800',
      link: '/products/warming-mother-herbal-bath-sachet-vethu-kuli',
    },
  ];

  const handleAddToCartFav = (product: any) => {
    const numericPrice =
      typeof product.price === 'number' && !Number.isNaN(product.price)
        ? product.price
        : Number(String(product.displayPrice || product.price || '').replace(/[^\d.]/g, '')) || 0;

    addToCart(
      {
        id: product.id,
        title: product.title || product.name || 'SEYOL Product',
        price: numericPrice,
        volumeOrType: product.volume || product.volumeOrType || '',
        image: product.image || '/images/soothing-baby-massage-oil.png',
      },
      1
    );
    setAddedFavId(product.id);
    setTimeout(() => setAddedFavId(null), 1800);
  };


  // Category navigation pills (Vilvah style)
  const categoryPills = [
    { id: 'all', label: 'All Products' },
    { id: 'baby-massage', label: 'Baby Massage Oils' },
    { id: 'bath-wellness', label: 'Bath Powders' },
    { id: 'digestive-relief', label: 'Colic Roll-Ons' },
    { id: 'mother-postpartum', label: 'Mother Postpartum Oils' },
    { id: 'bundles', label: 'Curated Combos' },
  ];

  const filteredProducts = products.filter((p) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'baby-massage') return p.category === 'baby-massage';
    if (selectedCategory === 'bath-wellness') return p.category === 'bath-wellness';
    if (selectedCategory === 'digestive-relief') return p.category === 'digestive-relief';
    if (selectedCategory === 'mother-postpartum') return p.category === 'mother-postpartum';
    return true;
  });

  return (
    <div className="flex flex-col w-full font-sans bg-white text-[#3a1d1d]">
      
      {/* ========================================================================= */}
      {/* 1. HERO BANNER (NO SLIDESHOW)                                            */}
      {/* ========================================================================= */}
      <section className="px-2 sm:px-4 lg:px-6 pt-20 sm:pt-24 lg:pt-26 pb-4 sm:pb-6 max-w-[98%] 2xl:max-w-[1780px] mx-auto w-full">
        <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] bg-[#FAF6EE] text-[#3a1d1d] flex flex-col justify-center p-6 sm:p-12 lg:p-16 shadow-warm-lg border border-[#EAE1D5]">
          {/* Background image with continuous seamless blend */}
          <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
            <img
              src={productsCatalogData?.heroImage || "/images/products-hero-banner.png"}
              alt={productsCatalogData?.heroTitle || "Traditional Care Essentials for Everyday Routines"}
              className="w-full h-full object-cover object-[center_right] sm:object-right"
            />
            {/* Seamless gradient overlay from left to right */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6EE] via-[#FAF6EE]/92 md:via-[#FAF6EE]/75 to-transparent" />
          </div>

          {/* Left Text Content */}
          <div className="relative z-10 max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6 text-left">
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold leading-[1.14] tracking-tight text-[#3A1D1D]">
              {productsCatalogData?.heroTitle ? (
                productsCatalogData.heroTitle.includes('Everyday Routines') ? (
                  <>
                    {productsCatalogData.heroTitle.replace('Everyday Routines', '')}
                    <span
                      className="italic font-serif text-[#7B1131]"
                      style={{ fontFamily: "'Times New Roman', Times, serif" }}
                    >
                      Everyday Routines
                    </span>
                  </>
                ) : (
                  productsCatalogData.heroTitle
                )
              ) : (
                <>
                  Traditional Care Essentials for{' '}
                  <span
                    className="italic font-serif text-[#7B1131]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    Everyday Routines
                  </span>
                </>
              )}
            </h1>

            <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-lg">
              {productsCatalogData?.heroSubtitle || "A considered collection of mother and baby care products created for everyday routines, from massage and bathing to tummy comfort, postpartum care and traditional home practices"}
            </p>

            {/* CTA Buttons: Shop Our Products | Build Your Routine */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#products-catalog"
                className="px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>{productsCatalogData?.primaryCtaText || "Shop Our Products"}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </a>
              <a
                href="#build-your-routine"
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-white text-[#7B1131] border border-[#EAE1D5] hover:border-[#7B1131]/40 font-heading font-bold text-xs sm:text-sm tracking-wide shadow-2xs hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>{productsCatalogData?.secondaryCtaText || "Build Your Routine"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      

      {/* ========================================================================= */}
      {/* 4. PRODUCTS CATALOGUE GRID                                                */}
      {/* ========================================================================= */}
      <section id="products-catalog" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-[98%] 2xl:max-w-[1780px] mx-auto w-full scroll-mt-20">
        <div className="space-y-8">
          
          {/* Header Row */}
          <div className="text-center max-w-2xl mx-auto space-y-1 pb-4 border-b border-neutral-200">
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold text-[#3a1d1d] leading-[1.18]">
              {selectedCategory === 'all' ? (productsCatalogData?.catalogTitle || 'Shop SEY by SEYOL') : categoryPills.find(c => c.id === selectedCategory)?.label}
            </h2>
          </div>

          {/* Product Cards Grid (4 Columns for standard compact card width) */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 px-6 bg-[#FAF6EE] rounded-2xl border border-[#EAE1D5] text-sm text-[#5C504D]">
              No products currently listed in this section.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* ========================================================================= */}
      {/* SHOP BY ROUTINE                                                           */}
      {/* ========================================================================= */}
      <ShopByRoutine />

      {/* ========================================================================= */}
      {/* SEYOL FAVOURITES (HERO PRODUCTS & BESTSELLERS)                            */}
      {/* ========================================================================= */}
      <section id="seyol-favourites" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-[#EAE1D5] scroll-mt-20">
        <div className="max-w-[1360px] mx-auto space-y-12 sm:space-y-16">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
              {productsFavouritesData?.sectionTitle ? (
                productsFavouritesData.sectionTitle.includes('Favourites') ? (
                  <>
                    {productsFavouritesData.sectionTitle.replace('Favourites', '')}
                    <span
                      className="italic font-serif text-[#7B1131]"
                      style={{ fontFamily: "'Times New Roman', Times, serif" }}
                    >
                      Favourites
                    </span>
                  </>
                ) : (
                  productsFavouritesData.sectionTitle
                )
              ) : (
                <>
                  SEYOL{' '}
                  <span
                    className="italic font-serif text-[#7B1131]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    Favourites
                  </span>
                </>
              )}
            </h2>
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
              {productsFavouritesData?.sectionSubtitle || "Product cards featuring bestsellers, new launches or hero products."}
            </p>
          </div>

          {/* Bigger Cards Grid (Homepage Format) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 lg:gap-8 items-stretch">
            {((productsFavouritesData?.products && productsFavouritesData.products.length > 0)
              ? productsFavouritesData.products
              : favouriteProducts).map((product: any) => (
              <div
                key={product.id}
                className="bg-white rounded-3xl border border-[#EADBCC]/90 overflow-hidden shadow-warm-sm hover:shadow-warm-xl hover:border-[#7B1131]/30 transition-all duration-500 flex flex-col justify-between group h-full font-sans relative border-t-4 hover:border-t-[#7B1131] hover:-translate-y-2"
              >
                {/* Product Image Container (Taller & Bigger for featured heroes) */}
                <Link 
                  href={product.link}
                  className="relative block overflow-hidden h-60 sm:h-64 lg:h-72 w-full bg-[#FAF7F2] shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full bg-[#7B1131] text-white text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider shadow-sm">
                      {product.badge}
                    </span>
                    <span className="bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold text-[#3A1D1D] shadow-xs border border-white/80">
                      {product.volume}
                    </span>
                  </div>

                  {/* Rating Floating Badge */}
                  <div className="absolute bottom-3 left-3.5 z-10 flex items-center space-x-1.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-[#3A1D1D] shadow-sm">
                    <Star className="w-3.5 h-3.5 fill-[#F5A623] text-[#F5A623]" />
                    <span>{product.rating}</span>
                    <span className="text-[10px] text-neutral-500 font-normal">({product.reviewCount})</span>
                  </div>
                </Link>

                {/* Content Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <Link href={product.link} className="block group-hover:text-[#7B1131] transition-colors">
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D] leading-snug line-clamp-1">
                        {product.title}
                      </h3>
                    </Link>

                    {/* Short Benefit */}
                    <p className="text-xs sm:text-[13px] text-neutral-600 line-clamp-3 leading-relaxed font-normal">
                      {product.shortBenefit}
                    </p>
                  </div>

                  {/* Price & Action Button (Homepage Format) */}
                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                    <div>
                      <span className="text-base sm:text-lg font-bold text-[#3A1D1D]">{product.displayPrice}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCartFav(product)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center space-x-1.5 shadow-xs cursor-pointer ${
                        addedFavId === product.id
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#7B1131] hover:bg-[#5A0C24] text-white hover:scale-105 active:scale-95'
                      }`}
                    >
                      {addedFavId === product.id ? (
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
      </section>

      {/* ========================================================================= */}
      {/* 4B. FIND PRODUCTS FOR YOUR STAGE                                          */}
      {/* ========================================================================= */}
      <FindProductsForYourStage onSelectCategory={setSelectedCategory} />

      

      {/* ========================================================================= */}
      {/* 6. INTERACTIVE BUNDLE BUILDER                                             */}
      {/* ========================================================================= */}
      <section id="build-your-routine" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-y border-[#EAE1D5] scroll-mt-20">
        <ProductRecommendationQuiz />
      </section>

      {/* ========================================================================= */}
      {/* SEYOL PRODUCT TRUST (What Goes Into SEY, Created from Practice, Loved by Families) */}
      {/* ========================================================================= */}
      <SeyolProductTrust />

      {/* ========================================================================= */}
      {/* 6B. GROW WITH US: SHARE SEY BY SEYOL                                      */}
      {/* ========================================================================= */}
      <ShareSeyolPartnerSection />

      {/* ========================================================================= */}
      {/* 7. PRODUCT QUESTIONS BEFORE YOU BUY (FAQ)                                  */}
      {/* ========================================================================= */}
      <ProductQuestionsFAQ />

      {/* ========================================================================= */}
      {/* 8. A GIFT FOR YOUR JOURNEY: YOUR FIRST SEYOL RESOURCE                       */}
      {/* ========================================================================= */}
      <FirstSeyolResource />

    </div>
  );
}
