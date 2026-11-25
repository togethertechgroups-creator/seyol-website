'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  ShoppingBag, 
  CheckCircle2, 
  Check, 
  Search, 
  X,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useCmsContent } from '../../context/CmsDynamicContext';

export interface DigitalResourceCard {
  id: string;
  title: string;
  category: string;
  whoItIsFor: string;
  image: string;
  price: number;
  priceFormatted: string;
  originalPrice?: string;
  isFree?: boolean;
  items: string[];
}

const DIGITAL_RESOURCES: DigitalResourceCard[] = [
  // 1. Free New Parent Starter Pack
  {
    id: 'res-free-starter-pack',
    title: 'Free New Parent Starter Pack',
    category: 'Newborn & Confinement',
    whoItIsFor: 'Expecting parents in the final trimester or first 40 days seeking essential checklists and daily routines to stay organised.',
    image: '/images/newborn-checklist.jpg',
    price: 0,
    priceFormatted: 'FREE',
    originalPrice: '₹499',
    isFree: true,
    items: [
      'Hospital Bag Checklist',
      'Newborn Feeding & Sleep Log',
      'Bath Time Essentials Checklist',
      'Confinement Meal Planner Template',
      'Baby Cry & Soothing Quick Chart',
    ],
  },
  // 2. Newborn Care Starter Bundle
  {
    id: 'res-newborn-care-starter',
    title: 'Newborn Care Starter Bundle',
    category: 'Newborn Care',
    whoItIsFor: 'First-time parents, grandparents and helpers preparing for day-to-day infant handling, umbilical hygiene, swaddling and peaceful sleep.',
    image: '/images/newborn-bundle.jpg',
    price: 399,
    priceFormatted: '₹399',
    originalPrice: '₹999',
    items: [
      'Newborn Care Guide: The First 30 Days',
      'Diaper Changing & Umbilical Cord Care Guide',
      'Safe Swaddling Step-by-Step Sheet',
      'Baby Cry & Soothing Techniques Chart',
      'Newborn Feeding & Sleep Log',
    ],
  },
  // 3. Baby Massage & Bath Bundle
  {
    id: 'res-baby-massage-bath',
    title: 'Baby Massage & Bath Bundle',
    category: 'Baby Massage',
    whoItIsFor: 'Parents wishing to learn traditional Indian baby massage (Thokkanam), herbal oil selection, and safe seated warm bath techniques.',
    image: '/images/baby-massage-bundle.jpg',
    price: 399,
    priceFormatted: '₹399',
    originalPrice: '₹999',
    items: [
      'Traditional Indian Baby Massage Step-by-Step Guide',
      'Daily Baby Massage Routine Chart',
      'Baby Massage Oils: What’s Safe for Baby Guide',
      'Safe Baby Bathing Step-by-Step Guide',
      'Water Temperature & Bath Safety Quick Reference',
      'Bath Time Essentials Checklist',
    ],
  },
  // 4. Breastfeeding & Bottle Feeding Bundle
  {
    id: 'res-breastfeeding-feeding',
    title: 'Breastfeeding & Bottle Feeding Bundle',
    category: 'Feeding Support',
    whoItIsFor: 'Nursing and bottle-feeding mothers wanting painless deep latch techniques, milk storage rules, pumping tips, and troubleshooting.',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=800',
    price: 399,
    priceFormatted: '₹399',
    originalPrice: '₹999',
    items: [
      'Latching Techniques Illustrated Guide',
      'Breastfeeding Positions Poster',
      'Bottle Feeding & Sterilisation Checklist',
      'Pumping & Milk Storage Guide',
      'Breastfeeding Troubleshooting Guide',
    ],
  },
  // 5. Birth Preparation Toolkit
  {
    id: 'res-birth-preparation',
    title: 'Birth Preparation Toolkit',
    category: 'Birth Preparation',
    whoItIsFor: 'Expectant parents in the 2nd and 3rd trimesters preparing for active labour, partner comfort measures, and birth preferences.',
    image: '/images/pregnancy-bundle.jpg',
    price: 449,
    priceFormatted: '₹449',
    originalPrice: '₹1,199',
    items: [
      'Hospital Bag Checklist',
      'Birth Plan Template',
      'Stages of Labour Explained Guide',
      'Birthing Positions Illustrated Sheet',
      'Partner’s Guide to Labour Support',
      'Acupressure Points for Labour Comfort Chart',
    ],
  },
  // 6. Pregnancy Comfort & Movement Bundle
  {
    id: 'res-pregnancy-comfort-movement',
    title: 'Pregnancy Comfort & Movement Bundle',
    category: 'Pregnancy Wellness',
    whoItIsFor: 'Pregnant mothers seeking relief from back or pelvic aches, trimester-safe exercises, relaxation breathing, and birth ball mobility.',
    image: 'https://images.unsplash.com/photo-1537655780520-1e392ead81f2?auto=format&fit=crop&q=80&w=800',
    price: 449,
    priceFormatted: '₹449',
    originalPrice: '₹1,199',
    items: [
      'Prenatal Massage Safety Guide',
      'Partner Massage Techniques for Pregnancy Discomfort',
      'Pressure Points to Avoid During Pregnancy Chart',
      'Pregnancy-Safe Exercise Guide by Trimester',
      'Breathing & Relaxation Techniques for Birth',
      'Birth Ball Exercises Guide',
      'Pelvic Floor Exercise Routine',
    ],
  },
  // 7. Postpartum Recovery & Confinement Bundle
  {
    id: 'res-postpartum-confinement',
    title: 'Postpartum Recovery & Confinement Bundle',
    category: 'Postpartum Care',
    whoItIsFor: 'New mothers planning their 40-day postpartum healing journey, traditional confinement recipes, pelvic wraps, and maternal rest.',
    image: '/images/preparing-postpartum.jpg',
    price: 499,
    priceFormatted: '₹499',
    originalPrice: '₹1,299',
    items: [
      'Postpartum Recovery Timeline',
      'Benefits of Postpartum Massage e-Booklet',
      'Self-Massage Techniques for Back, Neck & Shoulders',
      'Abdominal Binding Guide',
      'Confinement Meal Planner',
      'Traditional Confinement Recipes e-Book',
      'Foods to Eat & Avoid During Confinement Chart',
      'Nutrition Guide for Breastfeeding Mothers',
    ],
  },
  // 8. SEYOL Complete Master Digital Library
  {
    id: 'res-complete-library',
    title: 'SEYOL Complete Master Digital Library',
    category: 'Complete Digital Vault',
    whoItIsFor: 'Parents wanting all 42 digital guides, recipe books, routine wall charts, and templates in one complete, lifetime-access bundle.',
    image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&q=80&w=800',
    price: 1299,
    priceFormatted: '₹1,299',
    originalPrice: '₹5,694',
    items: [
      'All 42 specialist guides across Pregnancy, Birth, Postpartum & Newborn Care',
      '50 Traditional South Indian Confinement Recipes Cookery e-Book',
      'Printable PDF checklists & fillable planning worksheets',
      'Lifetime updates & unlimited multi-device access',
    ],
  },
];

