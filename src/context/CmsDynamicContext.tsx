'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// =============================================================================
// STORAGE KEYS
// =============================================================================
const CMS_KEYS = {
  SHOP_BY_ROUTINE: 'seyol_cms_shop_by_routine_v3',
  SERVICES_CHOOSE_STAGE: 'seyol_cms_services_choose_stage_v3',
  SERVICES_EXPLORE: 'seyol_cms_services_explore_v3',
  SERVICES_POPULAR_WAYS: 'seyol_cms_services_popular_ways_v5',
  CLASSES_EXPLORE: 'seyol_cms_classes_explore_v2',
  CLASSES_POPULAR: 'seyol_cms_classes_popular_v2',
  PRODUCTS_CATALOG: 'seyol_cms_products_catalog_v2',
  PRODUCTS_FAVOURITES: 'seyol_cms_products_favourites_v2',
  CAREERS_LEARN_GROW: 'seyol_cms_careers_learn_grow_v2',
  RESOURCES_CHOOSE_STAGE: 'seyol_cms_resources_choose_stage_v2',
  RESOURCES_MOST_POPULAR: 'seyol_cms_resources_most_popular_v2',
  RESOURCES_DIGITAL: 'seyol_cms_resources_digital_v2',
  RESOURCES_BUNDLES: 'seyol_cms_resources_bundles_v2',
  RESOURCES_VIDEO_LIBRARY: 'seyol_cms_resources_video_library_v2',
  RESOURCES_FREE_LEARNING: 'seyol_cms_resources_free_learning_v2',
  HER_STORY_FOUNDER: 'seyol_cms_her_story_founder_v2',
  HER_STORY_FAMILIES: 'seyol_cms_her_story_families_v2',
  PRENATAL_FAQ: 'seyol_cms_prenatal_faq_v1',
  DOULA_FAQ: 'seyol_cms_doula_faq_v1',
  INFANT_FAQ: 'seyol_cms_infant_faq_v1',
  COMBO_PACKAGES: 'seyol_cms_combo_packages_v2',
  COMBO_FAQ: 'seyol_cms_combo_faq_v1',
};

// =============================================================================
// DATA TYPES
// =============================================================================

// 1. Home / Products: Shop by Routine
export interface RoutineProductItem {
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

export interface RoutineCategoryItem {
  id: 'baby-care' | 'mother-recovery' | string;
  title: string;
  badge: string;
  description: string;
  products: RoutineProductItem[];
}

export interface CmsShopByRoutineData {
  sectionTitle: string;
  sectionSubtitle: string;
  categories: RoutineCategoryItem[];
}

// 2. Services: Choose by Stage
export interface StageCardItem {
  id: string;
  title: string;
  services: string;
  imgSrc: string;
  imgAlt: string;
  href: string;
  objectPosition?: string;
}

export interface CmsServicesChooseStageData {
  sectionTitle: string;
  sectionSubtitle: string;
  cards: StageCardItem[];
}

// 2. Services: Explore Our Services
export interface ExploreServiceItem {
  id: string;
  title: string;
  description: string;
  bestFor: string;
  link: string;
  imgSrc: string;
}

export interface CmsServicesExploreData {
  sectionTitle: string;
  sectionSubtitle: string;
  services: ExploreServiceItem[];
}

// 2. Services: Popular Ways Families Begin
export interface PopularWayItem {
  id: string;
  slug: string;
  title: string;
  badge: string;
  summary: string;
  benefit: string;
  price: number;
  priceDisplay: string;
  priceNote: string;
  image: string;
  link: string;
}

export interface CmsServicesPopularWaysData {
  sectionBadge: string;
  sectionTitle: string;
  sectionSubtitle: string;
  searchPlaceholder: string;
  services: PopularWayItem[];
}

// 3. Classes: Explore Our Classes
export interface ExploreClassItem {
  id: string;
  slug: string;
  title: string;
  type: 'class' | 'package';
  badge: string;
  whoItIsFor: string;
  duration: string;
  mode: string;
  modeShort: string;
  highlights: string[];
  image: string;
  pricing: number;
  currency: string;
  priceNote: string;
  stages: string[];
}

export interface CmsClassesExploreData {
  sectionTitle: string;
  sectionSubtitle: string;
  classes: ExploreClassItem[];
}

// 3. Classes: Popular Classes Parents Start With
export interface PopularClassItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  whoItIsFor: string;
  image: string;
  duration: string;
  mode: string;
  modeShort: string;
  pricing: number;
  priceNote: string;
  rating: string;
  graduatesCount: string;
  highlights: string[];
}

export interface CmsClassesPopularData {
  sectionTitle: string;
  sectionSubtitle: string;
  classes: PopularClassItem[];
}

// 4. Products: Shop SEY by SEYOL (Catalog & Hero)
export interface CmsProductsCatalogData {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  catalogTitle: string;
}

// 4. Products: SEYOL Favourites
export interface FavouriteProductItem {
  id: string;
  title: string;
  badge: string;
  volume: string;
  price: number;
  displayPrice: string;
  rating: number;
  reviewCount: number;
  shortBenefit: string;
  image: string;
  link: string;
}

export interface CmsProductsFavouritesData {
  sectionTitle: string;
  sectionSubtitle: string;
  products: FavouriteProductItem[];
}

// 5. Careers: Learn with SEYOL, Grow with SEYOL
export interface CareerPillarItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

export interface CareerGrowthStageItem {
  number: string;
  title: string;
  description: string;
  icon: string;
}

export interface CmsCareersLearnGrowData {
  heroTitle: string;
  heroSubtitle: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  pillars: CareerPillarItem[];
  growthTitle: string;
  growthSubtitle: string;
  bannerTitle: string;
  bannerSubtitle: string;
  stages: CareerGrowthStageItem[];
}

// 6. Resources: Choose by Stage
export interface ResourceStageItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  resources: {
    title: string;
    type: 'Guide' | 'Checklist' | 'Template' | 'Sheet' | 'Chart' | 'e-Booklet' | 'Log' | 'Planner' | 'Poster' | string;
  }[];
}

export interface CmsResourcesChooseStageData {
  sectionTitle: string;
  sectionSubtitle: string;
  stages: ResourceStageItem[];
}

// 6. Resources: Most Popular Resources
export interface PopularResourceItem {
  id: string;
  title: string;
  badge?: string;
  badgeType: 'maroon' | 'gold' | 'dark' | 'outline';
  category: string;
  description: string;
  price: string;
  originalPrice?: string;
  image: string;
  actionText: string;
  link: string;
  inclusions: string[];
  filterCategory: 'all' | 'most-downloaded' | 'parent-favourite' | 'bundles' | 'free';
}

export interface CmsResourcesMostPopularData {
  sectionTitle: string;
  sectionSubtitle: string;
  resources: PopularResourceItem[];
}

// 6. Resources: SEYOL Digital Resources
export interface DigitalResourceCardItem {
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

export interface CmsResourcesDigitalData {
  sectionTitle: string;
  sectionSubtitle: string;
  resources: DigitalResourceCardItem[];
}

// 6. Resources: Resource Bundles
export interface ResourceBundleItem {
  id: number;
  category: string;
  categoryKicker: string;
  title: string;
  description: string;
  price: string;
  numericPrice: number;
  oldPrice: string;
  image: string;
  tag: string;
  resources: string[];
}

export interface CmsResourcesBundlesData {
  sectionTitle: string;
  sectionSubtitle: string;
  bundles: ResourceBundleItem[];
}

// 6. Resources: Video Library
export interface GatedVideoItem {
  id: string;
  title: string;
  duration: string;
  category: string;
  instructor: string;
  thumbnail: string;
  youtubeIdOrUrl: string;
  description: string;
  keyTakeaways: string[];
}

export interface CmsResourcesVideoLibraryData {
  sectionBadge: string;
  sectionTitle: string;
  sectionSubtitle: string;
  videos: GatedVideoItem[];
}

// 6. Resources: Free by SEYOL (Bite-Sized Learning)
export interface SocialLearningVideoItem {
  id: number;
  platform: 'Instagram' | 'TikTok' | 'YouTube Shorts' | 'Facebook' | string;
  platformTag: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  url: string;
}

export interface CmsResourcesFreeLearningData {
  sectionTitle: string;
  sectionSubtitle: string;
  videos: SocialLearningVideoItem[];
}

export interface HerStoryFounderItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  quote?: string;
  author?: string;
  media: string;
  mediaClassName?: string;
}

export interface CmsHerStoryFounderData {
  items: HerStoryFounderItem[];
}

export interface FamilyStoryItem {
  id: string;
  tag: string;
  quote: string;
  author?: string;
  rating?: number;
  image: string;
}

export interface CmsHerStoryFamiliesData {
  sectionTitle: string;
  sectionSubtitle: string;
  sectionDescription: string;
  stories: FamilyStoryItem[];
}

export interface PrenatalFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsPrenatalFaqData {
  sectionTitle: string;
  faqs: PrenatalFaqItem[];
}

export interface DoulaFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsDoulaFaqData {
  sectionTitle: string;
  faqs: DoulaFaqItem[];
}

export interface InfantFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsInfantFaqData {
  sectionTitle: string;
  faqs: InfantFaqItem[];
}

export interface ComboPackageItem {
  id: string;
  name: string;
  tier: 'standard' | 'premium';
  included: string[];
  description?: string;
  postpartumDetails?: string[];
  priceDisplay?: string;
  isPopular?: boolean;
}

export interface CmsComboPackagesData {
  sectionTitle: string;
  sectionSubtitle: string;
  packages: ComboPackageItem[];
}

export interface ComboFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsComboFaqData {
  sectionTitle: string;
  faqs: ComboFaqItem[];
}

// =============================================================================
// DEFAULT DATA CONSTANTS
// =============================================================================

export const defaultShopByRoutineData: CmsShopByRoutineData = {
  sectionTitle: 'Shop by Routine',
  sectionSubtitle: 'Build your care routine with products selected for everyday baby care and postpartum support.',
  categories: [
    {
      id: 'baby-care',
      title: 'Baby Care Routine',
      badge: 'NEWBORN & INFANT CARE',
      description: 'Gentle everyday rituals designed for your baby’s delicate skin, safe bath-time comfort, and peaceful sleep.',
      products: [
        {
          id: 'product-soothing-baby-oil',
          name: 'Soothing Baby Massage Oil',
          shortBenefit: 'A gentle coconut-based massage oil for everyday baby massage and skin nourishment.',
          keyBenefit: '100% Edible-Grade Botanicals',
          categoryTag: 'Baby Massage',
          price: '$680',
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
          shortBenefit: 'An almond-based massage oil for a richer everyday baby massage routine.',
          keyBenefit: 'Supports Muscle & Bone Tone',
          categoryTag: 'Strengthening Massage',
          price: '$740',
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
          shortBenefit: 'A traditional herbal bath powder for gentle cleansing.',
          keyBenefit: 'Soap-Free Nalangu Maavu',
          categoryTag: 'Daily Bathing',
          price: '$520',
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
          shortBenefit: 'A traditional after-bath care set with charcoal, a sambrani holder and Paal Sambrani powder.',
          keyBenefit: 'Prevents Post-Bath Chills',
          categoryTag: 'Bath Drying Ritual',
          price: '$580',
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
          shortBenefit: 'An easy-to-use tummy roll-on to support colic relief and digestion.',
          keyBenefit: 'Fast Colic & Gas Relief',
          categoryTag: 'Digestive Comfort',
          price: '$390',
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
          shortBenefit: 'Natural kajal used by families as part of cultural practices for evil eye protection.',
          keyBenefit: '100% Herbal & Lead-Free',
          categoryTag: 'Traditional Eye Care',
          price: '$350',
          numericPrice: 350,
          volume: '5 g',
          image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
          link: '/products',
          rating: 4.9,
          reviewCount: 172,
        },
      ],
    },
    {
      id: 'mother-recovery',
      title: "Mother’s Postpartum Recovery Routine",
      badge: 'SACRED 40-DAY CONFINEMENT',
      description: 'Time-honoured South Indian herbal therapies formulated to restore physical strength, relieve muscular aches, and nourish new mothers.',
      products: [
        {
          id: 'traditional-prasava-legiyam',
          name: 'Traditional Prasava Legiyam',
          shortBenefit: 'Ancient postpartum medicinal jam formulated to aid digestion & stimulate lactation.',
          keyBenefit: 'Aids Digestion & Lactation',
          categoryTag: 'Postpartum Nutrition',
          price: '$750',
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
          categoryTag: 'Mother Bodywork',
          price: '$890',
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
          shortBenefit: 'Traditional Vethu Kuli steeping herbs (Nirgundi, Tamarind leaves) to soothe soreness & fatigue.',
          keyBenefit: 'Authentic Vethu Kuli Fomentation',
          categoryTag: 'Postnatal Bath',
          price: '$650',
          numericPrice: 650,
          volume: 'Pack of 10 Sachets',
          image: 'https://images.unsplash.com/photo-1512290900672-1f5be1c6e1dc?auto=format&fit=crop&q=80&w=800',
          link: '/products/warming-mother-herbal-bath-sachet-vethu-kuli',
          rating: 4.7,
          reviewCount: 183,
        },
      ],
    },
  ],
};

