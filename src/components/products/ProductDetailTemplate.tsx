'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Play,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { ProductMediaSlide, ProductsFaqItem } from '../../context/CmsDynamicContext';

export interface ProductAccordionItemConfig {
  id: string;
  title: string;
  bullets: string[];
}

export interface ProductRecommendedCardConfig {
  id: string;
  slug: string;
  title: string;
  description: string;
  volume?: string;
  price: number;
  displayPrice: string;
  rating: number;
  reviewCount: number;
  image: string;
}

export interface ProductDetailTemplateConfig {
  productId: string;
  title: string;
  rating: number;
  reviewCount: number;
  description: string;
  priceDisplay: string;
  numericPrice: number;
  volume?: string;
  defaultImage: string;
  slides: ProductMediaSlide[];
  accordionItems: ProductAccordionItemConfig[];
  faqTitle: string;
  faqs: ProductsFaqItem[];
  recommendedProducts: ProductRecommendedCardConfig[];
}

function extractYouTubeId(url: string): string | null {
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/,
  );
  return match ? match[1] : null;
}

export default function ProductDetailTemplate({
  config,
}: {
  config: ProductDetailTemplateConfig;
}) {
  const { addToCart, openCart } = useCart();

  const slides =
    config.slides && config.slides.length > 0
      ? config.slides
      : [
          {
            id: `${config.productId}-default-slide`,
            type: 'image' as const,
            src: config.defaultImage,
            caption: config.title,
          },
        ];

  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [openAccordionIds, setOpenAccordionIds] = useState<string[]>(
    config.accordionItems.length > 0 ? [config.accordionItems[0].id] : [],
  );
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([]);
  const [addedRecId, setAddedRecId] = useState<string | null>(null);

  const safeSlideIdx = activeSlideIndex < slides.length ? activeSlideIndex : 0;
  const activeSlide = slides[safeSlideIdx];

  const handlePrevSlide = () => {
    setActiveSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setActiveSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const toggleAccordion = (id: string) => {
    setOpenAccordionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleAddToCart = () => {
    addToCart(
      {
        id: config.productId,
        title: config.title,
        price: config.numericPrice,
        currency: 'SGD',
        volumeOrType: config.volume || '',
        image: config.defaultImage,
      },
      quantity,
    );
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      openCart();
    }, 500);
  };

  const handleAddRecommendedToCart = (item: ProductRecommendedCardConfig) => {
    addToCart(
      {
        id: item.id,
        title: item.title,
        price: item.price,
        currency: 'SGD',
        volumeOrType: item.volume || '',
        image: item.image,
      },
      1,
    );
    setAddedRecId(item.id);
    setTimeout(() => setAddedRecId(null), 1600);
  };

  const faqTitle = config.faqTitle || 'Quick Answers Before You Buy';
  const activeYtId =
    activeSlide?.type === 'video' ? extractYouTubeId(activeSlide.src || '') : null;

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown">
      {/* Breadcrumbs → Leads directly to Shop SEY by SEYOL */}
      <div className="bg-cream-dark/30 pt-20 sm:pt-24 pb-3 px-4 sm:px-6 lg:px-8 border-b border-cream-border text-xs text-brown-muted">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <Link
            href="/products#products-catalog"
            className="hover:text-maroon flex items-center space-x-1 font-medium"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>All Products</span>
          </Link>
          <span>/</span>
          <span className="text-maroon font-bold truncate">{config.title}</span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 1 – PRODUCT DETAILS                                               */}
      {/* ========================================================================= */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Interactive Photo / Video Slideshow */}
          <div className="lg:col-span-5 space-y-3">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-warm-lg border border-cream-border relative bg-cream-light group">
              {activeSlide?.type === 'video' ? (
                activeYtId ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${activeYtId}`}
                    title={activeSlide.caption || 'Product video'}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : activeSlide.src ? (
                  <video
                    src={activeSlide.src}
                    controls
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-brown-muted p-6 text-center">
                    Add a video URL or upload a file in Admin CMS to display here.
                  </div>
                )
              ) : (
                <img
                  src={activeSlide?.src || config.defaultImage}
                  alt={activeSlide?.caption || config.title}
                  className="w-full h-full object-cover"
                />
              )}

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous media"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-maroon shadow-md flex items-center justify-center transition-all cursor-pointer opacity-90 hover:scale-105"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next media"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-maroon shadow-md flex items-center justify-center transition-all cursor-pointer opacity-90 hover:scale-105"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {slides.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {slides.map((slide, idx) => {
                  const isActive = idx === safeSlideIdx;
                  const thumbYtId =
                    slide.type === 'video' ? extractYouTubeId(slide.src || '') : null;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      aria-label={`View slide ${idx + 1}`}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-cream-light cursor-pointer ${
                        isActive
                          ? 'border-[#7B1131] shadow-sm scale-105'
                          : 'border-cream-border opacity-75 hover:opacity-100'
                      }`}
                    >
                      {slide.type === 'video' ? (
                        thumbYtId ? (
                          <div className="relative w-full h-full">
                            <img
                              src={`https://img.youtube.com/vi/${thumbYtId}/mqdefault.jpg`}
                              alt={slide.caption || `Video ${idx + 1}`}
                              className="w-full h-full object-cover"
                            />
                            <span className="absolute inset-0 bg-black/35 flex items-center justify-center">
                              <Play className="w-4 h-4 text-white fill-white" />
                            </span>
                          </div>
                        ) : (
                          <div className="w-full h-full bg-[#3A1D1D] flex items-center justify-center text-white">
                            <Play className="w-4 h-4 fill-white" />
                          </div>
                        )
                      ) : (
                        <img
                          src={slide.src || config.defaultImage}
                          alt={slide.caption || `Slide ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Product Buy Box & Expandable Accordion */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <div className="flex items-center text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold" />
                  ))}
                </div>
                <span className="text-xs font-bold text-brown">{config.rating}</span>
                <span className="text-xs text-brown-muted">
                  ({config.reviewCount} verified parent reviews)
                </span>
              </div>

              <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold text-brown tracking-tight leading-[1.12]">
                {config.title}
              </h1>

              <p className="text-sm sm:text-base text-brown/90 leading-relaxed font-sans">
                {config.description}
              </p>
            </div>

            {/* Price & Volume */}
            <div className="flex items-baseline space-x-3 pb-4 border-b border-cream-border">
              <span className="font-heading font-bold text-3xl text-maroon">
                {config.priceDisplay}
              </span>
              {config.volume && (
                <span className="text-xs text-brown-muted font-medium">
                  (Net Volume: {config.volume})
                </span>
              )}
            </div>

            {/* Quantity Selector & Add to Cart Button */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center justify-between border border-cream-border rounded-2xl bg-cream-light px-4 py-2.5 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="text-brown hover:text-maroon p-1 cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-bold text-sm text-brown">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="text-brown hover:text-maroon p-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 px-6 rounded-2xl font-bold text-xs sm:text-sm tracking-wide shadow-warm-md flex items-center justify-center space-x-2 transition-all duration-200 cursor-pointer ${
                  added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-maroon hover:bg-maroon-dark text-cream-light hover:scale-[1.01]'
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-gold-light" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </div>

            {/* Product Information Expandable Accordion */}
            <div className="pt-4 space-y-2.5">
              {config.accordionItems.map((item) => {
                const isOpen = openAccordionIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE0D0] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-[#7B1131]/30 transition-all duration-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer group"
                    >
                      <span className="font-heading font-bold text-sm sm:text-base text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors">
                        {item.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 sm:w-5 sm:h-5 text-[#6E5652] group-hover:text-[#7B1131] transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180 text-[#7B1131]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 pt-0 text-xs sm:text-sm text-[#4A2E33] leading-relaxed font-sans">
                        <ul className="space-y-1.5 pl-4 list-disc marker:text-[#7B1131]">
                          {item.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2 – FREQUENTLY ASKED QUESTIONS (#EEDDE2 BG)                       */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EEDDE2] border-y border-[#E2CCD3]">
        <div className="max-w-4xl mx-auto space-y-10">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[42px] font-extrabold text-[#3A1D1D] tracking-tight text-center leading-tight">
            {faqTitle.includes('Before You Buy') ? (
              <>
                {faqTitle.replace('Before You Buy', '')}
                <span
                  className="italic font-serif font-bold text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Before You Buy
                </span>
              </>
            ) : (
              faqTitle
            )}
          </h2>

          <div className="space-y-3">
            {config.faqs.map((faq) => {
              const isOpen = openFaqIds.includes(faq.id);
              return (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl sm:rounded-2xl border border-[#EAE0D0] shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-[#7B1131]/30 transition-all duration-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="font-heading font-semibold text-sm sm:text-base text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-[#6E5652] group-hover:text-[#7B1131] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#7B1131]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 pt-0 text-xs sm:text-sm text-[#55403D] leading-relaxed font-sans">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3 – RECOMMENDED FOR YOU (3 PRODUCT CARDS)                         */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto">
          <header className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#3A1D1D] leading-[1.15] tracking-tight">
              Recommended for{' '}
              <span
                className="italic font-serif font-bold text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                You
              </span>
            </h2>
            <p className="text-[#5C3F44] text-sm sm:text-base leading-relaxed">
              Complement your care routine with more from the SEY collection.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 max-w-6xl mx-auto items-stretch">
            {config.recommendedProducts.map((item) => {
              const isAdded = addedRecId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-3xl border border-[#EADBCC]/90 overflow-hidden shadow-warm-sm hover:shadow-warm-xl hover:border-[#7B1131]/30 transition-all duration-500 flex flex-col group h-full font-sans relative border-t-4 hover:border-t-[#7B1131] hover:-translate-y-1.5"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative block overflow-hidden h-52 sm:h-56 w-full bg-[#FAF7F2] shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    <div className="absolute bottom-3 left-3.5 z-10 flex items-center space-x-1.5 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-[#3a1d1d] shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-gold text-gold" />
                      <span>{item.rating}</span>
                      <span className="text-[10px] text-neutral-500 font-normal">
                        ({item.reviewCount})
                      </span>
                    </div>
                  </Link>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <Link
                        href={`/products/${item.slug}`}
                        className="block group-hover:text-[#7B1131] transition-colors"
                      >
                        <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3a1d1d] leading-snug">
                          {item.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                      <div>
                        {item.volume && (
                          <div className="text-[11px] text-neutral-500 font-semibold">
                            {item.volume}
                          </div>
                        )}
                        <div className="font-heading font-extrabold text-xl sm:text-2xl text-[#7B1131] leading-tight">
                          {item.displayPrice}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddRecommendedToCart(item)}
                        className={`px-4 sm:px-5 py-2.5 rounded-full font-bold text-xs flex items-center space-x-1.5 transition-all duration-300 shadow-sm cursor-pointer active:scale-95 ${
                          isAdded
                            ? 'bg-emerald-600 text-white shadow-emerald-200'
                            : 'bg-[#7B1131] hover:bg-[#5e0c24] text-white hover:shadow-warm-md'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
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
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