const CATEGORIES = [
  'All Resources',
  'Pregnancy Wellness',
  'Birth Preparation',
  'Newborn Care',
  'Baby Massage',
  'Feeding Support',
  'Postpartum Care',
  'Complete Digital Vault',
];

export default function ShopSEYOLResources() {
  const { addToCart, openCart } = useCart();
  const { resourcesDigitalData } = useCmsContent();
  const title = resourcesDigitalData?.sectionTitle || 'Shop SEYOL Digital Resources';
  const subtitle = resourcesDigitalData?.sectionSubtitle || 'Practical guides, printable checklists and comprehensive learning toolkits created to support every stage of your pregnancy and parenting journey.';
  const resourceList = (resourcesDigitalData?.resources && resourcesDigitalData.resources.length > 0)
    ? resourcesDigitalData.resources
    : DIGITAL_RESOURCES;

  const [activeCategory, setActiveCategory] = useState('All Resources');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const filteredResources = resourceList.filter((res) => {
    const matchesCategory =
      activeCategory === 'All Resources' || res.category === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.whoItIsFor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.items.some((item) => item.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      title: item.title,
      price: item.price,
      volumeOrType: 'Digital Guide / PDF Bundle',
      image: item.image,
      isDigital: true,
    });

    setAddedIds((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [item.id]: false }));
    }, 2200);

    openCart();
  };

  return (
    <section 
      id="shop-digital-resources"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5]"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {title.includes('Digital Resources') ? (
              <>
                {title.replace('Digital Resources', '')}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Digital Resources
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

        {/* Toolbar: Search + Category Filters */}
        <div className="space-y-4 max-w-4xl mx-auto">
          {/* Search bar */}
          <div className="relative w-full max-w-md mx-auto">
            <Search className="w-4 h-4 text-[#8C7672] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides, checklists or topics..."
              className="w-full pl-10 pr-9 py-2.5 rounded-full text-xs sm:text-sm border border-[#E0D4C7] focus:outline-none focus:border-[#7B1131] bg-white text-[#3A1D1D] placeholder:text-[#8C7672]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7672] hover:text-[#3A1D1D]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#7B1131] text-white shadow-xs'
                      : 'bg-white text-[#5C4541] hover:text-[#7B1131] border border-[#E0D4C7] hover:border-[#7B1131]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {filteredResources.map((item) => {
            const isAdded = !!addedIds[item.id];

            return (
              <article
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#EAE1D5] hover:border-[#7B1131]/40 shadow-[0_4px_24px_rgba(58,29,29,0.05)] hover:shadow-[0_16px_36px_rgba(123,17,49,0.12)] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                {/* Card Image */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#FAF6EE]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />

                  {/* Category Pill */}
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span className="inline-block px-3 py-1 rounded-full text-[10px] font-heading font-extrabold tracking-wider bg-[#7B1131] text-white shadow-xs">
                      {item.category}
                    </span>
                  </div>

                  {/* Price Tag on Image */}
                  <div className="absolute top-3.5 right-3.5 z-10">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-heading font-extrabold bg-white/95 text-[#7B1131] shadow-xs backdrop-blur-xs">
                      {item.priceFormatted}
                      {item.originalPrice && !item.isFree && (
                        <span className="ml-1 text-[10px] text-[#8C7672] line-through font-normal">
                          {item.originalPrice}
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                  <div className="space-y-3.5">
                    {/* Title */}
                    <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                      {item.title}
                    </h3>

                    {/* Who it is for */}
                    <div className="bg-[#FAF6EE] p-3 rounded-xl border border-[#EAE1D5]/70 text-xs">
                      <span className="font-bold text-[#7B1131] block uppercase tracking-wider text-[10px] mb-1">
                        Who it is for:
                      </span>
                      <p className="text-[#5C4541] leading-relaxed">
                        {item.whoItIsFor}
                      </p>
                    </div>

                    {/* What is included */}
                    <div className="space-y-1.5 pt-1">
                      <span className="font-bold text-[#7B1131] block uppercase tracking-wider text-[10px]">
                        What is included ({item.items.length} guides):
                      </span>
                      <ul className="space-y-1.5 text-xs text-[#3A1D1D]">
                        {item.items.map((guide, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A45D] shrink-0 mt-0.5" />
                            <span className="leading-snug text-[#4A2626]">{guide}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Price & Add to Cart button */}
                  <div className="pt-4 border-t border-[#EAE1D5]/80 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="self-start sm:self-center">
                      <span className="text-[10px] text-[#8C7672] uppercase font-bold tracking-wider block">
                        Price
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-heading text-xl font-extrabold text-[#7B1131]">
                          {item.priceFormatted}
                        </span>
                        {item.originalPrice && (
                          <span className="text-xs text-[#8C7672] line-through font-normal">
                            {item.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(item)}
                      className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-heading font-bold text-xs tracking-wider transition-all duration-200 flex items-center justify-center gap-2 shadow-xs cursor-pointer hover:scale-[1.02] ${
                        isAdded
                          ? 'bg-emerald-700 text-white'
                          : 'bg-[#7B1131] hover:bg-[#5A0C24] text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 text-white" />
                          <span>Added to Cart ✓</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-[#C8A45D]" />
                          <span>Add to Cart</span>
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
    </section>
  );
}