export const defaultServicesChooseStageData: CmsServicesChooseStageData = {
  sectionTitle: 'Choose by Stage',
  sectionSubtitle: 'Explore our personalised care services, from preparing for pregnancy to caring for your newborn.',
  cards: [
    {
      id: 'planning',
      title: 'Planning for Pregnancy',
      services: 'Preconception support, wellness & personalised guidance',
      imgSrc: '/assets4/guid-servicepg.jpg',
      imgAlt: 'Planning for Pregnancy Care',
      href: '/services/preconception-support',
      objectPosition: 'center 20%',
    },
    {
      id: 'pregnancy',
      title: 'Pregnancy',
      services: 'Prenatal massage, maternal wellness & pregnancy support',
      imgSrc: '/assets4/pregnancy-servicepg.jpg',
      imgAlt: 'Pregnancy Care & Prenatal Massage',
      href: '/services/prenatal-massage-therapy',
      objectPosition: 'center 50%',
    },
    {
      id: 'birth',
      title: 'Preparing for Birth',
      services: 'Labour preparation, birth guidance & doula support',
      imgSrc: '/assets4/birth-doula-support.jpg',
      imgAlt: 'Preparing for Birth Doula Support',
      href: '/services/birth-doula-support',
      objectPosition: 'center 30%',
    },
    {
      id: 'postpartum',
      title: 'Postpartum Recovery',
      services: 'Postpartum massage, confinement care & recovery',
      imgSrc: '/assets4/postpartum-servicepg.jpg',
      imgAlt: 'Postpartum Recovery & Confinement Care',
      href: '/services/postpartum-massage-and-wrap',
      objectPosition: 'center 15%',
    },
    {
      id: 'newborn',
      title: 'Newborn & Baby Care',
      services: 'Infant massage & bath, feeding & newborn care support',
      imgSrc: '/assets4/newborn-servicepg.jpg',
      imgAlt: 'Newborn and Infant Care & Massage',
      href: '/services/infant-massage-and-bath',
      objectPosition: 'center 15%',
    },
  ],
};

export const defaultServicesExploreData: CmsServicesExploreData = {
  sectionTitle: 'Explore SEYOL Services',
  sectionSubtitle: 'Discover our range of personalised care services, combining traditional Indian practices with modern knowledge to support you and your family at every stage.',
  services: [
    {
      id: 'preconception-support',
      title: 'Preconception Support',
      description: 'Personalised support to help you prepare for pregnancy through cycle awareness, lifestyle guidance and traditional women’s wellness practices.',
      bestFor: 'Individuals and couples looking to improve their overall well-being and prepare for pregnancy.',
      link: '/services/preconception-support',
      imgSrc: '/assets4/Preconception Support.jpeg',
    },
    {
      id: 'prenatal-massage',
      title: 'Prenatal Massage',
      description: 'Gentle massage for the second and third trimester to help ease pregnancy-related tension and support everyday comfort.',
      bestFor: 'Expecting mothers seeking relief from muscle tension, physical discomfort and pregnancy-related fatigue.',
      link: '/services/prenatal-massage-therapy',
      imgSrc: '/assets4/Prenatal Massage.jpg',
    },
    {
      id: 'birth-doula-support',
      title: 'Birth Doula Support',
      description: 'Personalised support before, during and after birth, including comfort measures, partner support and continuous labour presence.',
      bestFor: 'Expecting parents seeking greater confidence, comfort and continuous support throughout labour and birth.',
      link: '/services/birth-doula-support',
      imgSrc: '/assets4/Birth Doula Support.JPG',
    },
    {
      id: 'postpartum-massage-wrap',
      title: 'Postpartum Massage & Wrap',
      description: 'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
      bestFor: 'Mothers recovering from vaginal or caesarean birth during the first 40 days',
      link: '/services/postpartum-massage-and-wrap',
      imgSrc: '/assets4/Postpartum Massage & Wrap.JPG',
    },
    {
      id: 'signature-infant-massage-bath',
      title: 'Signature Infant Massage & Bath',
      description: 'Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.',
      bestFor: 'Parents looking to support better sleep, promote relaxation and establish a consistent daily routine for their newborn.',
      link: '/services/infant-massage-and-bath',
      imgSrc: '/assets4/baby bath.jpg',
    },
    {
      id: 'mother-baby-combo-packages',
      title: 'Mother & Baby Combo Packages',
      description: 'In-home postpartum massage and wrap for the mother, paired with traditional baby massage and bathing for the newborn.',
      bestFor: 'Families seeking convenient, comprehensive care that supports both postpartum recovery and newborn care.',
      link: '/services/mother-and-baby-combo-packages',
      imgSrc: '/assets4/mother and baby.jpg',
    },
    {
      id: 'stay-in-confinement-nanny',
      title: 'Stay-In Confinement Nanny Support',
      description: 'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
      bestFor: 'Families seeking daily newborn care, confinement guidance and more time for rest and recovery.',
      link: '/services/stay-in-confinement-nanny-support',
      imgSrc: '/assets4/Stay-In Confinement Nanny.JPG',
    },
    {
      id: 'hourly-newborn-support',
      title: 'Hourly Newborn Support',
      description: 'Flexible newborn care by the hour to support recovering parents.',
      bestFor: 'Parents needing additional help with newborn care, time to rest or occasional caregiving support.',
      link: '/services/hourly-newborn-support',
      imgSrc: '/assets4/hourly new born.JPG',
    },
    {
      id: 'lactation-feeding-support',
      title: 'Lactation & Feeding Support',
      description: 'Personalised breastfeeding support covering latch, feeding positions, pumping, milk storage and common feeding concerns.',
      bestFor: 'Parents seeking personalised feeding routine, better latch techniques and greater confidence in feeding their baby.',
      link: '/services/lactation-and-breastfeeding-support',
      imgSrc: '/assets4/lactation-care.jpg',
    },
    {
      id: 'general-consultation',
      title: 'General Consultation',
      description: 'Personalised guidance from preconception through pregnancy, birth, postpartum recovery, newborn care and general mother-and-baby care concerns.',
      bestFor: 'Individuals and families seeking clarity through professional guidance to make informed decisions.',
      link: '/services/holistic-care-guidance-consultation',
      imgSrc: '/assets4/care-guidance-consultation.jpg',
    },
  ],
};

export const defaultServicesPopularWaysData: CmsServicesPopularWaysData = {
  sectionBadge: 'YOUR JOURNEY, YOUR WAY',
  sectionTitle: 'Popular Ways Families Begin',
  sectionSubtitle: 'Explore the services most trusted by families for postpartum recovery, newborn care and dedicated confinement support.',
  searchPlaceholder: '',
  services: [
    {
      id: 'serv-infant-massage',
      slug: 'infant-massage-and-bath',
      title: 'Signature Infant Massage & Bath',
      badge: 'BABY CARE',
      summary: "From your baby's first bath to establishing a daily routine, let experienced hands guide you through these precious early months.",
      benefit: 'Relieves gas and colic, promotes deep sleep, and nurtures bonding through authentic touch.',
      price: 1800,
      priceDisplay: '₹1,800',
      priceNote: 'Single session • Packages available',
      image: '/assets4/baby bath.jpg',
      link: '/services/infant-massage-and-bath',
    },
    {
      id: 'serv-postpartum-wrap',
      slug: 'postpartum-massage-and-wrap',
      title: 'Postpartum Massage & Wrap',
      badge: 'MOTHER CARE',
      summary: 'While you adjust to life with your newborn, make time for your own body, comfort and recovery in your own home.',
      benefit: 'Aids uterine involution, relieves lower back tension, and provides sacred emotional holding.',
      price: 2400,
      priceDisplay: '₹2,400',
      priceNote: 'Single session • 7/14/28-day packages',
      image: '/assets4/Postpartum Massage & Wrap.JPG',
      link: '/services/postpartum-massage-and-wrap',
    },
    {
      id: 'serv-combo-packages',
      slug: 'mother-and-baby-combo-packages',
      title: 'Mother & Baby Combo Packages',
      badge: 'COMBINED CARE',
      summary: 'Why arrange sessions separately when both mother and baby can receive dedicated attention in a single coordinated visit?',
      benefit: 'Synchronised care for mother and baby in one seamless, relaxing home visit.',
      price: 3800,
      priceDisplay: '₹3,800',
      priceNote: 'Dual session • Custom package options',
      image: '/assets4/mother and baby.jpg',
      link: '/services/mother-and-baby-combo-packages',
    },
    {
      id: 'serv-confinement-nanny',
      slug: 'stay-in-confinement-nanny-support',
      title: 'Stay-In Confinement Nanny Support',
      badge: 'LIVE-IN CARE',
      summary: 'Navigate the early weeks with an experienced caregiver by your side, giving you more time to rest, recover and settle.',
      benefit: 'Round-the-clock peace of mind, expert newborn care, and traditional healing nutrition.',
      price: 45000,
      priceDisplay: 'From ₹45,000',
      priceNote: '14, 21, or 28-day stay-in placements',
      image: '/assets4/stay-in-confinement-nanny.jpg',
      link: '/services/stay-in-confinement-nanny-support',
    },
  ],
};

export const defaultClassesExploreData: CmsClassesExploreData = {
  sectionTitle: 'Explore SEYOL Classes',
  sectionSubtitle: 'Hands-on parent workshops and evidence-based courses to prepare you with confidence.',
  classes: [
    {
      id: 'class-baby-massage',
      slug: 'traditional-baby-massage-and-bath-workshop',
      title: 'Traditional Baby Massage & Bath Class',
      type: 'class',
      badge: 'Hands-On Workshop',
      whoItIsFor: 'Expectant parents in 3rd trimester and parents with newborns aged 0–6 months. Both parents are welcomed together.',
      duration: '2.5 Hours',
      mode: 'In-Person Studio (Chennai) & Live Interactive Online',
      modeShort: 'Studio & Online',
      highlights: [
        'Traditional Indian infant massage strokes & neuro-developmental bonding',
        'Specialized colic, gas, and reflux soothing routines (I Love U & bicycle strokes)',
        'Safe warm bath hold, water temperature check & herbal wash powders',
        'Hands-on practice with weighted anatomical simulation dolls',
      ],
      image: '/images/training-infant-massage.jpg',
      pricing: 1800,
      currency: 'INR',
      priceNote: 'Couple Pass',
      stages: ['newborn', 'postpartum', 'pregnancy'],
    },
    {
      id: 'class-newborn-care',
      slug: 'newborn-care-essentials-for-modern-parents',
      title: 'Newborn Care Class for New Parents',
      type: 'class',
      badge: 'Essential Masterclass',
      whoItIsFor: 'First-time and expectant parents preparing for day-to-day newborn routines, soothing, sleep, and hygiene.',
      duration: '2.0 Hours',
      mode: 'Live Interactive Online (Zoom HD)',
      modeShort: 'Live Online',
      highlights: [
        'Safe sleep guidelines, SIDS prevention & nursery temperature control',
        'Soothing 5-S methodology tailored for high-needs babies',
        'Umbilical cord hygiene, sponge bath transitions & diaper rash prevention',
        'Burping techniques, pacing feeds & reading hunger vs overtired cues',
      ],
      image: '/images/training-newborn-care.jpg',
      pricing: 1400,
      currency: 'INR',
      priceNote: 'Per Household',
      stages: ['pregnancy', 'newborn'],
    },
    {
      id: 'class-birth-prep',
      slug: 'preparing-for-birth-with-seyol',
      title: 'Birth Preparation Class for Couples',
      type: 'class',
      badge: 'Bestseller Cohort',
      whoItIsFor: 'Pregnant women in 2nd or 3rd trimester and their birth partners wanting physiological birth mechanics and labour comfort.',
      duration: '3.0 Hours',
      mode: 'In-Person Studio (Chennai) & Virtual Live Cohort',
      modeShort: 'Studio & Online',
      highlights: [
        'Physiological labour stages, hormonal cascade & optimal fetal positioning',
        'Active labour breathing techniques, vocalisation & movement positions',
        'Partner hands-on counter-pressure, hip squeezes, massage & Rebozo wrapping',
        'Hospital bag essentials, writing your birth preferences & informed decision making',
      ],
      image: '/images/training-maternity-support.jpg',
      pricing: 2200,
      currency: 'INR',
      priceNote: 'Couple Pass',
      stages: ['pregnancy'],
    },
    {
      id: 'class-postpartum-prep',
      slug: 'planning-your-postpartum-confinement-recovery',
      title: 'Postpartum Recovery & Confinement Planning',
      type: 'class',
      badge: 'Wisdom Masterclass',
      whoItIsFor: 'Pregnant couples, grandmothers, and family members preparing for the sacred fourth trimester at home.',
      duration: '2.0 Hours',
      mode: 'Live Interactive Online (Zoom HD)',
      modeShort: 'Live Online',
      highlights: [
        'Sacred 40-day postpartum principles: warmth, restorative rest & quiet sanctuary',
        'Postpartum nutrition, healing teas, digestion tonics & foods to embrace or avoid',
        'Traditional belly binding (Kattu), herbal baths (Vethu Kuli) & uterine involution',
        'Setting realistic helper boundaries, partner division of duties & maternal mental wellness',
      ],
      image: '/images/training-mother-care.jpg',
      pricing: 1400,
      currency: 'INR',
      priceNote: 'Per Household',
      stages: ['pregnancy', 'postpartum'],
    },
  ],
};

export const defaultClassesPopularData: CmsClassesPopularData = {
  sectionTitle: 'Popular Classes Parents Start With',
  sectionSubtitle: 'Our top-enrolled interactive cohorts loved by thousands of couples.',
  classes: [
    {
      id: 'birth-prep',
      slug: 'preparing-for-birth-with-seyol',
      title: 'Birth Preparation Class',
      tagline: 'Master physiological birth mechanics, active breathing techniques, and hands-on partner labour support.',
      whoItIsFor: 'Pregnant women in 2nd or 3rd trimester and their birth partners wanting physiological birth mechanics and labour comfort.',
      image: '/images/training-maternity-support.jpg',
      duration: '3.0 Hours',
      mode: 'Live Interactive Online & Studio (Chennai)',
      modeShort: 'Studio & Online',
      pricing: 2200,
      priceNote: 'Couple Pass • Partner Admitted Free',
      rating: '4.98/5 Rating',
      graduatesCount: '2,800+ Couples Graduated',
      highlights: [
        'Physiological birth mechanics, hormonal cascade & labour stages',
        'Active pain-coping: rhythmic breathing, vocal toning & movement',
        'Hands-on partner counter-pressure, hip squeezes & birth positions',
        'Hospital bag sanctuary packing, birth preferences & informed consent',
      ],
    },
    {
      id: 'newborn-care',
      slug: 'newborn-care-essentials-for-modern-parents',
      title: 'Newborn Care Class for New Parents',
      tagline: 'Step-by-step masterclass on diapering, umbilical cord care, safe sleep, calming crying, and feeding essentials.',
      whoItIsFor: 'First-time and expectant parents preparing for day-to-day infant routines, soothing, sleep, and hygiene.',
      image: '/images/training-newborn-care.jpg',
      duration: '2.0 Hours',
      mode: 'Live Interactive Online (Zoom HD)',
      modeShort: 'Live Online',
      pricing: 1400,
      priceNote: 'Per Household • Family Members Welcome',
      rating: '4.95/5 Rating',
      graduatesCount: '3,400+ Parents Graduated',
      highlights: [
        'Safe sleep setup, room temperature & nursery ergonomics',
        'Soothing 5-S methodology for fussy or high-needs infants',
        'Umbilical cord hygiene, sponge bath transitions & skin barrier care',
        'Burping techniques, paced feeding & infant hunger vs tired cues',
      ],
    },
    {
      id: 'infant-massage',
      slug: 'traditional-baby-massage-and-bath-workshop',
      title: 'Traditional Baby Massage & Bath Workshop',
      tagline: 'Hands-on masterclass in traditional Indian infant touch, soothing colic strokes, and safe warm bath techniques.',
      whoItIsFor: 'Expectant parents in 3rd trimester and parents with newborns aged 0–6 months. Both parents are welcomed together.',
      image: '/images/training-infant-massage.jpg',
      duration: '2.5 Hours',
      mode: 'In-Person Studio (Chennai) & Live Online',
      modeShort: 'Studio & Online',
      pricing: 1800,
      priceNote: 'Couple Pass • Both Parents Welcomed',
      rating: '4.99/5 Rating',
      graduatesCount: '4,100+ Parents Graduated',
      highlights: [
        'Traditional Indian infant massage strokes & neuro-developmental bonding',
        'Colic, gas, and reflux soothing routines (I Love U & bicycle holds)',
        'Safe warm bath hold, water temperature test & herbal wash powders',
        'Hands-on practice with weighted anatomical simulation dolls',
      ],
    },
  ],
};

export const defaultProductsCatalogData: CmsProductsCatalogData = {
  heroTitle: 'Traditional Care Essentials for Everyday Routines',
  heroSubtitle: 'A considered collection of mother and baby care products created for everyday routines, from massage and bathing to tummy comfort, postpartum care and traditional home practices.',
  heroImage: '/images/products-hero-banner.png',
  primaryCtaText: 'Shop Our Products',
  secondaryCtaText: 'Build Your Routine',
  catalogTitle: 'Shop SEY by SEYOL',
};

export const defaultProductsFavouritesData: CmsProductsFavouritesData = {
  sectionTitle: 'SEYOL Favourites',
  sectionSubtitle: 'Product cards featuring bestsellers, new launches or hero products.',
  products: [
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
  ],
};

export const defaultCareersLearnGrowData: CmsCareersLearnGrowData = {
  heroTitle: 'Learn with SEYOL. Grow with SEYOL.',
  heroSubtitle: 'Build your career with confinement nanny opportunities with SEYOL through practical in-house training and assessment.',
  primaryCtaText: 'Apply to SEYOL Care',
  secondaryCtaText: 'Train with SEYOL',
  pillars: [
    {
      id: 'start-care-career',
      title: 'Start Your Care Career',
      description: 'Build practical skills for real mother and baby care.',
      image: '/assets4/careers_training_hero.jpg',
      href: '#choose-path',
    },
    {
      id: 'learn-by-doing',
      title: 'Learn by Doing',
      description: 'Hands-on training, demonstrations and guided practice.',
      image: '/assets4/career_hero_section.jpg',
      href: '#training-courses',
    },
    {
      id: 'traditional-care-professional-skills',
      title: 'Traditional Care. Professional Skills.',
      description: 'Learn Indian mother and baby care in a structured training environment.',
      image: '/assets4/mother-and-baby.jpg',
      href: '#choose-path',
    },
    {
      id: 'beginner-to-provider',
      title: 'From Beginner to Care Provider',
      description: 'Different pathways based on your current experience.',
      image: '/assets4/foundation_training_hero.jpg',
      href: '#choose-path',
    },
    {
      id: 'grow-with-seyol',
      title: 'Grow with SEYOL',
      description: 'Develop your skills and progress through a structured care pathway.',
      image: '/assets4/hourly-newborn-support.jpg',
      href: '#choose-path',
    },
  ],
  growthTitle: 'From learning to professional growth',
  growthSubtitle: 'Develop the knowledge, practical skills and professional values needed for responsible caregiving.',
  bannerTitle: 'Learn with purpose. Grow with confidence.',
  bannerSubtitle: 'Your journey with SEYOL',
  stages: [
    {
      number: '01',
      title: 'Foundation Skills',
      description: 'Build essential knowledge of maternal wellbeing, newborn care and professional caregiving.',
      icon: '📘',
    },
    {
      number: '02',
      title: 'Practical Experience',
      description: 'Develop practical skills through approved training activities and supervised learning.',
      icon: '🤱',
    },
    {
      number: '03',
      title: 'Professional Development',
      description: 'Strengthen communication, safety awareness, confidence and professional responsibilities.',
      icon: '🌱',
    },
    {
      number: '04',
      title: 'Career Opportunities',
      description: 'Explore relevant caregiving opportunities based on your skills, experience and qualifications.',
      icon: '✦',
    },
  ],
};

export const defaultResourcesChooseStageData: CmsResourcesChooseStageData = {
  sectionTitle: 'Choose by Stage',
  sectionSubtitle: 'Select your stage to explore relevant guides, tools, and downloads.',
  stages: [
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
        { title: 'First 24 Hours with Baby Guide', type: 'Guide' },
        { title: 'Breastfeeding Latch Checklist', type: 'Checklist' },
        { title: 'Newborn Feeding Log Template', type: 'Template' },
        { title: 'Safe Sleeping Guidelines Sheet', type: 'Sheet' },
        { title: 'Normal Newborn Behaviour Guide', type: 'Guide' },
        { title: 'When to Call the Doctor Checklist', type: 'Checklist' },
      ],
    },
    {
      id: 'postpartum-recovery',
      title: 'Postpartum Recovery',
      subtitle: 'Uterine healing, herbal nourishment and belly binding',
      image: '/images/postpartum-healing.jpg',
      resources: [
        { title: 'Postpartum Healing Timeline Guide', type: 'Guide' },
        { title: 'Traditional Confinement Food Guide', type: 'Guide' },
        { title: 'Abdominal Binding (Kattu) Guide', type: 'Guide' },
        { title: 'Postpartum Emotional Wellness Guide', type: 'Guide' },
        { title: 'Herbal Bath Preparation Guide', type: 'Guide' },
        { title: 'Pelvic Floor Recovery Timeline', type: 'Guide' },
      ],
    },
    {
      id: 'caring-for-your-baby',
      title: 'Caring for Your Baby',
      subtitle: 'Bathing, burping, massage and calming colicky tummies',
      image: '/images/training-infant-massage.jpg',
      resources: [
        { title: 'Traditional Baby Massage Guide', type: 'Guide' },
        { title: 'Step-by-Step Baby Bath Guide', type: 'Guide' },
        { title: 'Colic & Gas Relief Routine Sheet', type: 'Sheet' },
        { title: 'Umbilical Cord Care Checklist', type: 'Checklist' },
        { title: 'Burping Techniques Illustrated', type: 'Guide' },
        { title: 'Baby Sleep Cues & Routines Guide', type: 'Guide' },
      ],
    },
  ],
};

export const defaultResourcesMostPopularData: CmsResourcesMostPopularData = {
  sectionTitle: 'Most Popular Resources',
  sectionSubtitle: 'Trusted by thousands of new and expecting parents for calm, confident parenting.',
  resources: [
    {
      id: 'free-new-parent-starter-pack',
      title: 'Free New Parent Starter Pack',
      badge: 'Most Downloaded',
      badgeType: 'maroon',
      category: 'Essential Free Toolkit',
      description: 'Essential printable checklists, logs, and meal guides to bring immediate clarity and calm to the early days with your baby.',
      price: 'FREE',
      originalPrice: '₹499',
      image: '/images/newborn-checklist.jpg',
      actionText: 'Download Free Pack',
      link: '#download-starter-pack',
      filterCategory: 'most-downloaded',
      inclusions: [
        'Hospital Bag & Ward Packing Checklist',
        'Newborn Feeding & Sleep Routine Log',
        'Bath Time Essentials Safety Checklist',
        'Confinement Meal Planner Template',
      ],
    },
    {
      id: 'newborn-care-starter-bundle',
      title: 'Newborn Care Starter Bundle',
      badge: 'Parent Favourite',
      badgeType: 'gold',
      category: 'Complete Care Handbook',
      description: 'A complete handbook and illustrated sheets covering gentle swaddling, cord care, diaper hygiene, and soothing techniques.',
      price: '₹399',
      originalPrice: '₹999',
      image: '/images/newborn-bundle.jpg',
      actionText: 'Get This Bundle',
      link: '#buy-newborn-bundle',
      filterCategory: 'bundles',
      inclusions: [
        'Newborn Care Guide: The First 30 Days',
        'Umbilical Cord Hygiene Protocol',
        'Gentle Swaddling & Soothing Quick Sheets',
        'Paced Bottle Feeding & Burping Guide',
      ],
    },
    {
      id: 'postpartum-recovery-bundle',
      title: 'Postpartum Recovery Bundle',
      badge: 'Most Popular',
      badgeType: 'maroon',
      category: 'Confinement Wisdom Pack',
      description: 'Traditional 40-day postpartum roadmap with herbal food recipes, belly binding instructions, and pelvic recovery steps.',
      price: '₹499',
      originalPrice: '₹1,299',
      image: '/images/postpartum-bundle.jpg',
      actionText: 'Get This Bundle',
      link: '#buy-postpartum-bundle',
      filterCategory: 'bundles',
      inclusions: [
        'Sacred 40-Day Confinement Handbook',
        'Traditional Confinement Recipe e-Booklet',
        'Belly Binding (Kattu) Step-by-Step Guide',
        'Herbal Fomentation & Bathing Guide',
      ],
    },
    {
      id: 'traditional-baby-massage-guide',
      title: 'Traditional Baby Massage Guide',
      badge: 'Signature Method',
      badgeType: 'dark',
      category: 'Massage Mastery Toolkit',
      description: 'Photo-illustrated manual teaching the authentic SEYOL Ayurvedic infant touch technique, stroke sequences, and colic relief holds.',
      price: '₹299',
      originalPrice: '₹699',
      image: '/images/baby-massage-guide.jpg',
      actionText: 'Get This Guide',
      link: '#buy-massage-guide',
      filterCategory: 'parent-favourite',
      inclusions: [
        'Illustrated Infant Massage Strokes Map',
        'Colic & Gas Relief Protocol (I Love U hold)',
        'Herbal Oil Selection & Allergy Test Chart',
        'Step-by-Step Warm Water Bath Routine',
      ],
    },
  ],
};

export const defaultResourcesDigitalData: CmsResourcesDigitalData = {
  sectionTitle: 'Shop SEYOL Digital Resources',
  sectionSubtitle: 'Instant downloadable PDF handbooks, print-ready checklists, and visual cheat sheets.',
  resources: [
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
        'Infant Feeding Tracker & Nappy Log',
        'Safe Sleeping Nursery Checklist',
        'Calming Colic & Gas Relief Sheet',
      ],
    },
    {
      id: 'res-postpartum-recovery-bundle',
      title: 'Postpartum Recovery Bundle',
      category: 'Postpartum Recovery',
      whoItIsFor: 'Postnatal mothers and caregivers looking for structured traditional healing, herbal recipes, and physical recovery guidance.',
      image: '/images/postpartum-bundle.jpg',
      price: 499,
      priceFormatted: '₹499',
      originalPrice: '₹1,299',
      items: [
        'Sacred 40-Day Postpartum Handbook',
        'Postpartum Healing Meal Planner & Recipes',
        'Abdominal Binding (Kattu) Tutorial',
        'Emotional Wellbeing & Rest Plan',
      ],
    },
    {
      id: 'res-baby-massage-guide',
      title: 'Traditional Baby Massage Guide',
      category: 'Infant Touch & Bath',
      whoItIsFor: 'Parents wishing to learn traditional Indian baby massage safely at home to relieve gas, improve sleep, and nurture strong bones.',
      image: '/images/baby-massage-guide.jpg',
      price: 299,
      priceFormatted: '₹299',
      originalPrice: '₹699',
      items: [
        'Full-Body Massage Stroke Sequence Chart',
        'Gas & Colic Relief Holds',
        'Traditional Leg Bath Technique Guide',
        'Choosing Safe Infant Botanical Oils',
      ],
    },
  ],
};

export const defaultResourcesBundlesData: CmsResourcesBundlesData = {
  sectionTitle: 'Resource Bundles',
  sectionSubtitle: 'Carefully curated collections of guides and tools designed for each stage of motherhood.',
  bundles: [
    {
      id: 1,
      category: 'Pregnancy',
      categoryKicker: 'PREGNANCY',
      title: 'Pregnancy Essentials Bundle',
      description: 'Helpful resources to support your pregnancy journey and preparation for your little one.',
      price: '₹ 1,499',
      numericPrice: 1499,
      oldPrice: '₹ 2,499',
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
      description: 'Explore practical guides and checklists for preparing to care for your newborn.',
      price: '₹ 1,299',
      numericPrice: 1299,
      oldPrice: '₹ 1,999',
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
      category: 'Postpartum Recovery',
      categoryKicker: 'POSTPARTUM RECOVERY',
      title: 'Postpartum Recovery Bundle',
      description: 'Guides and planners to help you navigate postpartum healing and maternal wellness.',
      price: '₹ 1,699',
      numericPrice: 1699,
      oldPrice: '₹ 2,799',
      image: '/images/postpartum-bundle.jpg',
      tag: 'ESSENTIAL CARE',
      resources: [
        'Postpartum Healing Guide',
        'Confinement Meal Planner',
        'Mother Care Checklist',
        'Emotional Wellness Guide',
      ],
    },
    {
      id: 4,
      category: 'Complete Care',
      categoryKicker: 'COMPLETE CARE',
      title: 'Complete Mother & Baby Bundle',
      description: 'A comprehensive collection covering pregnancy through early parenthood.',
      price: '₹ 2,999',
      numericPrice: 2999,
      oldPrice: '₹ 4,999',
      image: '/images/complete-bundle.jpg',
      tag: 'BEST VALUE',
      resources: [
        'All Pregnancy Resources',
        'All Newborn Care Guides',
        'All Postpartum Planners',
        'Bonus Checklist Pack',
      ],
    },
  ],
};

export const defaultResourcesVideoLibraryData: CmsResourcesVideoLibraryData = {
  sectionBadge: 'SEYOL VIDEO DEMONSTRATIONS',
  sectionTitle: 'Access the SEYOL Video Library',
  sectionSubtitle: 'Watch step-by-step techniques and guided routines led by experienced maternal educators.',
  videos: [
    {
      id: 'video-1',
      title: "SEYOL Prenatal Massage With SEYOL's Own Prenatal Massage Oil Blend | Benefits",
      duration: '04:12',
      category: 'Prenatal Care',
      instructor: 'SEYOL Care Specialist',
      thumbnail: 'https://i.ytimg.com/vi/3OWCgq-gkIg/hqdefault.jpg',
      youtubeIdOrUrl: '3OWCgq-gkIg',
      description: "Learn how SEYOL's prenatal massage with our custom botanical oil blend helps relieve pregnancy aches, lower back stress, and promotes deep relaxation for expectant mothers.",
      keyTakeaways: [
        'Gentle, targeted pressure techniques for back and hip relief',
        'Safe, comforting body positioning throughout second and third trimesters',
        'Nourishing natural oils formulated specifically for maternal skin elasticity',
      ],
    },
    {
      id: 'video-2',
      title: 'SEYOL Birth Doula Packages | Virtual Birth Support, Physical Birth Support & Pre-Birth Home Support',
      duration: '05:48',
      category: 'Birth Preparation',
      instructor: 'SEYOL Doula Team',
      thumbnail: 'https://i.ytimg.com/vi/jiZ1Tfuxklg/hqdefault.jpg',
      youtubeIdOrUrl: 'jiZ1Tfuxklg',
      description: 'Explore SEYOL birth doula services including prenatal birth planning, continuous non-medical labor comfort support, partner coaching, and early postpartum settling.',
      keyTakeaways: [
        'Continuous emotional and physical comfort during labor and delivery',
        'Partner coaching with hands-on counterpressure and breathing cues',
        'Pre-birth home preparation and postpartum settling assistance',
      ],
    },
    {
      id: 'video-3',
      title: 'Newborn Changing Station: Safe for Babies, Convenient for Parents (How to Set Up: Tips & Hacks)',
      duration: '06:30',
      category: 'Newborn Care',
      instructor: 'SEYOL Infant Educator',
      thumbnail: 'https://i.ytimg.com/vi/n6x8UOYQ5_k/hqdefault.jpg',
      youtubeIdOrUrl: 'n6x8UOYQ5_k',
      description: 'Practical tips and safety hacks for setting up an ergonomic, hygienic newborn diaper changing and grooming station at home.',
      keyTakeaways: [
        'Ergonomic setup preventing parental back strain during frequent changes',
        'Keep one hand on baby at all times with accessible organization',
        'Essential supplies layout for wipes, diapers, cord care, and balms',
      ],
    },
    {
      id: 'video-4',
      title: '2nd-Time Indian Singaporean Mum: 30 Infant Massage & Bath + 15 Postpartum Massage & Wrap Sessions',
      duration: '07:15',
      category: 'Client Story',
      instructor: 'Real SEYOL Family',
      thumbnail: 'https://i.ytimg.com/vi/2bmZwC4BS8I/hqdefault.jpg',
      youtubeIdOrUrl: '2bmZwC4BS8I',
      description: 'Hear how traditional daily confinement care and infant bath routines created a calm, rejuvenating space for this repeat mother.',
      keyTakeaways: [
        'Noticeable soothing effect on newborn colic and digestion',
        'Consistent abdominal recovery with daily traditional cotton wrap',
        'Trust built with experienced matron handling baby with ancestral care',
      ],
    },
  ],
};

export const defaultResourcesFreeLearningData: CmsResourcesFreeLearningData = {
  sectionTitle: 'Free Bite-Sized Learning by SEYOL',
  sectionSubtitle: 'Short, practical care tips, video routines, and helpful guidance you can explore anytime.',
  videos: [
    {
      id: 1,
      platform: 'Instagram',
      platformTag: 'INSTAGRAM REELS',
      title: 'Simple Newborn Care Tips',
      description: 'Everyday gentle handling and feeding cues to care for your baby.',
      thumbnail: '/images/seyol-instagram-1.jpg',
      duration: '00:45',
      url: 'https://www.instagram.com/',
    },
    {
      id: 2,
      platform: 'TikTok',
      platformTag: 'TIKTOK',
      title: 'Baby Massage Basics',
      description: 'Gentle strokes and colic relief techniques demonstrated step-by-step.',
      thumbnail: '/images/seyol-tiktok-1.jpg',
      duration: '00:38',
      url: 'https://www.tiktok.com/',
    },
    {
      id: 3,
      platform: 'YouTube Shorts',
      platformTag: 'YOUTUBE SHORTS',
      title: 'Pregnancy Care Essentials',
      description: 'Quick trimester movement and comfort tips for expectant mothers.',
      thumbnail: '/images/seyol-youtube-1.jpg',
      duration: '00:58',
      url: 'https://www.youtube.com/',
    },
    {
      id: 4,
      platform: 'Facebook',
      platformTag: 'FACEBOOK WATCH',
      title: 'Postpartum Rest & Recovery',
      description: 'Practical self-care habits for new mothers during the first 40 days.',
      thumbnail: '/images/seyol-facebook-1.jpg',
      duration: '01:10',
      url: 'https://www.facebook.com/',
    },
  ],
};

export const defaultHerStoryFounderData: CmsHerStoryFounderData = {
  items: [
    {
      id: 'founder-jemma',
      title: 'Meet Ms Jemma Francis',
      subtitle: 'Founder & Visionary',
      description:
        'Ms Jemma Francis began SEYOL with a deep desire to support mothers and families during one of the most important phases of their lives. Having seen the gaps in traditional care and the challenges modern families face, she envisioned a platform that brings together trusted care, cultural wisdom and practical support.',
      quote:
        'I started SEYOL because every mother deserves to feel supported, and every child deserves the best possible start.',
      author: 'Ms Jemma Francis',
      media: '/images/our-story/founder.png',
      mediaClassName: 'object-cover object-top',
    },
    {
      id: 'founder-janet',
      title: 'Ms Janet Francis',
      subtitle: 'Mother & Daughter Care Team',
      description:
        'Ms Janet Francis, with her lived experience and deep understanding of traditional care, brings warmth, wisdom and hands-on guidance to SEYOL. Together with Ms Jemma, they form a dedicated mother-daughter team, united by a shared purpose — to care for families with heart and integrity.',
      quote: '',
      author: '',
      media: '/images/our-story/co-founder.png',
      mediaClassName: 'object-cover object-top',
    },
  ],
};

export const defaultHerStoryFamiliesData: CmsHerStoryFamiliesData = {
  sectionTitle: 'Families We Have Walked With',
  sectionSubtitle: 'Real stories. Lasting bonds.',
  sectionDescription:
    "Every family's journey is unique, and we're honoured to be a part of it. Here are genuine experiences from the families who trusted SEYOL.",
  stories: [
    {
      id: 'family-1',
      tag: 'Prenatal & Doula Blessing',
      quote:
        'From my third trimester until delivery, having SEYOL beside me completely eased my anxieties. The gentle emotional reassurance and traditional wisdom helped me feel calm, prepared, and safe throughout pregnancy.',
      author: '',
      rating: 5,
      image: '/assets4/stories image.jpg',
    },
    {
      id: 'family-2',
      tag: 'Sacred Postpartum Confinement',
      quote:
        'SEYOL felt like having an experienced elder from our own family at home. The daily herbal recovery baths, soothing body massage, and warm nutritious broths made our first month as new parents deeply peaceful.',
      author: '',
      rating: 5,
      image: '/assets4/stories.jpeg',
    },
    {
      id: 'family-3',
      tag: 'Newborn Care & Golden Month',
      quote:
        'As first-time parents holding our tiny baby, we were anxious about everything from sleep to latching. Our caregiver stepped in with gentle hands, teaching us swaddling, burping, and newborn handling with pure love.',
      author: '',
      rating: 5,
      image: '/assets4/story.jpeg',
    },
    {
      id: 'family-4',
      tag: 'Intergenerational Harmony',
      quote:
        'The harmony between traditional South Indian confinement customs and modern sterile practices won over our entire family. Even my mother and mother-in-law were moved by the utmost respect, hygiene, and tireless care.',
      author: '',
      rating: 5,
      image: '/assets4/s1.jpg',
    },
    {
      id: 'family-5',
      tag: 'Holistic Family Support',
      quote:
        'Our entire home blossomed with joy during our postpartum month. The daily restorative massages, herbal abdomen wraps, and soothing bath rituals brought deep healing to both mother and baby.',
      author: '',
      rating: 5,
      image: '/assets4/s2.jpg',
    },
    {
      id: 'family-6',
      tag: 'Maternal Mental Health & Recovery',
      quote:
        'Beyond the physical healing, it was the compassionate listening and emotional grounding during the fragile post-delivery weeks that made the biggest difference. SEYOL is truly a godsend for new mothers.',
      author: '',
      rating: 5,
      image: '/assets4/s3.jpg',
    },
    {
      id: 'family-7',
      tag: 'Infant Bath & Colic Soothing',
      quote:
        'Our baby struggled with colic and restless evenings. Within days of SEYOL’s gentle tummy massage and rhythmic soothing rituals, our little one was smiling, calm, and sleeping peacefully.',
      author: '',
      rating: 5,
      image: '/assets4/s4.jpeg',
    },
    {
      id: 'family-8',
      tag: 'Postnatal Healing & Nutrition',
      quote:
        'Every single day of our 40-day care was managed with flawless dedication. The warm herbal decoctions, pelvic recovery care, and infant bonding rituals restored my strength and energy completely.',
      author: '',
      rating: 5,
      image: '/assets4/s5.jpg',
    },
    {
      id: 'family-9',
      tag: 'Lactation & Nurturing Touch',
      quote:
        'Watching how intuitively and tenderly our caregiver comforted and held our baby melted our hearts. Her guidance on lactation, gentle baths, and infant wellness gave us complete peace of mind.',
      author: '',
      rating: 5,
      image: '/assets4/s6.jpg',
    },
  ],
};

export const defaultPrenatalFaqData: CmsPrenatalFaqData = {
  sectionTitle: 'Quick Answers Before You Book',
  faqs: [
    {
      id: 'prenatal-faq-1',
      q: 'When can I start prenatal massage?',
      a: 'Prenatal massage is available from 16 weeks of pregnancy onwards, subject to your individual health and pregnancy suitability. If you have pregnancy complications, consult your healthcare provider before booking.',
    },
    {
      id: 'prenatal-faq-2',
      q: 'How often should I have a prenatal massage?',
      a: 'We generally recommend one session per week from 16 weeks of pregnancy, increasing to twice a week from around 30–32 weeks.',
    },
    {
      id: 'prenatal-faq-3',
      q: 'How is prenatal massage different from a regular massage?',
      a: "Prenatal massage uses modified techniques, appropriate pressure and supportive body positioning to accommodate the physical changes of pregnancy, with particular attention to the mother's safety and comfort.",
    },
  ],
};

export const defaultDoulaFaqData: CmsDoulaFaqData = {
  sectionTitle: 'Quick Answers Before You Book',
  faqs: [
    {
      id: 'doula-faq-1',
      q: 'What is a birth doula?',
      a: 'A birth doula is a trained professional who provides physical, emotional and informational support to mothers and their partners before, during and after childbirth.',
    },
    {
      id: 'doula-faq-2',
      q: 'When should I book a birth doula?',
      a: "We recommend booking during your second trimester to allow sufficient time for birth preparation and to secure your doula's availability.",
    },
    {
      id: 'doula-faq-3',
      q: 'Does a birth doula replace my doctor or midwife?',
      a: 'No. A birth doula provides non-medical support and works alongside your maternity care team without interfering with clinical procedures or medical decisions.',
    },
  ],
};

export const defaultInfantFaqData: CmsInfantFaqData = {
  sectionTitle: 'Quick Answers Before You Book',
  faqs: [
    {
      id: 'infant-faq-1',
      q: 'When can I start infant massage and bath sessions for my baby?',
      a: 'Our sessions can begin from the day after your baby is discharged from the hospital, provided your baby is well.',
    },
    {
      id: 'infant-faq-2',
      q: 'How often should my baby receive a massage and bath?',
      a: "We recommend daily sessions until at least a month to establish a consistent infant care routine. Sessions can also be scheduled according to your family's preferences.",
    },
    {
      id: 'infant-faq-3',
      q: 'What type of oil do you recommend for infant massage?',
      a: "We can use warmed coconut or almond-based massage oils which are more suited to Singapore's hot and humid climate.",
    },
  ],
};

export const defaultComboPackagesData: CmsComboPackagesData = {
  sectionTitle: 'Explore Our Packages',
  sectionSubtitle:
    'Every mother and baby has different care needs. Our combined packages offer flexible combinations of postpartum massage and infant massage and bath sessions, allowing you to choose what best suits your family.',
  packages: [
    // TAB 1: STANDARD PACKAGES (SSC Package 1 - 7)
    {
      id: 'ssc-pkg-1',
      name: 'SSC Package 1',
      tier: 'standard',
      included: [
        '15 Sessions of Infant Massage & Bath',
        '10 Sessions of Postpartum Massage & Wrap',
      ],
      description:
        'Comprehensive 1-month traditional postpartum rejuvenation and newborn massage.',
      isPopular: false,
    },
    {
      id: 'ssc-pkg-2',
      name: 'SSC Package 2',
      tier: 'standard',
      included: [
        '15 Sessions of Infant Massage & Bath',
        '15 Sessions of Postpartum Massage & Wrap',
      ],
      isPopular: false,
    },
    {
      id: 'ssc-pkg-3',
      name: 'SSC Package 3',
      tier: 'standard',
      included: [
        '20 Sessions of Infant Massage & Bath',
        '20 Sessions of Postpartum Massage & Wrap',
      ],
      isPopular: false,
    },
    {
      id: 'ssc-pkg-4',
      name: 'SSC Package 4',
      tier: 'standard',
      included: [
        '30 Sessions of Infant Massage & Bath',
        '15 Sessions of Postpartum Massage & Wrap',
      ],
      isPopular: true,
    },
    {
      id: 'ssc-pkg-5',
      name: 'SSC Package 5',
      tier: 'standard',
      included: [
        '30 Sessions of Infant Massage & Bath',
        '20 Sessions of Postpartum Massage & Wrap',
      ],
      isPopular: false,
    },
    {
      id: 'ssc-pkg-6',
      name: 'SSC Package 6',
      tier: 'standard',
      included: [
        '40 Sessions of Infant Massage & Bath',
        '20 Sessions of Postpartum Massage & Wrap',
      ],
      isPopular: false,
    },
    {
      id: 'ssc-pkg-7',
      name: 'SSC Package 7',
      tier: 'standard',
      included: [
        '30 Sessions of Infant Massage & Bath',
        '30 Sessions of Postpartum Massage & Wrap',
      ],
      isPopular: false,
    },
    // TAB 2: PREMIUM PACKAGES (SPC Package 1 - 7)
    {
      id: 'spc-pkg-1',
      name: 'SPC Package 1',
      tier: 'premium',
      included: [
        '15 Sessions of Infant Massage & Bath',
        '10 Sessions of Postpartum Care',
      ],
      postpartumDetails: [
        '3 Sessions of Full-Body Ayurvedic Oil Massage + Breast Massage + Abdominal Wrapping',
        '3 Sessions of Full-Body Ayurvedic Oil Massage + Hot Compress Massage + Abdominal Wrapping',
        '3 Sessions of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Scrub + Abdominal Wrapping',
        '1 Session of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Bath + Full-Body Smoke (Sambirani) Therapy / Vaginal Steam Therapy',
      ],
      isPopular: false,
    },
    {
      id: 'spc-pkg-2',
      name: 'SPC Package 2',
      tier: 'premium',
      included: [
        '15 Sessions of Infant Massage & Bath',
        '15 Sessions of Postpartum Care',
      ],
      postpartumDetails: [
        '5 Sessions of Full-Body Ayurvedic Oil Massage + Breast Massage + Abdominal Wrapping',
        '5 Sessions of Full-Body Ayurvedic Oil Massage + Hot Compress Massage + Abdominal Wrapping',
        '4 Sessions of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Scrub + Abdominal Wrapping',
        '1 Session of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Bath + Full-Body Smoke (Sambirani) Therapy / Vaginal Steam Therapy',
      ],
      isPopular: false,
    },
    {
      id: 'spc-pkg-3',
      name: 'SPC Package 3',
      tier: 'premium',
      included: [
        '20 Sessions of Infant Massage & Bath',
        '20 Sessions of Postpartum Care',
      ],
      postpartumDetails: [
        '8 Sessions of Full-Body Ayurvedic Oil Massage + Breast Massage + Abdominal Wrapping',
        '6 Sessions of Full-Body Ayurvedic Oil Massage + Hot Compress Massage + Abdominal Wrapping',
        '5 Sessions of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Scrub + Abdominal Wrapping',
        '1 Session of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Bath + Full-Body Smoke (Sambirani) Therapy / Vaginal Steam Therapy',
      ],
      isPopular: false,
    },
    {
      id: 'spc-pkg-4',
      name: 'SPC Package 4',
      tier: 'premium',
      included: [
        '30 Sessions of Infant Massage & Bath',
        '15 Sessions of Postpartum Care',
      ],
      postpartumDetails: [
        '5 Sessions of Full-Body Ayurvedic Oil Massage + Breast Massage + Abdominal Wrapping',
        '5 Sessions of Full-Body Ayurvedic Oil Massage + Hot Compress Massage + Abdominal Wrapping',
        '4 Sessions of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Scrub + Abdominal Wrapping',
        '1 Session of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Bath + Full-Body Smoke (Sambirani) Therapy / Vaginal Steam Therapy',
      ],
      isPopular: true,
    },
    {
      id: 'spc-pkg-5',
      name: 'SPC Package 5',
      tier: 'premium',
      included: [
        '30 Sessions of Infant Massage & Bath',
        '20 Sessions of Postpartum Care',
      ],
      postpartumDetails: [
        '8 Sessions of Full-Body Ayurvedic Oil Massage + Breast Massage + Abdominal Wrapping',
        '6 Sessions of Full-Body Ayurvedic Oil Massage + Hot Compress Massage + Abdominal Wrapping',
        '5 Sessions of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Scrub + Abdominal Wrapping',
        '1 Session of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Bath + Full-Body Smoke (Sambirani) Therapy / Vaginal Steam Therapy',
      ],
      isPopular: false,
    },
    {
      id: 'spc-pkg-6',
      name: 'SPC Package 6',
      tier: 'premium',
      included: [
        '40 Sessions of Infant Massage & Bath',
        '20 Sessions of Postpartum Care',
      ],
      postpartumDetails: [
        '8 Sessions of Full-Body Ayurvedic Oil Massage + Breast Massage + Abdominal Wrapping',
        '6 Sessions of Full-Body Ayurvedic Oil Massage + Hot Compress Massage + Abdominal Wrapping',
        '5 Sessions of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Scrub + Abdominal Wrapping',
        '1 Session of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Bath + Full-Body Smoke (Sambirani) Therapy / Vaginal Steam Therapy',
      ],
      isPopular: false,
    },
    {
      id: 'spc-pkg-7',
      name: 'SPC Package 7',
      tier: 'premium',
      included: [
        '30 Sessions of Infant Massage & Bath',
        '30 Sessions of Postpartum Care',
      ],
      postpartumDetails: [
        '15 Sessions of Full-Body Ayurvedic Oil Massage + Breast Massage + Abdominal Wrapping',
        '6 Sessions of Full-Body Ayurvedic Oil Massage + Hot Compress Massage + Abdominal Wrapping',
        '5 Sessions of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Scrub + Abdominal Wrapping',
        '4 Sessions of Full-Body Ayurvedic Oil Massage + Full-Body Herbal Bath + Full-Body Smoke (Sambirani) Therapy / Vaginal Steam Therapy',
      ],
      isPopular: false,
    },
  ],
};

export const defaultComboFaqData: CmsComboFaqData = {
  sectionTitle: 'Quick Answers Before You Book',
  faqs: [
    {
      id: 'combo-faq-1',
      q: 'What is the difference between the Standard and Premium Combo Packages?',
      a: 'Both packages include our Signature Infant Massage & Bath service. The difference lies in the postpartum care sessions, with Premium packages incorporating additional traditional herbal treatments and massage therapies.',
    },
    {
      id: 'combo-faq-2',
      q: 'Do both services need to start on the same day?',
      a: 'No. Infant massage and bath can begin earlier, while postpartum massage can commence according to your delivery type and recovery progress.',
    },
    {
      id: 'combo-faq-3',
      q: 'How long does each service take?',
      a: 'Each Infant Massage & Bath session takes 50 minutes, while each Postpartum Care session takes 60 minutes.',
    },
  ],
};

// =============================================================================
// CONTEXT INTERFACE
// =============================================================================
interface CmsDynamicContextType {
  isHydrated: boolean;

  // 1. Home / Products: Shop by Routine
  shopByRoutineData: CmsShopByRoutineData;
  updateShopByRoutine: (data: Partial<CmsShopByRoutineData>) => void;
  resetShopByRoutine: () => void;

  // 2. Services: Choose by Stage
  servicesChooseStageData: CmsServicesChooseStageData;
  updateServicesChooseStage: (data: Partial<CmsServicesChooseStageData>) => void;
  resetServicesChooseStage: () => void;

  // 2. Services: Explore Our Services
  servicesExploreData: CmsServicesExploreData;
  updateServicesExplore: (data: Partial<CmsServicesExploreData>) => void;
  resetServicesExplore: () => void;

  // 2. Services: Popular Ways Families Begin
  servicesPopularWaysData: CmsServicesPopularWaysData;
  updateServicesPopularWays: (data: Partial<CmsServicesPopularWaysData>) => void;
  resetServicesPopularWays: () => void;

  // 3. Classes: Explore Our Classes
  classesExploreData: CmsClassesExploreData;
  updateClassesExplore: (data: Partial<CmsClassesExploreData>) => void;
  resetClassesExplore: () => void;

  // 3. Classes: Popular Classes Parents Start With
  classesPopularData: CmsClassesPopularData;
  updateClassesPopular: (data: Partial<CmsClassesPopularData>) => void;
  resetClassesPopular: () => void;

  // 4. Products: Catalog Hero
  productsCatalogData: CmsProductsCatalogData;
  updateProductsCatalog: (data: Partial<CmsProductsCatalogData>) => void;
  resetProductsCatalog: () => void;

  // 4. Products: SEYOL Favourites
  productsFavouritesData: CmsProductsFavouritesData;
  updateProductsFavourites: (data: Partial<CmsProductsFavouritesData>) => void;
  resetProductsFavourites: () => void;

  // 5. Careers: Learn with SEYOL, Grow with SEYOL
  careersLearnGrowData: CmsCareersLearnGrowData;
  updateCareersLearnGrow: (data: Partial<CmsCareersLearnGrowData>) => void;
  resetCareersLearnGrow: () => void;

  // 6. Resources: Choose by Stage
  resourcesChooseStageData: CmsResourcesChooseStageData;
  updateResourcesChooseStage: (data: Partial<CmsResourcesChooseStageData>) => void;
  resetResourcesChooseStage: () => void;

  // 6. Resources: Most Popular Resources
  resourcesMostPopularData: CmsResourcesMostPopularData;
  updateResourcesMostPopular: (data: Partial<CmsResourcesMostPopularData>) => void;
  resetResourcesMostPopular: () => void;

  // 6. Resources: Digital Resources
  resourcesDigitalData: CmsResourcesDigitalData;
  updateResourcesDigital: (data: Partial<CmsResourcesDigitalData>) => void;
  resetResourcesDigital: () => void;

  // 6. Resources: Resource Bundles
  resourcesBundlesData: CmsResourcesBundlesData;
  updateResourcesBundles: (data: Partial<CmsResourcesBundlesData>) => void;
  resetResourcesBundles: () => void;

  // 6. Resources: Video Library
  resourcesVideoLibraryData: CmsResourcesVideoLibraryData;
  updateResourcesVideoLibrary: (data: Partial<CmsResourcesVideoLibraryData>) => void;
  resetResourcesVideoLibrary: () => void;

  // 6. Resources: Free by SEYOL
  resourcesFreeLearningData: CmsResourcesFreeLearningData;
  updateResourcesFreeLearning: (data: Partial<CmsResourcesFreeLearningData>) => void;
  resetResourcesFreeLearning: () => void;

  // Her Story Page (/our-story)
  herStoryFounderData: CmsHerStoryFounderData;
  updateHerStoryFounder: (
    dataOrFn:
      | Partial<CmsHerStoryFounderData>
      | ((prev: CmsHerStoryFounderData) => CmsHerStoryFounderData)
  ) => void;
  resetHerStoryFounder: () => void;

  herStoryFamiliesData: CmsHerStoryFamiliesData;
  updateHerStoryFamilies: (
    dataOrFn:
      | Partial<CmsHerStoryFamiliesData>
      | ((prev: CmsHerStoryFamiliesData) => CmsHerStoryFamiliesData)
  ) => void;
  resetHerStoryFamilies: () => void;

  // Prenatal Massage FAQs
  prenatalFaqData: CmsPrenatalFaqData;
  updatePrenatalFaq: (data: Partial<CmsPrenatalFaqData>) => void;
  resetPrenatalFaq: () => void;

  // Birth Doula Support FAQs
  doulaFaqData: CmsDoulaFaqData;
  updateDoulaFaq: (data: Partial<CmsDoulaFaqData>) => void;
  resetDoulaFaq: () => void;

  // Signature Infant Massage & Bath FAQs
  infantFaqData: CmsInfantFaqData;
  updateInfantFaq: (data: Partial<CmsInfantFaqData>) => void;
  resetInfantFaq: () => void;

  // Mother & Baby Combo Packages & FAQs
  comboPackagesData: CmsComboPackagesData;
  updateComboPackages: (data: Partial<CmsComboPackagesData>) => void;
  resetComboPackages: () => void;

  comboFaqData: CmsComboFaqData;
  updateComboFaq: (data: Partial<CmsComboFaqData>) => void;
  resetComboFaq: () => void;

  // Global reset
  resetAllCmsToDefault: () => void;
}

const CmsDynamicContext = createContext<CmsDynamicContextType | undefined>(undefined);

const CHANNEL_NAME = 'seyol_cms_sync_v1';
const IDB_NAME = 'seyol_cms_db_v1';
const IDB_STORE = 'cms_entries';

function openCmsDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbGetAll(): Promise<Record<string, unknown>> {
  const db = await openCmsDb();
  if (!db) return {};
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const result: Record<string, unknown> = {};
      const cursorReq = store.openCursor();
      cursorReq.onsuccess = () => {
        const cursor = cursorReq.result;
        if (cursor) {
          result[String(cursor.key)] = cursor.value;
          cursor.continue();
        } else {
          resolve(result);
        }
      };
      cursorReq.onerror = () => resolve({});
    } catch {
      resolve({});
    }
  });
}

async function idbSet(key: string, val: unknown): Promise<void> {
  const db = await openCmsDb();
  if (!db) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

// =============================================================================
// PROVIDER COMPONENT
// =============================================================================
export const CmsDynamicProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isHydrated, setIsHydrated] = useState(false);

  // States
  const [shopByRoutineData, setShopByRoutineData] = useState<CmsShopByRoutineData>(defaultShopByRoutineData);
  const [servicesChooseStageData, setServicesChooseStageData] = useState<CmsServicesChooseStageData>(defaultServicesChooseStageData);
  const [servicesExploreData, setServicesExploreData] = useState<CmsServicesExploreData>(defaultServicesExploreData);
  const [servicesPopularWaysData, setServicesPopularWaysData] = useState<CmsServicesPopularWaysData>(defaultServicesPopularWaysData);
  const [classesExploreData, setClassesExploreData] = useState<CmsClassesExploreData>(defaultClassesExploreData);
  const [classesPopularData, setClassesPopularData] = useState<CmsClassesPopularData>(defaultClassesPopularData);
  const [productsCatalogData, setProductsCatalogData] = useState<CmsProductsCatalogData>(defaultProductsCatalogData);
  const [productsFavouritesData, setProductsFavouritesData] = useState<CmsProductsFavouritesData>(defaultProductsFavouritesData);
  const [careersLearnGrowData, setCareersLearnGrowData] = useState<CmsCareersLearnGrowData>(defaultCareersLearnGrowData);
  const [resourcesChooseStageData, setResourcesChooseStageData] = useState<CmsResourcesChooseStageData>(defaultResourcesChooseStageData);
  const [resourcesMostPopularData, setResourcesMostPopularData] = useState<CmsResourcesMostPopularData>(defaultResourcesMostPopularData);
  const [resourcesDigitalData, setResourcesDigitalData] = useState<CmsResourcesDigitalData>(defaultResourcesDigitalData);
  const [resourcesBundlesData, setResourcesBundlesData] = useState<CmsResourcesBundlesData>(defaultResourcesBundlesData);
  const [resourcesVideoLibraryData, setResourcesVideoLibraryData] = useState<CmsResourcesVideoLibraryData>(defaultResourcesVideoLibraryData);
  const [resourcesFreeLearningData, setResourcesFreeLearningData] = useState<CmsResourcesFreeLearningData>(defaultResourcesFreeLearningData);
  const [herStoryFounderData, setHerStoryFounderData] = useState<CmsHerStoryFounderData>(defaultHerStoryFounderData);
  const [herStoryFamiliesData, setHerStoryFamiliesData] = useState<CmsHerStoryFamiliesData>(defaultHerStoryFamiliesData);
  const [prenatalFaqData, setPrenatalFaqData] = useState<CmsPrenatalFaqData>(defaultPrenatalFaqData);
  const [doulaFaqData, setDoulaFaqData] = useState<CmsDoulaFaqData>(defaultDoulaFaqData);
  const [infantFaqData, setInfantFaqData] = useState<CmsInfantFaqData>(defaultInfantFaqData);
  const [comboPackagesData, setComboPackagesData] = useState<CmsComboPackagesData>(defaultComboPackagesData);
  const [comboFaqData, setComboFaqData] = useState<CmsComboFaqData>(defaultComboFaqData);

  // Load from localStorage & IndexedDB on mount & sync updates live across tabs
  useEffect(() => {
    let isMounted = true;

    const applyKey = (key: string, val: unknown) => {
      if (!val || typeof val !== 'object') return;
      switch (key) {
        case CMS_KEYS.SHOP_BY_ROUTINE:
          setShopByRoutineData({ ...defaultShopByRoutineData, ...(val as any) });
          break;
        case CMS_KEYS.SERVICES_CHOOSE_STAGE:
          setServicesChooseStageData({ ...defaultServicesChooseStageData, ...(val as any) });
          break;
        case CMS_KEYS.SERVICES_EXPLORE:
          setServicesExploreData({ ...defaultServicesExploreData, ...(val as any) });
          break;
        case CMS_KEYS.SERVICES_POPULAR_WAYS:
          setServicesPopularWaysData({ ...defaultServicesPopularWaysData, ...(val as any) });
          break;
        case CMS_KEYS.CLASSES_EXPLORE:
          setClassesExploreData({ ...defaultClassesExploreData, ...(val as any) });
          break;
        case CMS_KEYS.CLASSES_POPULAR:
          setClassesPopularData({ ...defaultClassesPopularData, ...(val as any) });
          break;
        case CMS_KEYS.PRODUCTS_CATALOG:
          setProductsCatalogData({ ...defaultProductsCatalogData, ...(val as any) });
          break;
        case CMS_KEYS.PRODUCTS_FAVOURITES:
          setProductsFavouritesData({ ...defaultProductsFavouritesData, ...(val as any) });
          break;
        case CMS_KEYS.CAREERS_LEARN_GROW:
          setCareersLearnGrowData({ ...defaultCareersLearnGrowData, ...(val as any) });
          break;
        case CMS_KEYS.RESOURCES_CHOOSE_STAGE:
          setResourcesChooseStageData({ ...defaultResourcesChooseStageData, ...(val as any) });
          break;
        case CMS_KEYS.RESOURCES_MOST_POPULAR:
          setResourcesMostPopularData({ ...defaultResourcesMostPopularData, ...(val as any) });
          break;
        case CMS_KEYS.RESOURCES_DIGITAL:
          setResourcesDigitalData({ ...defaultResourcesDigitalData, ...(val as any) });
          break;
        case CMS_KEYS.RESOURCES_BUNDLES:
          setResourcesBundlesData({ ...defaultResourcesBundlesData, ...(val as any) });
          break;
        case CMS_KEYS.RESOURCES_VIDEO_LIBRARY:
          setResourcesVideoLibraryData({ ...defaultResourcesVideoLibraryData, ...(val as any) });
          break;
        case CMS_KEYS.RESOURCES_FREE_LEARNING:
          setResourcesFreeLearningData({ ...defaultResourcesFreeLearningData, ...(val as any) });
          break;
        case CMS_KEYS.HER_STORY_FOUNDER:
          setHerStoryFounderData({ ...defaultHerStoryFounderData, ...(val as any) });
          break;
        case CMS_KEYS.HER_STORY_FAMILIES:
          setHerStoryFamiliesData({ ...defaultHerStoryFamiliesData, ...(val as any) });
          break;
        case CMS_KEYS.PRENATAL_FAQ:
          setPrenatalFaqData({ ...defaultPrenatalFaqData, ...(val as any) });
          break;
        case CMS_KEYS.DOULA_FAQ:
          setDoulaFaqData({ ...defaultDoulaFaqData, ...(val as any) });
          break;
        case CMS_KEYS.INFANT_FAQ:
          setInfantFaqData({ ...defaultInfantFaqData, ...(val as any) });
          break;
        case CMS_KEYS.COMBO_PACKAGES:
          setComboPackagesData({ ...defaultComboPackagesData, ...(val as any) });
          break;
        case CMS_KEYS.COMBO_FAQ:
          setComboFaqData({ ...defaultComboFaqData, ...(val as any) });
          break;
        default:
          break;
      }
    };

    const loadAllFromStorage = async () => {
      try {
        const load = <T,>(key: string, def: T): T => {
          const raw = localStorage.getItem(key);
          if (!raw) return def;
          try {
            return { ...def, ...JSON.parse(raw) };
          } catch {
            return def;
          }
        };

        setShopByRoutineData(load(CMS_KEYS.SHOP_BY_ROUTINE, defaultShopByRoutineData));
        setServicesChooseStageData(load(CMS_KEYS.SERVICES_CHOOSE_STAGE, defaultServicesChooseStageData));
        setServicesExploreData(load(CMS_KEYS.SERVICES_EXPLORE, defaultServicesExploreData));
        setServicesPopularWaysData(load(CMS_KEYS.SERVICES_POPULAR_WAYS, defaultServicesPopularWaysData));
        setClassesExploreData(load(CMS_KEYS.CLASSES_EXPLORE, defaultClassesExploreData));
        setClassesPopularData(load(CMS_KEYS.CLASSES_POPULAR, defaultClassesPopularData));
        setProductsCatalogData(load(CMS_KEYS.PRODUCTS_CATALOG, defaultProductsCatalogData));
        setProductsFavouritesData(load(CMS_KEYS.PRODUCTS_FAVOURITES, defaultProductsFavouritesData));
        setCareersLearnGrowData(load(CMS_KEYS.CAREERS_LEARN_GROW, defaultCareersLearnGrowData));
        setResourcesChooseStageData(load(CMS_KEYS.RESOURCES_CHOOSE_STAGE, defaultResourcesChooseStageData));
        setResourcesMostPopularData(load(CMS_KEYS.RESOURCES_MOST_POPULAR, defaultResourcesMostPopularData));
        setResourcesDigitalData(load(CMS_KEYS.RESOURCES_DIGITAL, defaultResourcesDigitalData));
        setResourcesBundlesData(load(CMS_KEYS.RESOURCES_BUNDLES, defaultResourcesBundlesData));
        setResourcesVideoLibraryData(load(CMS_KEYS.RESOURCES_VIDEO_LIBRARY, defaultResourcesVideoLibraryData));
        setResourcesFreeLearningData(load(CMS_KEYS.RESOURCES_FREE_LEARNING, defaultResourcesFreeLearningData));
        setHerStoryFounderData(load(CMS_KEYS.HER_STORY_FOUNDER, defaultHerStoryFounderData));
        setHerStoryFamiliesData(load(CMS_KEYS.HER_STORY_FAMILIES, defaultHerStoryFamiliesData));
        setPrenatalFaqData(load(CMS_KEYS.PRENATAL_FAQ, defaultPrenatalFaqData));
        setDoulaFaqData(load(CMS_KEYS.DOULA_FAQ, defaultDoulaFaqData));
        setInfantFaqData(load(CMS_KEYS.INFANT_FAQ, defaultInfantFaqData));
        setComboPackagesData(load(CMS_KEYS.COMBO_PACKAGES, defaultComboPackagesData));
        setComboFaqData(load(CMS_KEYS.COMBO_FAQ, defaultComboFaqData));

        // Hydrate from IndexedDB (survives large image uploads when localStorage exceeds 5MB quota)
        const idbEntries = await idbGetAll();
        if (!isMounted) return;
        Object.entries(idbEntries).forEach(([k, v]) => {
          applyKey(k, v);
        });
      } catch (e) {
        console.warn('CmsDynamicProvider: Error restoring CMS cache', e);
      } finally {
        if (isMounted) setIsHydrated(true);
      }
    };

    loadAllFromStorage();

    const handleStorageChange = (e: StorageEvent) => {
      if (!e.key || Object.values(CMS_KEYS).includes(e.key)) {
        loadAllFromStorage();
      }
    };
    window.addEventListener('storage', handleStorageChange);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        channel = new BroadcastChannel(CHANNEL_NAME);
        channel.onmessage = (event) => {
          const msg = event.data as { key?: string; val?: unknown } | null;
          if (msg?.key) {
            applyKey(msg.key, msg.val);
          }
        };
      } catch {
        // Ignore if unsupported
      }
    }

    return () => {
      isMounted = false;
      window.removeEventListener('storage', handleStorageChange);
      channel?.close();
    };
  }, []);

  // Save helper: updates React state immediately, persists to IndexedDB & localStorage, and broadcasts across tabs
  const persist = <T,>(key: string, val: T, setter: React.Dispatch<React.SetStateAction<T>>) => {
    setter(val);
    idbSet(key, val);
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.warn(`localStorage quota exceeded for ${key}; stored in IndexedDB instead.`, e);
    }
    if (typeof BroadcastChannel !== 'undefined') {
      try {
        const ch = new BroadcastChannel(CHANNEL_NAME);
        ch.postMessage({ key, val });
        ch.close();
      } catch {
        // ignore
      }
    }
  };

  // Updaters & Resets
  const updateShopByRoutine = (data: Partial<CmsShopByRoutineData>) => {
    const next = { ...shopByRoutineData, ...data };
    persist(CMS_KEYS.SHOP_BY_ROUTINE, next, setShopByRoutineData);
  };
  const resetShopByRoutine = () => {
    persist(CMS_KEYS.SHOP_BY_ROUTINE, defaultShopByRoutineData, setShopByRoutineData);
  };

  const updateServicesChooseStage = (data: Partial<CmsServicesChooseStageData>) => {
    const next = { ...servicesChooseStageData, ...data };
    persist(CMS_KEYS.SERVICES_CHOOSE_STAGE, next, setServicesChooseStageData);
  };
  const resetServicesChooseStage = () => {
    persist(CMS_KEYS.SERVICES_CHOOSE_STAGE, defaultServicesChooseStageData, setServicesChooseStageData);
  };

  const updateServicesExplore = (data: Partial<CmsServicesExploreData>) => {
    const next = { ...servicesExploreData, ...data };
    persist(CMS_KEYS.SERVICES_EXPLORE, next, setServicesExploreData);
  };
  const resetServicesExplore = () => {
    persist(CMS_KEYS.SERVICES_EXPLORE, defaultServicesExploreData, setServicesExploreData);
  };

  const updateServicesPopularWays = (data: Partial<CmsServicesPopularWaysData>) => {
    const next = { ...servicesPopularWaysData, ...data };
    persist(CMS_KEYS.SERVICES_POPULAR_WAYS, next, setServicesPopularWaysData);
  };
  const resetServicesPopularWays = () => {
    persist(CMS_KEYS.SERVICES_POPULAR_WAYS, defaultServicesPopularWaysData, setServicesPopularWaysData);
  };

  const updateClassesExplore = (data: Partial<CmsClassesExploreData>) => {
    const next = { ...classesExploreData, ...data };
    persist(CMS_KEYS.CLASSES_EXPLORE, next, setClassesExploreData);
  };
  const resetClassesExplore = () => {
    persist(CMS_KEYS.CLASSES_EXPLORE, defaultClassesExploreData, setClassesExploreData);
  };

  const updateClassesPopular = (data: Partial<CmsClassesPopularData>) => {
    const next = { ...classesPopularData, ...data };
    persist(CMS_KEYS.CLASSES_POPULAR, next, setClassesPopularData);
  };
  const resetClassesPopular = () => {
    persist(CMS_KEYS.CLASSES_POPULAR, defaultClassesPopularData, setClassesPopularData);
  };

  const updateProductsCatalog = (data: Partial<CmsProductsCatalogData>) => {
    const next = { ...productsCatalogData, ...data };
    persist(CMS_KEYS.PRODUCTS_CATALOG, next, setProductsCatalogData);
  };
  const resetProductsCatalog = () => {
    persist(CMS_KEYS.PRODUCTS_CATALOG, defaultProductsCatalogData, setProductsCatalogData);
  };

  const updateProductsFavourites = (data: Partial<CmsProductsFavouritesData>) => {
    const next = { ...productsFavouritesData, ...data };
    persist(CMS_KEYS.PRODUCTS_FAVOURITES, next, setProductsFavouritesData);
  };
  const resetProductsFavourites = () => {
    persist(CMS_KEYS.PRODUCTS_FAVOURITES, defaultProductsFavouritesData, setProductsFavouritesData);
  };

  const updateCareersLearnGrow = (data: Partial<CmsCareersLearnGrowData>) => {
    const next = { ...careersLearnGrowData, ...data };
    persist(CMS_KEYS.CAREERS_LEARN_GROW, next, setCareersLearnGrowData);
  };
  const resetCareersLearnGrow = () => {
    persist(CMS_KEYS.CAREERS_LEARN_GROW, defaultCareersLearnGrowData, setCareersLearnGrowData);
  };

  const updateResourcesChooseStage = (data: Partial<CmsResourcesChooseStageData>) => {
    const next = { ...resourcesChooseStageData, ...data };
    persist(CMS_KEYS.RESOURCES_CHOOSE_STAGE, next, setResourcesChooseStageData);
  };
  const resetResourcesChooseStage = () => {
    persist(CMS_KEYS.RESOURCES_CHOOSE_STAGE, defaultResourcesChooseStageData, setResourcesChooseStageData);
  };

  const updateResourcesMostPopular = (data: Partial<CmsResourcesMostPopularData>) => {
    const next = { ...resourcesMostPopularData, ...data };
    persist(CMS_KEYS.RESOURCES_MOST_POPULAR, next, setResourcesMostPopularData);
  };
  const resetResourcesMostPopular = () => {
    persist(CMS_KEYS.RESOURCES_MOST_POPULAR, defaultResourcesMostPopularData, setResourcesMostPopularData);
  };

  const updateResourcesDigital = (data: Partial<CmsResourcesDigitalData>) => {
    const next = { ...resourcesDigitalData, ...data };
    persist(CMS_KEYS.RESOURCES_DIGITAL, next, setResourcesDigitalData);
  };
  const resetResourcesDigital = () => {
    persist(CMS_KEYS.RESOURCES_DIGITAL, defaultResourcesDigitalData, setResourcesDigitalData);
  };

  const updateResourcesBundles = (data: Partial<CmsResourcesBundlesData>) => {
    const next = { ...resourcesBundlesData, ...data };
    persist(CMS_KEYS.RESOURCES_BUNDLES, next, setResourcesBundlesData);
  };
  const resetResourcesBundles = () => {
    persist(CMS_KEYS.RESOURCES_BUNDLES, defaultResourcesBundlesData, setResourcesBundlesData);
  };

  const updateResourcesVideoLibrary = (data: Partial<CmsResourcesVideoLibraryData>) => {
    const next = { ...resourcesVideoLibraryData, ...data };
    persist(CMS_KEYS.RESOURCES_VIDEO_LIBRARY, next, setResourcesVideoLibraryData);
  };
  const resetResourcesVideoLibrary = () => {
    persist(CMS_KEYS.RESOURCES_VIDEO_LIBRARY, defaultResourcesVideoLibraryData, setResourcesVideoLibraryData);
  };

  const updateResourcesFreeLearning = (data: Partial<CmsResourcesFreeLearningData>) => {
    const next = { ...resourcesFreeLearningData, ...data };
    persist(CMS_KEYS.RESOURCES_FREE_LEARNING, next, setResourcesFreeLearningData);
  };
  const resetResourcesFreeLearning = () => {
    persist(CMS_KEYS.RESOURCES_FREE_LEARNING, defaultResourcesFreeLearningData, setResourcesFreeLearningData);
  };

  const updateHerStoryFounder = (
    dataOrFn:
      | Partial<CmsHerStoryFounderData>
      | ((prev: CmsHerStoryFounderData) => CmsHerStoryFounderData)
  ) => {
    setHerStoryFounderData((prev) => {
      const next =
        typeof dataOrFn === 'function' ? dataOrFn(prev) : { ...prev, ...dataOrFn };
      idbSet(CMS_KEYS.HER_STORY_FOUNDER, next);
      try {
        localStorage.setItem(CMS_KEYS.HER_STORY_FOUNDER, JSON.stringify(next));
      } catch (e) {
        console.warn('localStorage quota exceeded for HER_STORY_FOUNDER; stored in IndexedDB instead.', e);
      }
      if (typeof BroadcastChannel !== 'undefined') {
        try {
          const ch = new BroadcastChannel(CHANNEL_NAME);
          ch.postMessage({ key: CMS_KEYS.HER_STORY_FOUNDER, val: next });
          ch.close();
        } catch {}
      }
      return next;
    });
  };
  const resetHerStoryFounder = () => {
    persist(CMS_KEYS.HER_STORY_FOUNDER, defaultHerStoryFounderData, setHerStoryFounderData);
  };

  const updateHerStoryFamilies = (
    dataOrFn:
      | Partial<CmsHerStoryFamiliesData>
      | ((prev: CmsHerStoryFamiliesData) => CmsHerStoryFamiliesData)
  ) => {
    setHerStoryFamiliesData((prev) => {
      const next =
        typeof dataOrFn === 'function' ? dataOrFn(prev) : { ...prev, ...dataOrFn };
      idbSet(CMS_KEYS.HER_STORY_FAMILIES, next);
      try {
        localStorage.setItem(CMS_KEYS.HER_STORY_FAMILIES, JSON.stringify(next));
      } catch (e) {
        console.warn('localStorage quota exceeded for HER_STORY_FAMILIES; stored in IndexedDB instead.', e);
      }
      if (typeof BroadcastChannel !== 'undefined') {
        try {
          const ch = new BroadcastChannel(CHANNEL_NAME);
          ch.postMessage({ key: CMS_KEYS.HER_STORY_FAMILIES, val: next });
          ch.close();
        } catch {}
      }
      return next;
    });
  };
  const resetHerStoryFamilies = () => {
    persist(CMS_KEYS.HER_STORY_FAMILIES, defaultHerStoryFamiliesData, setHerStoryFamiliesData);
  };

  const updatePrenatalFaq = (data: Partial<CmsPrenatalFaqData>) => {
    const next = { ...prenatalFaqData, ...data };
    persist(CMS_KEYS.PRENATAL_FAQ, next, setPrenatalFaqData);
  };
  const resetPrenatalFaq = () => {
    persist(CMS_KEYS.PRENATAL_FAQ, defaultPrenatalFaqData, setPrenatalFaqData);
  };

  const updateDoulaFaq = (data: Partial<CmsDoulaFaqData>) => {
    const next = { ...doulaFaqData, ...data };
    persist(CMS_KEYS.DOULA_FAQ, next, setDoulaFaqData);
  };
  const resetDoulaFaq = () => {
    persist(CMS_KEYS.DOULA_FAQ, defaultDoulaFaqData, setDoulaFaqData);
  };

  const updateInfantFaq = (data: Partial<CmsInfantFaqData>) => {
    const next = { ...infantFaqData, ...data };
    persist(CMS_KEYS.INFANT_FAQ, next, setInfantFaqData);
  };
  const resetInfantFaq = () => {
    persist(CMS_KEYS.INFANT_FAQ, defaultInfantFaqData, setInfantFaqData);
  };

  const updateComboPackages = (data: Partial<CmsComboPackagesData>) => {
    const next = { ...comboPackagesData, ...data };
    persist(CMS_KEYS.COMBO_PACKAGES, next, setComboPackagesData);
  };
  const resetComboPackages = () => {
    persist(CMS_KEYS.COMBO_PACKAGES, defaultComboPackagesData, setComboPackagesData);
  };

  const updateComboFaq = (data: Partial<CmsComboFaqData>) => {
    const next = { ...comboFaqData, ...data };
    persist(CMS_KEYS.COMBO_FAQ, next, setComboFaqData);
  };
  const resetComboFaq = () => {
    persist(CMS_KEYS.COMBO_FAQ, defaultComboFaqData, setComboFaqData);
  };

  const resetAllCmsToDefault = () => {
    resetShopByRoutine();
    resetServicesChooseStage();
    resetServicesExplore();
    resetServicesPopularWays();
    resetClassesExplore();
    resetClassesPopular();
    resetProductsCatalog();
    resetProductsFavourites();
    resetCareersLearnGrow();
    resetResourcesChooseStage();
    resetResourcesMostPopular();
    resetResourcesDigital();
    resetResourcesBundles();
    resetResourcesVideoLibrary();
    resetResourcesFreeLearning();
    resetHerStoryFounder();
    resetHerStoryFamilies();
    resetPrenatalFaq();
    resetDoulaFaq();
    resetInfantFaq();
    resetComboPackages();
    resetComboFaq();
  };

  return (
    <CmsDynamicContext.Provider
      value={{
        isHydrated,
        shopByRoutineData,
        updateShopByRoutine,
        resetShopByRoutine,
        servicesChooseStageData,
        updateServicesChooseStage,
        resetServicesChooseStage,
        servicesExploreData,
        updateServicesExplore,
        resetServicesExplore,
        servicesPopularWaysData,
        updateServicesPopularWays,
        resetServicesPopularWays,
        classesExploreData,
        updateClassesExplore,
        resetClassesExplore,
        classesPopularData,
        updateClassesPopular,
        resetClassesPopular,
        productsCatalogData,
        updateProductsCatalog,
        resetProductsCatalog,
        productsFavouritesData,
        updateProductsFavourites,
        resetProductsFavourites,
        careersLearnGrowData,
        updateCareersLearnGrow,
        resetCareersLearnGrow,
        resourcesChooseStageData,
        updateResourcesChooseStage,
        resetResourcesChooseStage,
        resourcesMostPopularData,
        updateResourcesMostPopular,
        resetResourcesMostPopular,
        resourcesDigitalData,
        updateResourcesDigital,
        resetResourcesDigital,
        resourcesBundlesData,
        updateResourcesBundles,
        resetResourcesBundles,
        resourcesVideoLibraryData,
        updateResourcesVideoLibrary,
        resetResourcesVideoLibrary,
        resourcesFreeLearningData,
        updateResourcesFreeLearning,
        resetResourcesFreeLearning,
        herStoryFounderData,
        updateHerStoryFounder,
        resetHerStoryFounder,
        herStoryFamiliesData,
        updateHerStoryFamilies,
        resetHerStoryFamilies,
        prenatalFaqData,
        updatePrenatalFaq,
        resetPrenatalFaq,
        doulaFaqData,
        updateDoulaFaq,
        resetDoulaFaq,
        infantFaqData,
        updateInfantFaq,
        resetInfantFaq,
        comboPackagesData,
        updateComboPackages,
        resetComboPackages,
        comboFaqData,
        updateComboFaq,
        resetComboFaq,
        resetAllCmsToDefault,
      }}
    >
      {children}
    </CmsDynamicContext.Provider>
  );
};

export const useCmsContent = () => {
  const ctx = useContext(CmsDynamicContext);
  if (!ctx) {
    throw new Error('useCmsContent must be used within a CmsDynamicProvider');
  }
  return ctx;
};
