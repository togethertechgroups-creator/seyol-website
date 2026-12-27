'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  CANONICAL_RESOURCE_BUNDLES,
  INDIVIDUAL_DIGITAL_RESOURCES,
  INDIVIDUAL_RESOURCE_BY_ID,
  PARENTHOOD_STAGE_DEFINITIONS,
  formatSgdPrice,
} from '../data/resourcesCatalog';

// =============================================================================
// STORAGE KEYS
// =============================================================================
const CMS_KEYS = {
  SHOP_BY_ROUTINE: 'seyol_cms_shop_by_routine_v4',
  SERVICES_CHOOSE_STAGE: 'seyol_cms_services_choose_stage_v3',
  SERVICES_EXPLORE: 'seyol_cms_services_explore_v3',
  SERVICES_POPULAR_WAYS: 'seyol_cms_services_popular_ways_v5',
  CLASSES_EXPLORE: 'seyol_cms_classes_explore_v3',
  CLASSES_POPULAR: 'seyol_cms_classes_popular_v3',
  PRODUCTS_CATALOG: 'seyol_cms_products_catalog_v3',
  PRODUCTS_FAVOURITES: 'seyol_cms_products_favourites_v3',
  SOOTHING_BABY_OIL_PAGE: 'seyol_cms_soothing_baby_oil_page_v1',
  NOURISHING_BABY_OIL_PAGE: 'seyol_cms_nourishing_baby_oil_page_v1',
  BATH_POWDER_PAGE: 'seyol_cms_bath_powder_page_v1',
  TUMMY_ROLL_ON_PAGE: 'seyol_cms_tummy_roll_on_page_v1',
  RESTORATIVE_MOTHER_OIL_PAGE: 'seyol_cms_restorative_mother_oil_page_v1',
  BATH_SACHET_PAGE: 'seyol_cms_bath_sachet_page_v1',
  PRASAVA_LEGIYAM_PAGE: 'seyol_cms_prasava_legiyam_page_v1',
  AYURVEDIC_KAJAL_PAGE: 'seyol_cms_ayurvedic_kajal_page_v1',
  SAMBIRANI_SET_PAGE: 'seyol_cms_sambirani_set_page_v1',
  CAREERS_LEARN_GROW: 'seyol_cms_careers_learn_grow_v2',
  RESOURCES_CHOOSE_STAGE: 'seyol_cms_resources_choose_stage_v4',
  RESOURCES_MOST_POPULAR: 'seyol_cms_resources_most_popular_v4',
  RESOURCES_DIGITAL: 'seyol_cms_resources_digital_v4',
  RESOURCES_BUNDLES: 'seyol_cms_resources_bundles_v4',
  RESOURCES_VIDEO_LIBRARY: 'seyol_cms_resources_video_library_v4',
  RESOURCES_FREE_LEARNING: 'seyol_cms_resources_free_learning_v4',
  HER_STORY_FOUNDER: 'seyol_cms_her_story_founder_v3',
  HER_STORY_FAMILIES: 'seyol_cms_her_story_families_v3',
  COMBO_PACKAGES: 'seyol_cms_combo_packages_v2',
  NANNY_PAGE: 'seyol_cms_nanny_page_v1',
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
  priceDisplay?: string;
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

export interface LactationFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsLactationFaqData {
  sectionTitle: string;
  faqs: LactationFaqItem[];
}

export interface ConsultationFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsConsultationFaqData {
  sectionTitle: string;
  faqs: ConsultationFaqItem[];
}

export interface CareerFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsCareerFaqData {
  sectionTitle: string;
  faqs: CareerFaqItem[];
}

export interface ResourcesFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsResourcesFaqData {
  sectionTitle: string;
  faqs: ResourcesFaqItem[];
}

export interface ClassesFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsClassesFaqData {
  sectionTitle: string;
  faqs: ClassesFaqItem[];
}

export interface ProductsFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface CmsProductsFaqData {
  sectionTitle: string;
  faqs: ProductsFaqItem[];
}

export interface ProductMediaSlide {
  id: string;
  type: 'image' | 'video';
  src: string;
  caption?: string;
}

export interface CmsSoothingOilPageData {
  mediaSlides: ProductMediaSlide[];
  faqTitle: string;
  faqs: ProductsFaqItem[];
}

export interface NannyFeatureCardItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'nanny' | 'license' | 'choice' | 'support';
}

export interface NannyCareItem {
  id: string;
  title: string;
  description: string;
}

export interface NannyPackageItem {
  id: string;
  name: string;
  included: string[];
  priceDisplay?: string;
  isPopular?: boolean;
}

export interface NannyJourneyStepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}

export interface NannyFaqItem {
  id: string;
  q: string;
  a: string;
}

export interface NannyRelatedCardItem {
  id: string;
  title: string;
  description: string;
  actionText: string;
  linkHref: string;
  imgSrc: string;
  imagePos?: string;
}

export interface CmsNannyPageData {
  hero: {
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    imageSrc: string;
  };
  featureCards: NannyFeatureCardItem[];
  careSection: {
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    items: NannyCareItem[];
  };
  rightForYou: {
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    introLabel: string;
    bullets: string[];
    ctaText: string;
    imageSrc: string;
  };
  packagesSection: {
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    packages: NannyPackageItem[];
  };
  journeySection: {
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    ctaText: string;
    steps: NannyJourneyStepItem[];
  };
  faqSection: {
    titlePrefix: string;
    titleHighlight: string;
    faqs: NannyFaqItem[];
  };
  relatedSection: {
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    cards: NannyRelatedCardItem[];
  };
  testimonialsSection: {
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
  };
  resourceSection: {
    titlePrefix: string;
    titleHighlight: string;
    subtitle: string;
    bundleTitle: string;
    bundleDescription: string;
    formTitle: string;
  };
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
      title: 'Baby’s Care Routine',
      badge: 'NEWBORN & INFANT CARE',
      description: 'Gentle everyday rituals designed for your baby’s delicate skin, safe bath-time comfort, and peaceful sleep.',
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
    {
      id: 'mother-recovery',
      title: 'Mother’s Postpartum Recovery',
      badge: 'SACRED 40-DAY CONFINEMENT',
      description: 'Time-honoured South Indian herbal therapies formulated to restore physical strength, relieve muscular aches, and nourish new mothers.',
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
          keyBenefit: 'Authentic Vethu Kuli Fomentation',
          categoryTag: 'Postnatal Bath',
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
          categoryTag: 'Mother Bodywork',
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
  sectionSubtitle:
    'Explore our range of classes designed to equip parents, families and caregivers with knowledge and skills for every stage of pregnancy and parenthood.',
  classes: [
    {
      id: 'class-baby-massage',
      slug: 'traditional-baby-massage-and-bath-workshop',
      title: 'Traditional Baby Massage & Bath Class',
      type: 'class',
      badge: 'TRADITIONAL CARE',
      whoItIsFor:
        'Expectant and new parents, family members and caregivers looking to learn traditional Indian baby massage and bathing techniques.',
      duration: '2 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        'Massage essentials, preparation and selection of oils',
        'Massage positioning and setup',
        'Step-by-step traditional full-body baby massage',
        'Different baby bathing methods and bath setups',
      ],
      image: '/images/training-infant-massage.jpg',
      pricing: 110,
      priceDisplay: 'From $110 Onwards',
      currency: 'SGD',
      priceNote: 'Couple Pass',
      stages: ['newborn', 'postpartum', 'pregnancy'],
    },
    {
      id: 'class-newborn-care',
      slug: 'newborn-care-essentials-for-modern-parents',
      title: 'Newborn Care Class for New Parents',
      type: 'class',
      badge: 'PARENTING ESSENTIALS',
      whoItIsFor:
        "Expectant and new parents looking to develop hands-on skills and confidence in managing their newborn's everyday care.",
      duration: '2 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        'Preparing for the first days at home and establishing daily routines',
        'Newborn handling, umbilical cord care, hygiene, diapering and swaddling',
        'Feeding essentials, understanding cries and soothing techniques',
        'Common newborn concerns and traditional Indian baby care practices',
      ],
      image: '/images/training-newborn-care.jpg',
      pricing: 110,
      priceDisplay: 'From $110 Onwards',
      currency: 'SGD',
      priceNote: 'Couple Pass',
      stages: ['pregnancy', 'newborn'],
    },
    {
      id: 'class-birth-prep',
      slug: 'preparing-for-birth-with-seyol',
      title: 'Birth Preparation Class',
      type: 'class',
      badge: 'LABOUR & CHILDBIRTH',
      whoItIsFor:
        'Expectant mothers and their birth partners looking to prepare physically, mentally and practically for labour and childbirth.',
      duration: '4 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        'Understanding labour, childbirth and the stages of birth',
        'Birth options, medical procedures and informed decision-making',
        'Labour pain management and birth partner preparation',
        'Placenta delivery, delayed cord clamping, the Golden Hour and immediate mother and newborn care',
      ],
      image: '/images/training-maternity-support.jpg',
      pricing: 180,
      priceDisplay: 'From $180 Onwards',
      currency: 'SGD',
      priceNote: 'Couple Pass',
      stages: ['pregnancy', 'birth'],
    },
    {
      id: 'class-postpartum-prep',
      slug: 'postpartum-and-confinement-preparation',
      title: 'Postpartum & Confinement Preparation Class',
      type: 'class',
      badge: 'POSTPARTUM CARE',
      whoItIsFor:
        'Expectant and new mothers looking to understand postpartum recovery, traditional Indian confinement practices and maternal care routines.',
      duration: '2 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        'Traditional Ayurvedic postpartum massage and herbal bathing practices',
        'Abdominal binding techniques for back support and comfort',
        'Postpartum clothing, sanitary pad selection and personal hygiene',
        'Maternal well-being and prevention of common illnesses during confinement',
      ],
      image: '/images/preparing-postpartum.jpg',
      pricing: 110,
      priceDisplay: 'From $110 Onwards',
      currency: 'SGD',
      priceNote: 'Couple Pass',
      stages: ['pregnancy', 'postpartum'],
    },
    {
      id: 'class-breastfeeding',
      slug: 'breastfeeding-and-bottle-feeding-basics',
      title: 'Breastfeeding & Bottle Feeding Class',
      type: 'class',
      badge: 'FEEDING',
      whoItIsFor:
        'Expectant and new parents looking to understand different feeding methods and establish a feeding routine that works for their family.',
      duration: '2 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        'Understanding lactation and breastfeeding techniques',
        'Bottle feeding techniques and formula feeding essentials',
        'Breastmilk expression, pumping, storage and handling',
        "Monitoring your baby's feeding intake and diaper output",
      ],
      image: '/images/preparing-for-baby.jpg',
      pricing: 110,
      priceDisplay: 'From $110 Onwards',
      currency: 'SGD',
      priceNote: 'Couple Pass',
      stages: ['pregnancy', 'newborn', 'postpartum'],
    },
    {
      id: 'class-prenatal-movement',
      slug: 'prenatal-movement-and-pelvic-comfort',
      title: 'Prenatal Movement & Comfort Class',
      type: 'class',
      badge: 'MOVEMENT & COMFORT',
      whoItIsFor:
        'Expectant mothers looking to stay active, manage pregnancy discomforts and improve their physical well-being through movement.',
      duration: '1 Hour',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        'Prenatal exercises, gentle stretching and birth ball techniques',
        'Breathing, relaxation and everyday movement routines',
        'Managing pregnancy discomforts, improving circulation and reducing swelling',
        'Prenatal massage, self-massage and movement precautions',
      ],
      image: '/images/during-pregnancy.jpg',
      pricing: 80,
      priceDisplay: 'From $80 Onwards',
      currency: 'SGD',
      priceNote: 'Per Participant',
      stages: ['pregnancy'],
    },
    {
      id: 'class-nutrition',
      slug: 'pregnancy-to-postpartum-traditional-nourishment',
      title: 'Pregnancy & Postpartum Nutrition Class',
      type: 'class',
      badge: 'NUTRITION',
      whoItIsFor:
        'Expectant mothers, new mothers and family members looking to understand nutritional needs during pregnancy and postpartum recovery.',
      duration: '2 Hours',
      mode: 'Online',
      modeShort: 'Online',
      highlights: [
        'Pregnancy nutrition, essential nutrients and dietary requirements',
        'Nutrition for postpartum recovery and breastfeeding',
        'Traditional Indian confinement foods, herbs and spices',
        'Meal planning, hydration and confinement food preparation',
      ],
      image: '/images/sey-ingredients.jpg',
      pricing: 110,
      priceDisplay: '$110',
      currency: 'SGD',
      priceNote: 'Per Household',
      stages: ['pregnancy', 'postpartum'],
    },
    {
      id: 'class-family-helper',
      slug: 'partner-and-family-preparation-for-baby',
      title: 'Family & Helper Newborn Care Class',
      type: 'class',
      badge: 'CAREGIVER TRAINING',
      whoItIsFor:
        'Family members, grandparents and domestic helpers preparing to support or currently supporting a mother and her baby.',
      duration: '2 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        "Supporting the mother's physical and emotional well-being during the first 40 days",
        'Sharing newborn care, household and night-time responsibilities',
        'Organising baby essentials, maintaining hygiene and daily care reporting',
        'Respecting parental preferences, personal boundaries and caregiver well-being',
      ],
      image: '/images/learning-family.jpg',
      pricing: 110,
      priceDisplay: 'From $110 Onwards',
      currency: 'SGD',
      priceNote: 'Up to 3 Learners',
      stages: ['pregnancy', 'birth', 'postpartum', 'newborn'],
    },
    {
      id: 'package-birth-newborn-postpartum',
      slug: 'birth-newborn-care-and-postpartum-preparation-package',
      title: 'Birth, Newborn Care & Postpartum Preparation Package',
      type: 'package',
      badge: 'Foundation Bundle',
      whoItIsFor:
        'Expectant couples seeking end-to-end guidance from labour preparation through early postpartum recovery and newborn care.',
      duration: '8 Hours (3 Classes)',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        'Includes 3 Core Classes: Birth Preparation, Newborn Care & Postpartum Prep',
        'Understanding labour, birth options and partner preparation',
        'Newborn handling, soothing, swaddling and everyday routines',
        'Postpartum recovery roadmap, abdominal binding and confinement care',
      ],
      image: '/images/sleeping-newborn-heritage.jpg',
      pricing: 340,
      priceDisplay: 'From $340 Onwards',
      currency: 'SGD',
      priceNote: 'Couple Pass',
      stages: ['pregnancy', 'birth', 'postpartum', 'newborn'],
    },
    {
      id: 'package-premium-holistic',
      slug: 'premium-birth-newborn-care-and-postpartum-nutrition-package',
      title: 'Premium Birth, Newborn Care & Postpartum Nutrition Package',
      type: 'package',
      badge: 'All-Inclusive Pass',
      whoItIsFor:
        'Families desiring complete holistic preparation covering birth readiness, newborn care, maternal confinement, and restorative nutrition.',
      duration: '10 Hours (4 Classes)',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        'All-inclusive 4 Classes: Birth, Newborn, Postpartum & Nutrition',
        'Full birth preparation & practical newborn care training',
        'Postpartum recovery & confinement meal planning guide',
        'Comprehensive preparation across pregnancy to early motherhood',
      ],
      image: '/images/mum-wellness-bundle.jpg',
      pricing: 420,
      priceDisplay: 'From $420 Onwards',
      currency: 'SGD',
      priceNote: 'Couple Pass',
      stages: ['pregnancy', 'birth', 'postpartum', 'newborn'],
    },
    {
      id: 'package-newborn-massage-bath-feeding',
      slug: 'newborn-care-massage-bath-and-feeding-class-package',
      title: 'Newborn Care, Massage, Bath & Feeding Class Package',
      type: 'package',
      badge: 'Newborn Suite',
      whoItIsFor:
        'New parents focused entirely on practical, hands-on day-to-day newborn care, bathing routines, soothing massage, and feeding.',
      duration: '6 Hours (3 Classes)',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      highlights: [
        '3 Practical Classes: Infant Massage & Bath, Newborn Care, and Feeding',
        'Traditional full-body baby massage & safe bathing setups',
        'Lactation, breastfeeding, pumping and bottle feeding routines',
        'Confidence in daily newborn handling and calming techniques',
      ],
      image: '/images/baby-massage-bundle.jpg',
      pricing: 290,
      priceDisplay: 'From $290 Onwards',
      currency: 'SGD',
      priceNote: 'Couple Pass',
      stages: ['pregnancy', 'newborn', 'postpartum'],
    },
  ],
};

export const defaultClassesPopularData: CmsClassesPopularData = {
  sectionTitle: 'Start With',
  sectionSubtitle:
    'Explore our most popular classes, frequently chosen by expectant and new parents to prepare for their parenthood journey.',
  classes: [
    {
      id: 'baby-massage',
      slug: 'traditional-baby-massage-and-bath-workshop',
      title: 'Traditional Baby Massage & Bath Class',
      tagline:
        "There's something special about being able to massage and bathe your own baby. Learn the traditional techniques passed down through generations and make them part of your baby's daily routine.",
      whoItIsFor:
        'Expectant and new parents, family members and caregivers looking to learn traditional Indian baby massage and bathing techniques.',
      image: '/images/training-infant-massage.jpg',
      duration: '2 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      pricing: 110,
      priceNote: 'TRADITIONAL CARE',
      rating: '',
      graduatesCount: '',
      highlights: [
        'Massage essentials, preparation and selection of oils',
        'Massage positioning and setup',
        'Step-by-step traditional full-body baby massage',
        'Different baby bathing methods and bath setups',
      ],
    },
    {
      id: 'birth-prep',
      slug: 'preparing-for-birth-with-seyol',
      title: 'Birth Preparation Class',
      tagline:
        'You may not be able to predict how your birth will unfold, but you and your partner can walk into the experience feeling informed, prepared and empowered.',
      whoItIsFor:
        'Expectant mothers and their birth partners looking to prepare physically, mentally and practically for labour and childbirth.',
      image: '/images/training-maternity-support.jpg',
      duration: '4 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      pricing: 180,
      priceNote: 'LABOUR & CHILDBIRTH',
      rating: '',
      graduatesCount: '',
      highlights: [
        'Understanding labour, childbirth and the stages of birth',
        'Birth options, medical procedures and informed decision-making',
        'Labour pain management and birth partner preparation',
        'Placenta delivery, delayed cord clamping, the Golden Hour and immediate mother and newborn care',
      ],
    },
    {
      id: 'newborn-care',
      slug: 'newborn-care-essentials-for-modern-parents',
      title: 'Newborn Care Class for New Parents',
      tagline:
        "Your baby doesn't come with an instruction manual. Get a head start on parenthood by learning the skills you'll need from day one.",
      whoItIsFor:
        "Expectant and new parents looking to develop hands-on skills and confidence in managing their newborn's everyday care.",
      image: '/images/training-newborn-care.jpg',
      duration: '2 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      pricing: 110,
      priceNote: 'PARENTING ESSENTIALS',
      rating: '',
      graduatesCount: '',
      highlights: [
        'Preparing for the first days at home and establishing daily routines',
        'Newborn handling, umbilical cord care, hygiene, diapering and swaddling',
        'Feeding essentials, understanding cries and soothing techniques',
        'Common newborn concerns and traditional Indian baby care practices',
      ],
    },
    {
      id: 'feeding-class',
      slug: 'breastfeeding-and-bottle-feeding-basics',
      title: 'Breastfeeding & Bottle Feeding Class',
      tagline:
        'Breastfeeding, pumping or bottle feeding? Take the guesswork out of feeding by understanding your options and discovering what works best for you and your baby.',
      whoItIsFor:
        'Expectant and new parents looking to understand different feeding methods and establish a feeding routine that works for their family.',
      image: '/images/preparing-for-baby.jpg',
      duration: '2 Hours',
      mode: 'In-Person & Online',
      modeShort: 'In-Person & Online',
      pricing: 110,
      priceNote: 'FEEDING',
      rating: '',
      graduatesCount: '',
      highlights: [
        'Understanding lactation and breastfeeding techniques',
        'Bottle feeding techniques and formula feeding essentials',
        'Breastmilk expression, pumping, storage and handling',
        "Monitoring your baby's feeding intake and diaper output",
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
  sectionSubtitle: 'Discover our most beloved mother and baby care essentials.',
  products: [
    {
      id: 'product-soothing-baby-oil',
      title: 'Soothing Baby Massage Oil',
      badge: 'BESTSELLER',
      volume: '200 ml',
      price: 21,
      displayPrice: 'S$21.00',
      rating: 4.9,
      reviewCount: 342,
      shortBenefit: 'Coconut oil-based massage oil for everyday skin moisturisation and softness.',
      image: '/images/soothing-baby-massage-oil.png',
      link: '/products/soothing-baby-massage-oil',
    },
    {
      id: 'product-tummy-roll-on',
      title: 'Tummy Comfort Roll-On',
      badge: 'HERO PRODUCT',
      volume: '20 ml',
      price: 18,
      displayPrice: 'S$18.00',
      rating: 4.8,
      reviewCount: 289,
      shortBenefit: 'Coconut oil-based herbal roll-on for tummy comfort and colic relief.',
      image: '/images/product-bedtime.jpg',
      link: '/products/colic-relief-tummy-roll-on',
    },
    {
      id: 'product-restorative-oil',
      title: 'Restorative Mother Massage Oil',
      badge: 'HERO PRODUCT',
      volume: '200 ml',
      price: 41,
      displayPrice: 'S$41.00',
      rating: 4.8,
      reviewCount: 318,
      shortBenefit: 'Coconut and almond oil blend for skin nourishment and massage relaxation.',
      image: '/images/product-mom.jpg',
      link: '/products/restorative-mother-postpartum-massage-oil',
    },
    {
      id: 'product-bath-sachet',
      title: 'Rejuvenating Herbal Bath Sachet',
      badge: 'NEW LAUNCH',
      volume: '15 sachets',
      price: 45,
      displayPrice: 'S$45.00',
      rating: 4.7,
      reviewCount: 183,
      shortBenefit: 'Herbal and floral blend for refreshing baths and postpartum rejuvenation.',
      image: '/images/routine-bath.jpg',
      link: '/products/warming-mother-herbal-bath-sachet-vethu-kuli',
    },
  ],
};

export const defaultProductsFaqData: CmsProductsFaqData = {
  sectionTitle: 'Questions Before You Buy?',
  faqs: [
    {
      id: 'choose-right-product',
      q: 'How do I choose the right product?',
      a: 'Start by identifying your family’s current stage and immediate needs. We formulate targeted botanical routines: Baby Massage Oils for deeper sleep and muscle development, Gentle Bath Powders for sensitive skin cleansing, Colic & Tummy Roll-Ons for natural digestion and wind relief, and Restorative Oils for maternal postpartum recovery. If you need personal guidance, explore our "Shop by Routine" section or use our interactive routine builder above.',
    },
    {
      id: 'use-and-store',
      q: 'How should I use and store products?',
      a: 'All SEY by SEYOL formulations are 100% natural, cold-pressed, and crafted according to classical Ayurvedic oil-curing methods without synthetic preservatives. Store in a cool, dry place away from direct sunlight. Keep caps securely fastened after each use. For maximum botanical vitality, use within 12 months of opening. A 24-hour patch test on the inner forearm is always recommended before full initial use on sensitive infant skin.',
    },
    {
      id: 'shipping-returns',
      q: 'What are the shipping and return policies?',
      a: 'Orders are packaged with care and dispatched within 24 to 48 business hours. We deliver across Singapore and pan-India in 2–4 business days. Due to strict hygiene and clinical safety regulations for certified topical infant care and postpartum oils, we cannot accept returns once the tamper-evident seal is opened. If your package arrives damaged, reach out within 48 hours for an immediate, hassle-free replacement.',
    },
    {
      id: 'infant-safety',
      q: 'Are SEY formulations safe for newborns and sensitive skin?',
      a: 'Yes. Our baby massage oils and bath powders are formulated with zero mineral oil, zero liquid paraffin, zero artificial dyes, and zero synthetic fragrances. They are dermatologically tested, certified by AYUSH, and made with 100% edible-grade botanical ingredients, ensuring complete safety even if a baby touches their mouth after massage.',
    },
    {
      id: 'colic-difference',
      q: 'How does SEY Colic Roll-On differ from raw kitchen remedies?',
      a: 'Raw kitchen asafoetida (hing) mixed with water can be abrasive, unpredictable in concentration, and prone to staining clothing. SEY Colic Roll-On blends therapeutic steam-distilled Asafoetida, Bishop’s Weed (Ajwain), and sweet fennel in cold-pressed virgin coconut oil at precise infant-safe dilutions, delivered via a mess-free cooling stainless steel roller.',
    },
    {
      id: 'c-section-safety',
      q: 'Can the Restorative Mother Oil be used after a Caesarean (C-section) delivery?',
      a: 'Yes. Restorative Mother Massage Oil can be used gently on the neck, shoulders, back, and legs right after birth to relieve nursing tension. For the abdominal area following a C-section, wait until your obstetrician confirms that the incision has completely healed and closed (typically 4–6 weeks) before applying directly.',
    },
  ],
};

export const defaultSoothingOilPageData: CmsSoothingOilPageData = {
  mediaSlides: [
    {
      id: 'soothing-slide-1',
      type: 'image',
      src: '/images/soothing-baby-massage-oil.png',
      caption: 'Soothing Baby Massage Oil (200 ml)',
    },
    {
      id: 'soothing-slide-2',
      type: 'image',
      src: '/images/ingredients/virgin-coconut-oil.jpg',
      caption: 'Coconut oil base',
    },
    {
      id: 'soothing-slide-3',
      type: 'image',
      src: '/images/training-infant-massage.jpg',
      caption: 'Traditional baby massage routine',
    },
  ],
  faqTitle: 'Quick Answers Before You Buy',
  faqs: [
    {
      id: 'soothing-faq-1',
      q: 'Can I use this oil every day?',
      a: "Yes, it can be incorporated into your baby's daily massage routine if their skin tolerates coconut oil well.",
    },
    {
      id: 'soothing-faq-2',
      q: 'Can I warm the oil before applying it?',
      a: 'Yes, gently warm the oil using a warm water bath and check the temperature before application.',
    },
    {
      id: 'soothing-faq-3',
      q: 'Should I apply the oil before or after bathing?',
      a: 'We recommend using the oil before bathing as part of the traditional Indian baby massage and bath routine.',
    },
  ],
};

export const defaultNourishingOilPageData: CmsSoothingOilPageData = {
  mediaSlides: [
    {
      id: 'nourishing-slide-1',
      type: 'image',
      src: '/images/product-massage.jpg',
      caption: 'Nourishing Baby Massage Oil (200 ml)',
    },
    {
      id: 'nourishing-slide-2',
      type: 'image',
      src: '/images/ingredients/sweet-almond-oil.jpg',
      caption: 'Almond oil base',
    },
    {
      id: 'nourishing-slide-3',
      type: 'image',
      src: '/images/training-infant-massage.jpg',
      caption: 'Traditional baby massage routine',
    },
  ],
  faqTitle: 'Quick Answers Before You Buy',
  faqs: [
    {
      id: 'nourishing-faq-1',
      q: 'Can I use this oil every day?',
      a: "Yes, it can be incorporated into your baby's daily massage routine if their skin tolerates coconut oil well.",
    },
    {
      id: 'nourishing-faq-2',
      q: 'Can I warm the oil before applying it?',
      a: 'Yes, gently warm the oil using a warm water bath and check the temperature before application.',
    },
    {
      id: 'nourishing-faq-3',
      q: 'Should I apply the oil before or after bathing?',
      a: 'We recommend using the oil before bathing as part of the traditional Indian baby massage and bath routine.',
    },
  ],
};

export const defaultBathPowderPageData: CmsSoothingOilPageData = {
  mediaSlides: [
    {
      id: 'bath-powder-slide-1',
      type: 'image',
      src: '/images/product-bath.jpg',
      caption: 'Gentle Baby Bath Powder (250g)',
    },
    {
      id: 'bath-powder-slide-2',
      type: 'image',
      src: '/images/routine-bath.jpg',
      caption: 'Traditional bath routine',
    },
    {
      id: 'bath-powder-slide-3',
      type: 'image',
      src: '/images/training-baby-bathing.jpg',
      caption: 'Gentle baby bath',
    },
  ],
  faqTitle: 'Quick Answers Before You Buy',
  faqs: [
    {
      id: 'bath-faq-1',
      q: 'Can I use this bath powder instead of baby soap?',
      a: "Yes, it is designed as a soap-free alternative for cleansing your baby's skin.",
    },
    {
      id: 'bath-faq-2',
      q: 'Can I use the bath powder after an oil massage?',
      a: 'Yes, it helps cleanse the skin and remove excess oil after a massage.',
    },
    {
      id: 'bath-faq-3',
      q: 'Can I prepare the paste in advance?',
      a: 'We recommend preparing a fresh paste before each bath.',
    },
  ],
};

export const defaultTummyRollOnPageData: CmsSoothingOilPageData = {
  mediaSlides: [
    {
      id: 'tummy-slide-1',
      type: 'image',
      src: '/images/product-bedtime.jpg',
      caption: 'Tummy Comfort Roll-On (20 ml)',
    },
    {
      id: 'tummy-slide-2',
      type: 'image',
      src: '/images/ingredients/virgin-coconut-oil.jpg',
      caption: 'Coconut oil herbal blend',
    },
    {
      id: 'tummy-slide-3',
      type: 'image',
      src: '/images/baby-care-essentials.jpg',
      caption: 'Gentle tummy comfort routine',
    },
  ],
  faqTitle: 'Quick Answers Before You Buy',
  faqs: [
    {
      id: 'tummy-faq-1',
      q: 'Does the roll-on need to be warmed before use?',
      a: 'No, the roll-on format is designed for direct external application.',
    },
    {
      id: 'tummy-faq-2',
      q: 'Can the roll-on be taken orally?',
      a: 'No, it is intended for external use only.',
    },
    {
      id: 'tummy-faq-3',
      q: 'Is the Tummy Comfort Roll-On suitable for newborns?',
      a: 'Yes, it can be used from 3 weeks onwards.',
    },
  ],
};

export const defaultRestorativeOilPageData: CmsSoothingOilPageData = {
  mediaSlides: [
    {
      id: 'restorative-slide-1',
      type: 'image',
      src: '/images/product-mom.jpg',
      caption: 'Restorative Mother Massage Oil (200 ml)',
    },
    {
      id: 'restorative-slide-2',
      type: 'image',
      src: '/images/routine-mom.jpg',
      caption: 'Postpartum relaxation massage',
    },
    {
      id: 'restorative-slide-3',
      type: 'image',
      src: '/images/sey-mother-care.jpg',
      caption: 'Traditional maternal care',
    },
  ],
  faqTitle: 'Quick Answers Before You Buy',
  faqs: [
    {
      id: 'restorative-faq-1',
      q: 'Can I use this oil during confinement?',
      a: 'Yes, it is designed to complement traditional postpartum massage and confinement care routines.',
    },
    {
      id: 'restorative-faq-2',
      q: 'Can I warm the oil before massage?',
      a: 'Yes, the oil can be warmed using a warm water bath before application.',
    },
    {
      id: 'restorative-faq-3',
      q: 'Should I use the oil before or after bathing?',
      a: 'We recommend using the oil before bathing as part of your body massage routine.',
    },
  ],
};

export const defaultBathSachetPageData: CmsSoothingOilPageData = {
  mediaSlides: [
    {
      id: 'sachet-slide-1',
      type: 'image',
      src: '/images/routine-bath.jpg',
      caption: 'Rejuvenating Herbal Bath Sachet (15 Sachets)',
    },
    {
      id: 'sachet-slide-2',
      type: 'image',
      src: '/images/bundle-bath.jpg',
      caption: 'Herbal and floral bath blend',
    },
    {
      id: 'sachet-slide-3',
      type: 'image',
      src: '/images/preparing-postpartum.jpg',
      caption: 'Postpartum bathing routine',
    },
  ],
  faqTitle: 'Quick Answers Before You Buy',
  faqs: [
    {
      id: 'sachet-faq-1',
      q: 'Can I use the herbal bath sachet during confinement?',
      a: 'Yes, it is designed to complement postpartum bathing and maternal self-care routines.',
    },
    {
      id: 'sachet-faq-2',
      q: 'Do I need to boil the herbal bath sachet?',
      a: 'You can either steep the sachet in hot water for 30–40 minutes or boil it for 5 minutes.',
    },
    {
      id: 'sachet-faq-3',
      q: 'Do I need to cut open the sachet?',
      a: 'No, simply remove the sachet from its protective pouch and place it directly into the water.',
    },
  ],
};

export const defaultPrasavaLegiyamPageData: CmsSoothingOilPageData = {
  mediaSlides: [
    {
      id: 'legiyam-slide-1',
      type: 'image',
      src: '/images/sey-ingredients.jpg',
      caption: 'Traditional Prasava Legiyam (250 g)',
    },
    {
      id: 'legiyam-slide-2',
      type: 'image',
      src: '/images/routine-morning.jpg',
      caption: 'Postpartum digestive & maternal wellness',
    },
    {
      id: 'legiyam-slide-3',
      type: 'image',
      src: '/images/preparing-postpartum.jpg',
      caption: 'Confinement recovery care',
    },
  ],
  faqTitle: 'Quick Answers Before You Buy',
  faqs: [
    {
      id: 'legiyam-faq-1',
      q: 'What is Prasava Legiyam?',
      a: 'Prasava Legiyam is an Indian herbal preparation made from a blend of selected herbs and spices, prepared into a paste for postpartum care.',
    },
    {
      id: 'legiyam-faq-2',
      q: 'Do I need to mix the Legiyam with water or milk?',
      a: 'No, it comes in a prepared paste form and does not require any additional preparation.',
    },
    {
      id: 'legiyam-faq-3',
      q: 'When is the recommended time to consume Prasava Legiyam?',
      a: 'The intended serving time is in the afternoon after lunch.',
    },
  ],
};

export const defaultAyurvedicKajalPageData: CmsSoothingOilPageData = {
  mediaSlides: [
    {
      id: 'kajal-slide-1',
      type: 'image',
      src: '/images/product-baby-care.jpg',
      caption: 'Ayurvedic Baby Kajal (8 g)',
    },
    {
      id: 'kajal-slide-2',
      type: 'image',
      src: '/images/baby-care-essentials.jpg',
      caption: 'Post-bath baby care routine',
    },
    {
      id: 'kajal-slide-3',
      type: 'image',
      src: '/images/training-baby-dressing.jpg',
      caption: 'Traditional newborn care',
    },
  ],
  faqTitle: 'Quick Answers Before You Buy',
  faqs: [
    {
      id: 'kajal-faq-1',
      q: 'What is the purpose of applying kajal to the forehead?',
      a: 'Applying a black dot to the forehead is an Indian cultural practice symbolising protection from the evil eye.',
    },
    {
      id: 'kajal-faq-2',
      q: 'When is the kajal intended to be applied?',
      a: 'It is intended to complement the post-bath care routine.',
    },
    {
      id: 'kajal-faq-3',
      q: 'Can I apply the kajal around the eyes?',
      a: 'No, this product is intended for forehead application only.',
    },
  ],
};

export const defaultSambiraniPageData: CmsSoothingOilPageData = {
  mediaSlides: [
    {
      id: 'sambirani-slide-1',
      type: 'image',
      src: '/images/routine-bedtime.jpg',
      caption: 'Traditional Sambirani Care Set',
    },
    {
      id: 'sambirani-slide-2',
      type: 'image',
      src: '/images/bundle-bedtime.jpg',
      caption: 'Complete Sambirani set',
    },
    {
      id: 'sambirani-slide-3',
      type: 'image',
      src: '/images/routine-bath.jpg',
      caption: 'Post-bath aromatic care ritual',
    },
  ],
  faqTitle: 'Quick Answers Before You Buy',
  faqs: [
    {
      id: 'sambirani-faq-1',
      q: 'Do I need to purchase a Sambirani holder separately?',
      a: 'No, the holder is included in the complete set.',
    },
    {
      id: 'sambirani-faq-2',
      q: 'Can I reuse the Sambirani holder?',
      a: 'Yes, the holder can be cleaned and reused once it has completely cooled.',
    },
  ],
};

export const defaultCareersLearnGrowData: CmsCareersLearnGrowData = {
  heroTitle: 'Learn with SEYOL. Grow with SEYOL.',
  heroSubtitle: 'Build practical skills in traditional Indian mother and baby care through SEYOL’s in-house training and assessment pathways, with opportunities to develop your experience and explore future care roles with SEYOL.',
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
  sectionSubtitle:
    'From preparing for pregnancy to caring for your little one, discover helpful resources to guide you through every stage of your parenthood journey.',
  stages: PARENTHOOD_STAGE_DEFINITIONS.map((stage) => ({
    id: stage.id,
    title: stage.title,
    subtitle: stage.subtitle,
    image: stage.image,
    resources: stage.resourceIds.map((rid) => {
      const rec = INDIVIDUAL_RESOURCE_BY_ID[rid];
      return {
        title: rec?.title || rid,
        type: 'Guide',
      };
    }),
  })),
};

export const defaultResourcesMostPopularData: CmsResourcesMostPopularData = {
  sectionTitle: 'Most Popular Resources',
  sectionSubtitle:
    'Discover our most popular guides, checklists and toolkits, created to make pregnancy and early parenthood a little easier.',
  resources: [
    {
      id: CANONICAL_RESOURCE_BUNDLES[0].id,
      title: CANONICAL_RESOURCE_BUNDLES[0].title,
      badge: 'Most Downloaded',
      badgeType: 'maroon',
      category: 'Bundle',
      description: CANONICAL_RESOURCE_BUNDLES[0].description,
      price: formatSgdPrice(CANONICAL_RESOURCE_BUNDLES[0].price),
      image: CANONICAL_RESOURCE_BUNDLES[0].image,
      actionText: 'Add to Cart',
      link: '#resource-bundles',
      filterCategory: 'most-downloaded',
      inclusions: CANONICAL_RESOURCE_BUNDLES[0].includedTitles,
    },
    {
      id: CANONICAL_RESOURCE_BUNDLES[1].id,
      title: CANONICAL_RESOURCE_BUNDLES[1].title,
      badge: 'Parent Favourite',
      badgeType: 'gold',
      category: 'Bundle',
      description: CANONICAL_RESOURCE_BUNDLES[1].description,
      price: formatSgdPrice(CANONICAL_RESOURCE_BUNDLES[1].price),
      image: CANONICAL_RESOURCE_BUNDLES[1].image,
      actionText: 'Add to Cart',
      link: '#resource-bundles',
      filterCategory: 'parent-favourite',
      inclusions: CANONICAL_RESOURCE_BUNDLES[1].includedTitles,
    },
    {
      id: CANONICAL_RESOURCE_BUNDLES[2].id,
      title: CANONICAL_RESOURCE_BUNDLES[2].title,
      badgeType: 'maroon',
      category: 'Bundle',
      description: CANONICAL_RESOURCE_BUNDLES[2].description,
      price: formatSgdPrice(CANONICAL_RESOURCE_BUNDLES[2].price),
      image: CANONICAL_RESOURCE_BUNDLES[2].image,
      actionText: 'Add to Cart',
      link: '#resource-bundles',
      filterCategory: 'bundles',
      inclusions: CANONICAL_RESOURCE_BUNDLES[2].includedTitles,
    },
    {
      id: CANONICAL_RESOURCE_BUNDLES[3].id,
      title: CANONICAL_RESOURCE_BUNDLES[3].title,
      badgeType: 'dark',
      category: 'Bundle',
      description: CANONICAL_RESOURCE_BUNDLES[3].description,
      price: formatSgdPrice(CANONICAL_RESOURCE_BUNDLES[3].price),
      image: CANONICAL_RESOURCE_BUNDLES[3].image,
      actionText: 'Add to Cart',
      link: '#resource-bundles',
      filterCategory: 'bundles',
      inclusions: CANONICAL_RESOURCE_BUNDLES[3].includedTitles,
    },
    {
      id: CANONICAL_RESOURCE_BUNDLES[4].id,
      title: CANONICAL_RESOURCE_BUNDLES[4].title,
      badgeType: 'maroon',
      category: 'Bundle',
      description: CANONICAL_RESOURCE_BUNDLES[4].description,
      price: formatSgdPrice(CANONICAL_RESOURCE_BUNDLES[4].price),
      image: CANONICAL_RESOURCE_BUNDLES[4].image,
      actionText: 'Add to Cart',
      link: '#resource-bundles',
      filterCategory: 'bundles',
      inclusions: CANONICAL_RESOURCE_BUNDLES[4].includedTitles,
    },
    {
      id: 'res-baby-cry-soothing-techniques',
      title: 'Baby Cry & Soothing Techniques Chart',
      badgeType: 'gold',
      category: 'Individual Guide',
      description: "Understand your baby's different cries and ways to soothe them.",
      price: formatSgdPrice(
        INDIVIDUAL_RESOURCE_BY_ID['res-baby-cry-soothing-techniques']?.price ?? 3.9,
      ),
      image:
        INDIVIDUAL_RESOURCE_BY_ID['res-baby-cry-soothing-techniques']?.image ||
        '/images/newborn-handling.jpg',
      actionText: 'Add to Cart',
      link: '#shop-digital-resources',
      filterCategory: 'all',
      inclusions: [],
    },
  ],
};

export const defaultResourcesDigitalData: CmsResourcesDigitalData = {
  sectionTitle: 'Shop SEYOL Digital Resources',
  sectionSubtitle:
    'Explore our collection of downloadable guides, illustrated charts, checklists and resource bundles for every stage of pregnancy and parenthood.',
  resources: INDIVIDUAL_DIGITAL_RESOURCES.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.stageIds[0] || 'Digital Resource',
    whoItIsFor: item.description,
    image: item.image,
    price: item.price,
    priceFormatted: formatSgdPrice(item.price),
    isFree: item.price <= 0,
    items: [],
  })),
};

export const defaultResourcesBundlesData: CmsResourcesBundlesData = {
  sectionTitle: 'Resource Bundles',
  sectionSubtitle:
    'Learn more for less with our specially curated collections of guides, checklists and practical tools for every stage of parenthood.',
  bundles: CANONICAL_RESOURCE_BUNDLES.map((bdl, idx) => ({
    id: idx + 1,
    category: 'Bundle',
    categoryKicker: 'RESOURCE BUNDLE',
    title: bdl.title,
    description: bdl.description,
    price: formatSgdPrice(bdl.price),
    numericPrice: bdl.price,
    oldPrice: '',
    image: bdl.image,
    tag: bdl.badge || '',
    resources: bdl.includedTitles,
  })),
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
      subtitle:
        'Founder of SEYOL | Mother of Four | Certified Birth & Postpartum Doula | Certified Childbirth Educator',
      description:
        "Before SEYOL, I was a mother of four working in scientific research. Like many mothers, much of what I knew about caring for my children came from personal experience, learning through trial and error.\n\nMy journey into mother and baby care began when a close friend asked me to teach her daughter how to bathe her newborn. It made me realise how many new mothers needed someone to guide them through the early days of motherhood.\n\nOne family led to another, and through word-of-mouth recommendations, I found myself caring for more and more mothers and babies. I wanted to understand not only the traditional practices I had learnt over the years, but also the science behind them. With the encouragement of my family, particularly my husband, I pursued professional training and eventually founded SEYOL.\n\nSEYOL is more than a business to me. It is a part of who I am, where I come from and what I hope to leave behind.",
      quote: '',
      author: '',
      media: '/images/our-story/founder.png',
      mediaClassName: 'object-cover object-top',
    },
    {
      id: 'founder-janet',
      title: 'A Mother-Daughter Care Team',
      subtitle: 'Ms Janet Francis | Certified Birth & Postpartum Doula',
      description:
        'Growing up watching her mother care for mothers and babies, Janet developed an appreciation for maternal and newborn care from a young age. At just 16, she began learning alongside her mother, eventually pursuing professional training as a birth and postpartum doula.\n\nToday, Jemma and Janet bring together two generations of knowledge, experience and fresh perspectives. Their shared passion allows SEYOL to preserve its cultural roots while adapting to the needs of modern families.\n\nMore than a mother-daughter team, they share a purpose: to carry forward a family legacy of care.',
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

export const defaultLactationFaqData: CmsLactationFaqData = {
  sectionTitle: 'Frequently Asked Questions',
  faqs: [
    {
      id: 'lactation-faq-1',
      q: 'When should I book a feeding and lactation support session?',
      a: "You can book a session when you need guidance with breastfeeding, experience feeding difficulties or wish to improve your baby's existing feeding routine.",
    },
    {
      id: 'lactation-faq-2',
      q: 'Who conducts the feeding and lactation support sessions?',
      a: 'Our sessions are conducted by certified childbirth educators and doulas with extensive experience in after-birth care.',
    },
    {
      id: 'lactation-faq-3',
      q: 'Can my partner or family members participate in the session?',
      a: 'Yes, we encourage partners and family members involved in caregiving to participate and learn ways to support you and your feeding journey.',
    },
  ],
};

export const defaultConsultationFaqData: CmsConsultationFaqData = {
  sectionTitle: 'Quick Answers Before You Book',
  faqs: [
    {
      id: 'consultation-faq-1',
      q: 'Can I discuss more than one topic during my consultation?',
      a: 'Yes, you may discuss multiple topics within the allocated session time. We recommend prioritising your main concerns to make the most of your consultation.',
    },
    {
      id: 'consultation-faq-2',
      q: 'Can my partner or family members join the consultation?',
      a: 'Yes, partners and family members are welcome to participate in the discussion.',
    },
    {
      id: 'consultation-faq-3',
      q: 'Is this a medical consultation?',
      a: 'No, our general consultation focuses on education, practical guidance and personalised care recommendations. It does not replace medical advice, diagnosis or treatment.',
    },
  ],
};

export const defaultCareerFaqData: CmsCareerFaqData = {
  sectionTitle: 'Quick Answers Before You Apply',
  faqs: [
    {
      id: 'career-faq-1',
      q: 'Do I need prior experience to apply?',
      a: 'No. We welcome both individuals who are new to the mother and baby care industry and experienced caregivers looking to further develop their skills.',
    },
    {
      id: 'career-faq-2',
      q: 'How do I know which training pathway is right for me?',
      a: 'Your recommended pathway will depend on your previous experience, qualifications and practical skills. Our team will assess your background and guide you towards a suitable pathway.',
    },
    {
      id: 'career-faq-3',
      q: 'I already have experience as a confinement nanny. Do I still need training?',
      a: 'Depending on your experience and assessment results, you may be recommended to complete a refresher course instead of the full training programme.',
    },
  ],
};

export const defaultClassesFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'cls-faq-1',
      q: 'Can my partner attend the classes with me?',
      a: 'Yes. SEYOL classes welcome expectant mothers alongside their spouse, partner, or family support person so everyone feels prepared together.',
    },
    {
      id: 'cls-faq-2',
      q: 'When is the best time during pregnancy to attend classes?',
      a: 'Most parents begin classes during their second or third trimester, though prenatal movement and nutrition sessions can be joined earlier, and newborn care or baby massage classes can also be taken after baby arrives.',
    },
    {
      id: 'cls-faq-3',
      q: 'Are classes available both online and in person?',
      a: 'Yes. Depending on the class you select, SEYOL offers live interactive online sessions as well as in-person workshops in Singapore.',
    },
    {
      id: 'cls-faq-4',
      q: 'What if my delivery date changes after I register?',
      a: 'We understand that babies arrive on their own schedule. Simply contact our care coordinator if you need to reschedule your session to another available date.',
    },
  ],
};

export const defaultBabyMassageClassFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'bm-cls-faq-1',
      q: 'When is the best time to attend this class?',
      a: 'You can attend during pregnancy or after your baby is born, depending on when you would like to begin learning.',
    },
    {
      id: 'bm-cls-faq-2',
      q: 'Can my spouse or family member attend the class with me?',
      a: "Yes, your spouse or family members involved in your baby's care can learn alongside you.",
    },
    {
      id: 'bm-cls-faq-3',
      q: 'Can I attend this class if I have no experience with baby massage or bathing?',
      a: 'Absolutely. The class is designed for beginners, with easy-to-follow demonstrations and personalised guidance.',
    },
  ],
};

export const defaultNewbornCareClassFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'nc-cls-faq-1',
      q: 'When is the best time to attend this class?',
      a: "You can attend during pregnancy to prepare for your baby's arrival or after childbirth to improve your newborn care skills.",
    },
    {
      id: 'nc-cls-faq-2',
      q: 'Is this class suitable for first-time parents?',
      a: 'Yes, this class is designed to equip parents with essential newborn care knowledge and practical skills, regardless of previous experience.',
    },
    {
      id: 'nc-cls-faq-3',
      q: 'Can my spouse or family members attend with me?',
      a: "Yes, we encourage family members involved in your baby's daily care to learn alongside you.",
    },
  ],
};

export const defaultPostpartumClassFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'pp-cls-faq-1',
      q: 'When is the best time to attend this class?',
      a: 'We recommend attending during pregnancy so you have sufficient time to prepare for your postpartum recovery and confinement period.',
    },
    {
      id: 'pp-cls-faq-2',
      q: 'Can I attend this class after giving birth?',
      a: 'Yes, the class is also suitable for new mothers seeking guidance on postpartum care and recovery.',
    },
    {
      id: 'pp-cls-faq-3',
      q: 'Is this class suitable for mothers planning a C-section?',
      a: 'Yes. As this is a private class, guidance can be tailored to your individual circumstances and type of delivery.',
    },
  ],
};

export const defaultBirthPrepClassFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'bp-cls-faq-1',
      q: 'When is the best time to attend this class?',
      a: 'We recommend attending during your second or third trimester, allowing sufficient time to prepare before your expected delivery date.',
    },
    {
      id: 'bp-cls-faq-2',
      q: 'Is this class suitable for mothers planning a C-section?',
      a: 'Yes. The class covers different birth options and medical procedures, with guidance tailored to your individual circumstances.',
    },
    {
      id: 'bp-cls-faq-3',
      q: 'Can my birth partner attend the class with me?',
      a: 'Yes, we encourage your birth partner to participate and learn practical ways to support you throughout labour and childbirth.',
    },
  ],
};

export const defaultBreastfeedingClassFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'bf-cls-faq-1',
      q: 'When is the best time to attend this class?',
      a: 'You can attend during pregnancy to prepare for feeding your baby or after childbirth to improve your understanding and feeding techniques.',
    },
    {
      id: 'bf-cls-faq-2',
      q: 'Is this class suitable if I plan to exclusively breastfeed?',
      a: 'Yes. The class covers lactation, breastfeeding positions, latching techniques, milk supply and common breastfeeding challenges.',
    },
    {
      id: 'bf-cls-faq-3',
      q: 'Will I learn about formula feeding?',
      a: 'Yes. The class covers formula feeding essentials, preparation and bottle feeding techniques.',
    },
  ],
};

export const defaultPrenatalMovementClassFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'pm-cls-faq-1',
      q: 'When is the best time to attend this class?',
      a: 'The class can be attended at different stages of pregnancy, with movement and comfort techniques adapted to your individual circumstances.',
    },
    {
      id: 'pm-cls-faq-2',
      q: 'Do I need previous exercise or yoga experience?',
      a: 'No. The class is beginner-friendly, with easy-to-follow exercises and personalised guidance.',
    },
    {
      id: 'pm-cls-faq-3',
      q: 'Can I attend if I am experiencing pregnancy discomforts?',
      a: 'Yes. The class covers practical techniques to help manage common discomforts such as back tension, muscular stiffness and tiredness. Guidance is tailored to your individual needs.',
    },
  ],
};

export const defaultNutritionClassFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'nut-cls-faq-1',
      q: 'Is this class suitable for vegetarians?',
      a: 'Yes. Dietary guidance can be adapted to your individual food preferences and dietary requirements.',
    },
    {
      id: 'nut-cls-faq-2',
      q: 'Will I learn about traditional Indian confinement foods?',
      a: 'Yes. The class explores traditional confinement foods, commonly used herbs and spices, meal preparation and foods to include or limit.',
    },
    {
      id: 'nut-cls-faq-3',
      q: 'Will I learn how to prepare confinement meals?',
      a: 'Yes. The class covers confinement food preparation, cooking methods, meal planning and portion sizes.',
    },
  ],
};

export const defaultFamilyHelperClassFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'fh-cls-faq-1',
      q: 'Is this class suitable for helpers without newborn care experience?',
      a: 'Yes. The class is designed for caregivers with different levels of experience, including those caring for a newborn for the first time.',
    },
    {
      id: 'fh-cls-faq-2',
      q: 'How is this class different from the Newborn Care Class for New Parents?',
      a: 'While the Newborn Care Class focuses on essential baby-care techniques, this class focuses on caregiving responsibilities, supporting the mother, household management, communication and teamwork.',
    },
    {
      id: 'fh-cls-faq-3',
      q: 'Can the class be tailored to our household routines and preferences?',
      a: "Yes. As this is a private class, guidance can be tailored to your family's needs, caregiving arrangements and household routines.",
    },
  ],
};

export const defaultNewbornPackageFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'nb-pkg-faq-1',
      q: 'Do I need to complete all three classes on the same day?',
      a: 'No. Each class can be scheduled separately according to your availability and learning preferences.',
    },
    {
      id: 'nb-pkg-faq-2',
      q: 'Is there a recommended order for attending the classes?',
      a: 'We recommend starting with the Newborn Care Class, followed by the Breastfeeding & Bottle Feeding Class and the Traditional Baby Massage & Bath Class.',
    },
    {
      id: 'nb-pkg-faq-3',
      q: 'Are the classes conducted privately or in a group?',
      a: 'All three classes are conducted as private one-to-one sessions, allowing the instructor to focus on your individual learning needs.',
    },
  ],
};

export const defaultBirthPostpartumPackageFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'bpp-pkg-faq-1',
      q: 'Can my birth partner attend the classes with me?',
      a: 'Birth partners are encouraged to participate to better understand childbirth, maternal recovery and their responsibilities in caring for the newborn.',
    },
    {
      id: 'bpp-pkg-faq-2',
      q: 'How many sessions are included in this package?',
      a: 'The package includes five classes conducted across six sessions, totalling 12 hours of learning. The Birth Preparation Class is divided into two sessions.',
    },
    {
      id: 'bpp-pkg-faq-3',
      q: 'Are the classes suitable for parents who have had children before?',
      a: 'Yes. The package is suitable for both first-time and experienced parents looking to refresh their knowledge or prepare differently for their upcoming birth.',
    },
  ],
};

export const defaultPremiumPackageFaqData: CmsClassesFaqData = {
  sectionTitle: 'Quick Answers Before You Register',
  faqs: [
    {
      id: 'prem-pkg-faq-1',
      q: 'When is the best time to register for this package?',
      a: 'We recommend registering during early pregnancy, allowing you to benefit from prenatal movement and nutrition education while gradually preparing for childbirth and parenthood.',
    },
    {
      id: 'prem-pkg-faq-2',
      q: 'How many classes and sessions are included?',
      a: 'The package includes seven classes conducted across eight sessions, totalling 15 hours of learning.',
    },
    {
      id: 'prem-pkg-faq-3',
      q: 'Do I need to complete all seven classes before childbirth?',
      a: 'While we recommend completing the classes before your expected delivery date, selected classes can also be scheduled after childbirth according to your needs.',
    },
  ],
};

export const defaultResourcesFaqData: CmsResourcesFaqData = {
  sectionTitle: 'Questions Before You Purchase or Sign Up?',
  faqs: [
    {
      id: 'res-faq-1',
      q: 'How do digital downloads and bundle access work after purchasing?',
      a: 'Instant access is granted immediately after completing your order. You will receive an instant confirmation email and WhatsApp message with direct download links to high-resolution printable PDFs, checklists, templates, and companion guides. You also retain lifetime access to re-download anytime from your parent portal.',
    },
    {
      id: 'res-faq-2',
      q: 'Can I print the checklists, logs, and wall charts at home?',
      a: 'Yes. All SEYOL checklists, daily feeding logs, routine wall posters, and confinement meal templates are formatted in high-resolution standard A4 and US Letter sizes. They are optimized with crisp typography and ink-efficient layouts for easy home printing or professional laminated printouts.',
    },
    {
      id: 'res-faq-3',
      q: 'How does access to the SEYOL Video Library work?',
      a: 'The SEYOL Video Library is accessible for free simply by creating a parent account or logging in. Once logged in, all guided demonstration videos, setting-up hacks, and educator tutorials unlock instantly across all your desktop, tablet, and mobile devices without any recurring subscription fees.',
    },
    {
      id: 'res-faq-4',
      q: 'Are the digital resources compatible with mobile phones and tablets?',
      a: 'Absolutely. All guides and e-books are delivered in universal PDF and digital formats compatible with smartphones (iPhone & Android), iPads, tablets, Kindle readers, and desktop computers without requiring special software.',
    },
    {
      id: 'res-faq-5',
      q: 'What if I need personal guidance or hands-on support in addition to the guides?',
      a: 'Our digital resources are designed to seamlessly complement hands-on care. You can easily transition into one-on-one virtual consultations, book in-home services (such as postpartum massage, infant bath, or confinement nanny care), or enroll in our live interactive parent cohorts.',
    },
    {
      id: 'res-faq-6',
      q: 'What is your refund policy for digital resources?',
      a: 'Because digital products and downloadable files are delivered instantly upon purchase, digital bundle purchases are generally non-refundable. However, if you experience any technical difficulties or download issues, our support team will assist you immediately to ensure you receive your complete materials.',
    },
  ],
};

export const defaultNannyPageData: CmsNannyPageData = {
  hero: {
    titlePrefix: 'Professional Live-In Care,',
    titleHighlight: 'Under Your Own Roof',
    description:
      'Experience the comfort and convenience of having a trained Indian confinement nanny living with you during your confinement period. From day and night newborn care to nourishing confinement meals and personalised maternal support, our nannies help you establish a comfortable daily routine while you recover, rest and bond with your baby.',
    imageSrc: '/assets4/stay-in-confinement-nanny.jpg',
  },
  featureCards: [
    {
      id: 'nanny-feat-1',
      title: 'Trained Confinement Nannies',
      description:
        'Professionally trained in newborn care, maternal support, traditional Indian confinement practices and meal preparation.',
      iconKey: 'nanny',
    },
    {
      id: 'nanny-feat-2',
      title: 'Licensed Employment Agency',
      description:
        'Professional confinement nanny placement through a MOM-licensed employment agency in Singapore.',
      iconKey: 'license',
    },
    {
      id: 'nanny-feat-3',
      title: 'Choose Your Preferred Nanny',
      description:
        'Meet and interview available confinement nannies before selecting the right fit for your family at no extra cost.',
      iconKey: 'choice',
    },
    {
      id: 'nanny-feat-4',
      title: 'Ongoing Agency Support',
      description:
        'Receive support from SEYOL before and throughout your package, with regular check-ins to ensure a smooth experience.',
      iconKey: 'support',
    },
  ],
  careSection: {
    titlePrefix: 'What Your SCN',
    titleHighlight: 'Takes Care Of',
    description:
      'While your body recovers from childbirth, your baby is adapting to life outside the womb. Our combined packages bring together two care routines, giving both mother and baby the attention they deserve.',
    items: [
      {
        id: 'care-1',
        title: 'Daily Baby Care',
        description:
          'A complete daily care routine, including massage and bath, diaper and clothing changes, bottle preparation, feeding, dressing and settling your baby.',
      },
      {
        id: 'care-2',
        title: 'Maternal Care & Support',
        description:
          'Receive assistance throughout your confinement period, including bringing your baby to you for feeding, assisting during breastfeeding and providing physical support when sitting or standing.',
      },
      {
        id: 'care-3',
        title: 'Night-Time Support',
        description:
          'Receive night-time assistance with feeding, diaper changes and settling your baby, giving you more time to rest and recover. For assignments longer than 28 days, night duties are shared with a designated family member from the third week onwards.',
      },
      {
        id: 'care-4',
        title: 'Baby-Related Household Duties',
        description:
          "Keep your baby's essentials clean and organised with washing, drying and folding of baby-related laundry, cleaning and sterilising feeding equipment twice daily, and maintaining cleanliness in your baby's room.",
      },
      {
        id: 'care-5',
        title: 'Personalised Confinement Meals',
        description:
          'Enjoy freshly prepared meals tailored to your dietary needs and preferences. Most of our confinement nannies can prepare South-Indian, North-Indian, Chinese and Western dishes, and you are welcome to share your preferred recipes.',
      },
      {
        id: 'care-6',
        title: 'Postpartum Massage',
        description:
          'Complement your confinement experience with 15 sessions of traditional Ayurvedic oil massage and abdominal wrapping using a cloth or binder, with Sambirani Smoke Therapy upon request.',
      },
    ],
  },
  rightForYou: {
    titlePrefix: 'Is Stay-In Confinement Care',
    titleHighlight: 'Right for Your Baby?',
    description:
      'The first few weeks after childbirth involve significant adjustments for the entire family. Having a confinement nanny in your home provides an extra pair of hands, practical guidance and personalised care as you settle into life with your newborn.',
    introLabel: 'Our stay-in confinement nanny service is ideal for families who are:',
    bullets: [
      'Welcoming their first baby and seeking experienced guidance.',
      'Looking for dedicated day and night newborn care.',
      'Recovering from childbirth and needing additional time to rest.',
      'Managing the responsibilities of a newborn alongside older children.',
      'Have limited family support during the confinement period.',
      'Looking for freshly prepared, nourishing confinement meals.',
      'Looking to incorporate traditional Indian confinement practices into their daily routine.',
    ],
    ctaText: 'Request a SCN',
    imageSrc: '/assets4/stay-in-confinement-nanny.jpg',
  },
  packagesSection: {
    titlePrefix: 'Explore Our',
    titleHighlight: 'Packages',
    description:
      'Every family has different needs during the confinement period. Our flexible packages allow you to choose the combination of newborn care, maternal support, meal preparation and postpartum treatments that best suits your household.',
    packages: [
      {
        id: 'scn-pkg-1',
        name: 'SCN Package 1',
        included: [
          'Daily Baby Care',
          'Maternal Care & Support',
          'Night-Time Support',
          'Baby-Related Household Duties',
        ],
        priceDisplay: '₹32,000',
        isPopular: false,
      },
      {
        id: 'scn-pkg-2',
        name: 'SCN Package 2',
        included: [
          'Daily Baby Care',
          'Maternal Care & Support',
          'Night-Time Support',
          'Baby-Related Household Duties',
          'Personalised Confinement Meals (1 Meal Per Day)',
        ],
        priceDisplay: '',
        isPopular: false,
      },
      {
        id: 'scn-pkg-3',
        name: 'SCN Package 3',
        included: [
          'Daily Baby Care',
          'Maternal Care & Support',
          'Night-Time Support',
          'Baby-Related Household Duties',
          'Personalised Confinement Meals (2 Meals Per Day)',
        ],
        priceDisplay: '',
        isPopular: true,
      },
      {
        id: 'scn-pkg-4',
        name: 'SCN Package 4',
        included: [
          'Daily Baby Care',
          'Maternal Care & Support',
          'Night-Time Support',
          'Baby-Related Household Duties',
          '15 Sessions of Postpartum Massage',
        ],
        priceDisplay: '',
        isPopular: false,
      },
      {
        id: 'scn-pkg-5',
        name: 'SCN Package 5 (Twins)',
        included: [
          'Daily Baby Care',
          'Maternal Care & Support',
          'Night-Time Support',
          'Baby-Related Household Duties',
        ],
        priceDisplay: '',
        isPopular: false,
      },
    ],
  },
  journeySection: {
    titlePrefix: 'Your SCN',
    titleHighlight: 'Booking Journey',
    description:
      'From understanding your requirements to meeting your preferred confinement nanny, our team guides you through every step of the selection and booking process.',
    ctaText: 'Submit Your Request Now',
    steps: [
      {
        id: 'step-1',
        stepNumber: 'Step 1',
        title: 'Submit Your Request',
        description:
          'Share your estimated delivery date, preferred assignment duration, care requirements and household preferences.',
      },
      {
        id: 'step-2',
        stepNumber: 'Step 2',
        title: 'SCN Matching',
        description:
          'Our team identifies available confinement nannies based on your requirements and preferred dates.',
      },
      {
        id: 'step-3',
        stepNumber: 'Step 3',
        title: 'Meet & Interview',
        description:
          'Attend a virtual interview with your preferred nanny, discuss your expectations and ask questions before making your decision.',
      },
      {
        id: 'step-4',
        stepNumber: 'Step 4',
        title: 'Confirm Your SCN',
        description:
          'Once you have selected your confinement nanny, proceed with contract signing and deposit payment.',
      },
      {
        id: 'step-5',
        stepNumber: 'Step 5',
        title: 'Begin Your Confinement Journey',
        description:
          'Welcome your SCN into your home with ongoing assistance and regular check-ins from SEYOL.',
      },
    ],
  },
  faqSection: {
    titlePrefix: 'Quick Answers',
    titleHighlight: 'Before You Book',
    faqs: [
      {
        id: 'nanny-faq-1',
        q: 'When should I start looking for a confinement nanny?',
        a: 'We recommend submitting your request 6–7 months before your estimated due date to allow sufficient time for SCN matching, interviews and booking arrangements.',
      },
      {
        id: 'nanny-faq-2',
        q: 'Can I choose my own confinement nanny?',
        a: 'Yes, we will share shortlisted profiles based on your requirements and arrange a virtual interview with your preferred nanny before confirming your booking at no extra cost.',
      },
      {
        id: 'nanny-faq-3',
        q: 'Can I hire a confinement nanny for longer than 28 days?',
        a: 'Yes, longer assignments can be arranged based on your preferred duration and nanny availability.',
      },
    ],
  },
  relatedSection: {
    titlePrefix: 'Explore Related',
    titleHighlight: 'Services & Classes',
    description:
      'Discover other services and classes we recommend to complement your care and support your journey.',
    cards: [
      {
        id: 'nanny-rel-1',
        title: 'Lactation & Feeding Support',
        description:
          'Personalised breastfeeding support covering latch, feeding positions, pumping, milk storage and common feeding concerns.',
        actionText: 'Explore Service',
        linkHref: '/services/lactation-and-breastfeeding-support',
        imgSrc: '/assets4/lactation-care.jpg',
        imagePos: 'center center',
      },
      {
        id: 'nanny-rel-2',
        title: 'Postpartum & Confinement Preparation Class',
        description:
          'Learn how to prepare for postpartum recovery, traditional mother care, confinement routines, nutrition, rest and everyday recovery support.',
        actionText: 'Explore Class',
        linkHref: '/classes/postpartum-and-confinement-preparation',
        imgSrc: '/images/preparing-postpartum.jpg',
        imagePos: 'center center',
      },
      {
        id: 'nanny-rel-3',
        title: 'Family & Helper Newborn Care Class',
        description:
          'Newborn care training for family members and helpers, covering safe handling, swaddling, burping, soothing and everyday baby-care routines.',
        actionText: 'Explore Class',
        linkHref: '/classes/partner-and-family-preparation-for-baby',
        imgSrc: '/images/newborn-handling.jpg',
        imagePos: 'center center',
      },
      {
        id: 'nanny-rel-4',
        title: 'Postpartum Massage & Wrap',
        description:
          'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
        actionText: 'Explore Service',
        linkHref: '/services/postpartum-massage-and-wrap',
        imgSrc: '/assets4/postpartum-massage-wrap.jpg',
        imagePos: 'center center',
      },
    ],
  },
  testimonialsSection: {
    titlePrefix: 'Trusted by Families',
    titleHighlight: 'at Every Stage',
    subtitle:
      'Hear from families who chose SEYOL in different stages of their parenthood journey.',
  },
  resourceSection: {
    titlePrefix: 'Your First SEYOL',
    titleHighlight: 'Resource',
    subtitle:
      'Start with a free pack of practical checklists and guides for pregnancy, postpartum and newborn care.',
    bundleTitle: 'Free New Parent Starter Pack',
    bundleDescription:
      'Start with a free pack of practical checklists and guides for pregnancy, postpartum and newborn care.',
    formTitle: 'Get Your Free Starter Pack',
  },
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

  // 4. Products: Questions Before You Buy FAQ (Static, non-editable)
  productsFaqData: CmsProductsFaqData;

  // 4. Products: Soothing Baby Massage Oil Page (Slideshow)
  soothingOilPageData: CmsSoothingOilPageData;
  updateSoothingOilPage: (data: Partial<CmsSoothingOilPageData>) => void;
  resetSoothingOilPage: () => void;

  // 4. Products: Nourishing Baby Massage Oil Page (Slideshow + FAQ)
  nourishingOilPageData: CmsSoothingOilPageData;
  updateNourishingOilPage: (data: Partial<CmsSoothingOilPageData>) => void;
  resetNourishingOilPage: () => void;

  // 4. Products: Gentle Baby Bath Powder Page (Slideshow + FAQ)
  bathPowderPageData: CmsSoothingOilPageData;
  updateBathPowderPage: (data: Partial<CmsSoothingOilPageData>) => void;
  resetBathPowderPage: () => void;

  // 4. Products: Tummy Comfort Roll-On Page (Slideshow + FAQ)
  tummyRollOnPageData: CmsSoothingOilPageData;
  updateTummyRollOnPage: (data: Partial<CmsSoothingOilPageData>) => void;
  resetTummyRollOnPage: () => void;

  // 4. Products: Restorative Mother Massage Oil Page (Slideshow + FAQ)
  restorativeOilPageData: CmsSoothingOilPageData;
  updateRestorativeOilPage: (data: Partial<CmsSoothingOilPageData>) => void;
  resetRestorativeOilPage: () => void;

  // 4. Products: Rejuvenating Herbal Bath Sachet Page (Slideshow + FAQ)
  bathSachetPageData: CmsSoothingOilPageData;
  updateBathSachetPage: (data: Partial<CmsSoothingOilPageData>) => void;
  resetBathSachetPage: () => void;

  // 4. Products: Traditional Prasava Legiyam Page (Slideshow + FAQ)
  prasavaLegiyamPageData: CmsSoothingOilPageData;
  updatePrasavaLegiyamPage: (data: Partial<CmsSoothingOilPageData>) => void;
  resetPrasavaLegiyamPage: () => void;

  // 4. Products: Ayurvedic Baby Kajal Page (Slideshow + FAQ)
  ayurvedicKajalPageData: CmsSoothingOilPageData;
  updateAyurvedicKajalPage: (data: Partial<CmsSoothingOilPageData>) => void;
  resetAyurvedicKajalPage: () => void;

  // 4. Products: Traditional Sambirani Care Set Page (Slideshow + FAQ)
  sambiraniPageData: CmsSoothingOilPageData;
  updateSambiraniPage: (data: Partial<CmsSoothingOilPageData>) => void;
  resetSambiraniPage: () => void;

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

  // Static, non-editable FAQ Sections
  prenatalFaqData: CmsPrenatalFaqData;
  doulaFaqData: CmsDoulaFaqData;
  infantFaqData: CmsInfantFaqData;

  // Mother & Baby Combo Packages
  comboPackagesData: CmsComboPackagesData;
  updateComboPackages: (data: Partial<CmsComboPackagesData>) => void;
  resetComboPackages: () => void;

  comboFaqData: CmsComboFaqData;
  lactationFaqData: CmsLactationFaqData;
  consultationFaqData: CmsConsultationFaqData;
  careerFaqData: CmsCareerFaqData;
  resourcesFaqData: CmsResourcesFaqData;
  classesFaqData: CmsClassesFaqData;
  babyMassageClassFaqData: CmsClassesFaqData;
  newbornCareClassFaqData: CmsClassesFaqData;
  postpartumClassFaqData: CmsClassesFaqData;
  birthPrepClassFaqData: CmsClassesFaqData;
  breastfeedingClassFaqData: CmsClassesFaqData;
  prenatalMovementClassFaqData: CmsClassesFaqData;
  nutritionClassFaqData: CmsClassesFaqData;
  familyHelperClassFaqData: CmsClassesFaqData;
  newbornPackageFaqData: CmsClassesFaqData;
  birthPostpartumPackageFaqData: CmsClassesFaqData;
  premiumPackageFaqData: CmsClassesFaqData;

  // Stay-In Confinement Nanny Support Page CMS
  nannyPageData: CmsNannyPageData;
  updateNannyPage: (data: Partial<CmsNannyPageData>) => void;
  resetNannyPage: () => void;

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
  const [soothingOilPageData, setSoothingOilPageData] = useState<CmsSoothingOilPageData>(defaultSoothingOilPageData);
  const [nourishingOilPageData, setNourishingOilPageData] = useState<CmsSoothingOilPageData>(defaultNourishingOilPageData);
  const [bathPowderPageData, setBathPowderPageData] = useState<CmsSoothingOilPageData>(defaultBathPowderPageData);
  const [tummyRollOnPageData, setTummyRollOnPageData] = useState<CmsSoothingOilPageData>(defaultTummyRollOnPageData);
  const [restorativeOilPageData, setRestorativeOilPageData] = useState<CmsSoothingOilPageData>(defaultRestorativeOilPageData);
  const [bathSachetPageData, setBathSachetPageData] = useState<CmsSoothingOilPageData>(defaultBathSachetPageData);
  const [prasavaLegiyamPageData, setPrasavaLegiyamPageData] = useState<CmsSoothingOilPageData>(defaultPrasavaLegiyamPageData);
  const [ayurvedicKajalPageData, setAyurvedicKajalPageData] = useState<CmsSoothingOilPageData>(defaultAyurvedicKajalPageData);
  const [sambiraniPageData, setSambiraniPageData] = useState<CmsSoothingOilPageData>(defaultSambiraniPageData);
  const [careersLearnGrowData, setCareersLearnGrowData] = useState<CmsCareersLearnGrowData>(defaultCareersLearnGrowData);
  const [resourcesChooseStageData, setResourcesChooseStageData] = useState<CmsResourcesChooseStageData>(defaultResourcesChooseStageData);
  const [resourcesMostPopularData, setResourcesMostPopularData] = useState<CmsResourcesMostPopularData>(defaultResourcesMostPopularData);
  const [resourcesDigitalData, setResourcesDigitalData] = useState<CmsResourcesDigitalData>(defaultResourcesDigitalData);
  const [resourcesBundlesData, setResourcesBundlesData] = useState<CmsResourcesBundlesData>(defaultResourcesBundlesData);
  const [resourcesVideoLibraryData, setResourcesVideoLibraryData] = useState<CmsResourcesVideoLibraryData>(defaultResourcesVideoLibraryData);
  const [resourcesFreeLearningData, setResourcesFreeLearningData] = useState<CmsResourcesFreeLearningData>(defaultResourcesFreeLearningData);
  const [herStoryFounderData, setHerStoryFounderData] = useState<CmsHerStoryFounderData>(defaultHerStoryFounderData);
  const [herStoryFamiliesData, setHerStoryFamiliesData] = useState<CmsHerStoryFamiliesData>(defaultHerStoryFamiliesData);
  const [comboPackagesData, setComboPackagesData] = useState<CmsComboPackagesData>(defaultComboPackagesData);
  const [nannyPageData, setNannyPageData] = useState<CmsNannyPageData>(defaultNannyPageData);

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
        case CMS_KEYS.SOOTHING_BABY_OIL_PAGE:
          setSoothingOilPageData({
            ...defaultSoothingOilPageData,
            ...(val as any),
            faqTitle: defaultSoothingOilPageData.faqTitle,
            faqs: defaultSoothingOilPageData.faqs,
          });
          break;
        case CMS_KEYS.NOURISHING_BABY_OIL_PAGE:
          setNourishingOilPageData({
            ...defaultNourishingOilPageData,
            ...(val as any),
            faqTitle: defaultNourishingOilPageData.faqTitle,
            faqs: defaultNourishingOilPageData.faqs,
          });
          break;
        case CMS_KEYS.BATH_POWDER_PAGE:
          setBathPowderPageData({
            ...defaultBathPowderPageData,
            ...(val as any),
            faqTitle: defaultBathPowderPageData.faqTitle,
            faqs: defaultBathPowderPageData.faqs,
          });
          break;
        case CMS_KEYS.TUMMY_ROLL_ON_PAGE:
          setTummyRollOnPageData({
            ...defaultTummyRollOnPageData,
            ...(val as any),
            faqTitle: defaultTummyRollOnPageData.faqTitle,
            faqs: defaultTummyRollOnPageData.faqs,
          });
          break;
        case CMS_KEYS.RESTORATIVE_MOTHER_OIL_PAGE:
          setRestorativeOilPageData({
            ...defaultRestorativeOilPageData,
            ...(val as any),
            faqTitle: defaultRestorativeOilPageData.faqTitle,
            faqs: defaultRestorativeOilPageData.faqs,
          });
          break;
        case CMS_KEYS.BATH_SACHET_PAGE:
          setBathSachetPageData({
            ...defaultBathSachetPageData,
            ...(val as any),
            faqTitle: defaultBathSachetPageData.faqTitle,
            faqs: defaultBathSachetPageData.faqs,
          });
          break;
        case CMS_KEYS.PRASAVA_LEGIYAM_PAGE:
          setPrasavaLegiyamPageData({
            ...defaultPrasavaLegiyamPageData,
            ...(val as any),
            faqTitle: defaultPrasavaLegiyamPageData.faqTitle,
            faqs: defaultPrasavaLegiyamPageData.faqs,
          });
          break;
        case CMS_KEYS.AYURVEDIC_KAJAL_PAGE:
          setAyurvedicKajalPageData({
            ...defaultAyurvedicKajalPageData,
            ...(val as any),
            faqTitle: defaultAyurvedicKajalPageData.faqTitle,
            faqs: defaultAyurvedicKajalPageData.faqs,
          });
          break;
        case CMS_KEYS.SAMBIRANI_SET_PAGE:
          setSambiraniPageData({
            ...defaultSambiraniPageData,
            ...(val as any),
            faqTitle: defaultSambiraniPageData.faqTitle,
            faqs: defaultSambiraniPageData.faqs,
          });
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
        case CMS_KEYS.COMBO_PACKAGES:
          setComboPackagesData({ ...defaultComboPackagesData, ...(val as any) });
          break;
        case CMS_KEYS.NANNY_PAGE:
          setNannyPageData({
            ...defaultNannyPageData,
            ...(val as any),
            faqSection: defaultNannyPageData.faqSection,
          });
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
        setSoothingOilPageData({
          ...load(CMS_KEYS.SOOTHING_BABY_OIL_PAGE, defaultSoothingOilPageData),
          faqTitle: defaultSoothingOilPageData.faqTitle,
          faqs: defaultSoothingOilPageData.faqs,
        });
        setNourishingOilPageData({
          ...load(CMS_KEYS.NOURISHING_BABY_OIL_PAGE, defaultNourishingOilPageData),
          faqTitle: defaultNourishingOilPageData.faqTitle,
          faqs: defaultNourishingOilPageData.faqs,
        });
        setBathPowderPageData({
          ...load(CMS_KEYS.BATH_POWDER_PAGE, defaultBathPowderPageData),
          faqTitle: defaultBathPowderPageData.faqTitle,
          faqs: defaultBathPowderPageData.faqs,
        });
        setTummyRollOnPageData({
          ...load(CMS_KEYS.TUMMY_ROLL_ON_PAGE, defaultTummyRollOnPageData),
          faqTitle: defaultTummyRollOnPageData.faqTitle,
          faqs: defaultTummyRollOnPageData.faqs,
        });
        setRestorativeOilPageData({
          ...load(CMS_KEYS.RESTORATIVE_MOTHER_OIL_PAGE, defaultRestorativeOilPageData),
          faqTitle: defaultRestorativeOilPageData.faqTitle,
          faqs: defaultRestorativeOilPageData.faqs,
        });
        setBathSachetPageData({
          ...load(CMS_KEYS.BATH_SACHET_PAGE, defaultBathSachetPageData),
          faqTitle: defaultBathSachetPageData.faqTitle,
          faqs: defaultBathSachetPageData.faqs,
        });
        setPrasavaLegiyamPageData({
          ...load(CMS_KEYS.PRASAVA_LEGIYAM_PAGE, defaultPrasavaLegiyamPageData),
          faqTitle: defaultPrasavaLegiyamPageData.faqTitle,
          faqs: defaultPrasavaLegiyamPageData.faqs,
        });
        setAyurvedicKajalPageData({
          ...load(CMS_KEYS.AYURVEDIC_KAJAL_PAGE, defaultAyurvedicKajalPageData),
          faqTitle: defaultAyurvedicKajalPageData.faqTitle,
          faqs: defaultAyurvedicKajalPageData.faqs,
        });
        setSambiraniPageData({
          ...load(CMS_KEYS.SAMBIRANI_SET_PAGE, defaultSambiraniPageData),
          faqTitle: defaultSambiraniPageData.faqTitle,
          faqs: defaultSambiraniPageData.faqs,
        });
        setCareersLearnGrowData(load(CMS_KEYS.CAREERS_LEARN_GROW, defaultCareersLearnGrowData));
        setResourcesChooseStageData(load(CMS_KEYS.RESOURCES_CHOOSE_STAGE, defaultResourcesChooseStageData));
        setResourcesMostPopularData(load(CMS_KEYS.RESOURCES_MOST_POPULAR, defaultResourcesMostPopularData));
        setResourcesDigitalData(load(CMS_KEYS.RESOURCES_DIGITAL, defaultResourcesDigitalData));
        setResourcesBundlesData(load(CMS_KEYS.RESOURCES_BUNDLES, defaultResourcesBundlesData));
        setResourcesVideoLibraryData(load(CMS_KEYS.RESOURCES_VIDEO_LIBRARY, defaultResourcesVideoLibraryData));
        setResourcesFreeLearningData(load(CMS_KEYS.RESOURCES_FREE_LEARNING, defaultResourcesFreeLearningData));
        setHerStoryFounderData(load(CMS_KEYS.HER_STORY_FOUNDER, defaultHerStoryFounderData));
        setHerStoryFamiliesData(load(CMS_KEYS.HER_STORY_FAMILIES, defaultHerStoryFamiliesData));
        setComboPackagesData(load(CMS_KEYS.COMBO_PACKAGES, defaultComboPackagesData));
        setNannyPageData({
          ...load(CMS_KEYS.NANNY_PAGE, defaultNannyPageData),
          faqSection: defaultNannyPageData.faqSection,
        });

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

  const updateComboPackages = (data: Partial<CmsComboPackagesData>) => {
    const next = { ...comboPackagesData, ...data };
    persist(CMS_KEYS.COMBO_PACKAGES, next, setComboPackagesData);
  };
  const resetComboPackages = () => {
    persist(CMS_KEYS.COMBO_PACKAGES, defaultComboPackagesData, setComboPackagesData);
  };

  const updateNannyPage = (data: Partial<CmsNannyPageData>) => {
    const next = {
      ...nannyPageData,
      ...data,
      faqSection: defaultNannyPageData.faqSection,
    };
    persist(CMS_KEYS.NANNY_PAGE, next, setNannyPageData);
  };
  const resetNannyPage = () => {
    persist(CMS_KEYS.NANNY_PAGE, defaultNannyPageData, setNannyPageData);
  };

  const updateSoothingOilPage = (data: Partial<CmsSoothingOilPageData>) => {
    const next = {
      ...soothingOilPageData,
      ...data,
      faqTitle: defaultSoothingOilPageData.faqTitle,
      faqs: defaultSoothingOilPageData.faqs,
    };
    persist(CMS_KEYS.SOOTHING_BABY_OIL_PAGE, next, setSoothingOilPageData);
  };
  const resetSoothingOilPage = () => {
    persist(CMS_KEYS.SOOTHING_BABY_OIL_PAGE, defaultSoothingOilPageData, setSoothingOilPageData);
  };

  const updateNourishingOilPage = (data: Partial<CmsSoothingOilPageData>) => {
    const next = {
      ...nourishingOilPageData,
      ...data,
      faqTitle: defaultNourishingOilPageData.faqTitle,
      faqs: defaultNourishingOilPageData.faqs,
    };
    persist(CMS_KEYS.NOURISHING_BABY_OIL_PAGE, next, setNourishingOilPageData);
  };
  const resetNourishingOilPage = () => {
    persist(
      CMS_KEYS.NOURISHING_BABY_OIL_PAGE,
      defaultNourishingOilPageData,
      setNourishingOilPageData,
    );
  };

  const updateBathPowderPage = (data: Partial<CmsSoothingOilPageData>) => {
    const next = {
      ...bathPowderPageData,
      ...data,
      faqTitle: defaultBathPowderPageData.faqTitle,
      faqs: defaultBathPowderPageData.faqs,
    };
    persist(CMS_KEYS.BATH_POWDER_PAGE, next, setBathPowderPageData);
  };
  const resetBathPowderPage = () => {
    persist(CMS_KEYS.BATH_POWDER_PAGE, defaultBathPowderPageData, setBathPowderPageData);
  };

  const updateTummyRollOnPage = (data: Partial<CmsSoothingOilPageData>) => {
    const next = {
      ...tummyRollOnPageData,
      ...data,
      faqTitle: defaultTummyRollOnPageData.faqTitle,
      faqs: defaultTummyRollOnPageData.faqs,
    };
    persist(CMS_KEYS.TUMMY_ROLL_ON_PAGE, next, setTummyRollOnPageData);
  };
  const resetTummyRollOnPage = () => {
    persist(CMS_KEYS.TUMMY_ROLL_ON_PAGE, defaultTummyRollOnPageData, setTummyRollOnPageData);
  };

  const updateRestorativeOilPage = (data: Partial<CmsSoothingOilPageData>) => {
    const next = {
      ...restorativeOilPageData,
      ...data,
      faqTitle: defaultRestorativeOilPageData.faqTitle,
      faqs: defaultRestorativeOilPageData.faqs,
    };
    persist(CMS_KEYS.RESTORATIVE_MOTHER_OIL_PAGE, next, setRestorativeOilPageData);
  };
  const resetRestorativeOilPage = () => {
    persist(
      CMS_KEYS.RESTORATIVE_MOTHER_OIL_PAGE,
      defaultRestorativeOilPageData,
      setRestorativeOilPageData,
    );
  };

  const updateBathSachetPage = (data: Partial<CmsSoothingOilPageData>) => {
    const next = {
      ...bathSachetPageData,
      ...data,
      faqTitle: defaultBathSachetPageData.faqTitle,
      faqs: defaultBathSachetPageData.faqs,
    };
    persist(CMS_KEYS.BATH_SACHET_PAGE, next, setBathSachetPageData);
  };
  const resetBathSachetPage = () => {
    persist(CMS_KEYS.BATH_SACHET_PAGE, defaultBathSachetPageData, setBathSachetPageData);
  };

  const updatePrasavaLegiyamPage = (data: Partial<CmsSoothingOilPageData>) => {
    const next = {
      ...prasavaLegiyamPageData,
      ...data,
      faqTitle: defaultPrasavaLegiyamPageData.faqTitle,
      faqs: defaultPrasavaLegiyamPageData.faqs,
    };
    persist(CMS_KEYS.PRASAVA_LEGIYAM_PAGE, next, setPrasavaLegiyamPageData);
  };
  const resetPrasavaLegiyamPage = () => {
    persist(
      CMS_KEYS.PRASAVA_LEGIYAM_PAGE,
      defaultPrasavaLegiyamPageData,
      setPrasavaLegiyamPageData,
    );
  };

  const updateAyurvedicKajalPage = (data: Partial<CmsSoothingOilPageData>) => {
    const next = {
      ...ayurvedicKajalPageData,
      ...data,
      faqTitle: defaultAyurvedicKajalPageData.faqTitle,
      faqs: defaultAyurvedicKajalPageData.faqs,
    };
    persist(CMS_KEYS.AYURVEDIC_KAJAL_PAGE, next, setAyurvedicKajalPageData);
  };
  const resetAyurvedicKajalPage = () => {
    persist(
      CMS_KEYS.AYURVEDIC_KAJAL_PAGE,
      defaultAyurvedicKajalPageData,
      setAyurvedicKajalPageData,
    );
  };

  const updateSambiraniPage = (data: Partial<CmsSoothingOilPageData>) => {
    const next = {
      ...sambiraniPageData,
      ...data,
      faqTitle: defaultSambiraniPageData.faqTitle,
      faqs: defaultSambiraniPageData.faqs,
    };
    persist(CMS_KEYS.SAMBIRANI_SET_PAGE, next, setSambiraniPageData);
  };
  const resetSambiraniPage = () => {
    persist(CMS_KEYS.SAMBIRANI_SET_PAGE, defaultSambiraniPageData, setSambiraniPageData);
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
    resetSoothingOilPage();
    resetNourishingOilPage();
    resetBathPowderPage();
    resetTummyRollOnPage();
    resetRestorativeOilPage();
    resetBathSachetPage();
    resetPrasavaLegiyamPage();
    resetAyurvedicKajalPage();
    resetSambiraniPage();
    resetCareersLearnGrow();
    resetResourcesChooseStage();
    resetResourcesMostPopular();
    resetResourcesDigital();
    resetResourcesBundles();
    resetResourcesVideoLibrary();
    resetResourcesFreeLearning();
    resetHerStoryFounder();
    resetHerStoryFamilies();
    resetComboPackages();
    resetNannyPage();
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
        productsFaqData: defaultProductsFaqData,
        soothingOilPageData,
        updateSoothingOilPage,
        resetSoothingOilPage,
        nourishingOilPageData,
        updateNourishingOilPage,
        resetNourishingOilPage,
        bathPowderPageData,
        updateBathPowderPage,
        resetBathPowderPage,
        tummyRollOnPageData,
        updateTummyRollOnPage,
        resetTummyRollOnPage,
        restorativeOilPageData,
        updateRestorativeOilPage,
        resetRestorativeOilPage,
        bathSachetPageData,
        updateBathSachetPage,
        resetBathSachetPage,
        prasavaLegiyamPageData,
        updatePrasavaLegiyamPage,
        resetPrasavaLegiyamPage,
        ayurvedicKajalPageData,
        updateAyurvedicKajalPage,
        resetAyurvedicKajalPage,
        sambiraniPageData,
        updateSambiraniPage,
        resetSambiraniPage,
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
        prenatalFaqData: defaultPrenatalFaqData,
        doulaFaqData: defaultDoulaFaqData,
        infantFaqData: defaultInfantFaqData,
        comboPackagesData,
        updateComboPackages,
        resetComboPackages,
        comboFaqData: defaultComboFaqData,
        lactationFaqData: defaultLactationFaqData,
        consultationFaqData: defaultConsultationFaqData,
        careerFaqData: defaultCareerFaqData,
        resourcesFaqData: defaultResourcesFaqData,
        classesFaqData: defaultClassesFaqData,
        babyMassageClassFaqData: defaultBabyMassageClassFaqData,
        newbornCareClassFaqData: defaultNewbornCareClassFaqData,
        postpartumClassFaqData: defaultPostpartumClassFaqData,
        birthPrepClassFaqData: defaultBirthPrepClassFaqData,
        breastfeedingClassFaqData: defaultBreastfeedingClassFaqData,
        prenatalMovementClassFaqData: defaultPrenatalMovementClassFaqData,
        nutritionClassFaqData: defaultNutritionClassFaqData,
        familyHelperClassFaqData: defaultFamilyHelperClassFaqData,
        newbornPackageFaqData: defaultNewbornPackageFaqData,
        birthPostpartumPackageFaqData: defaultBirthPostpartumPackageFaqData,
        premiumPackageFaqData: defaultPremiumPackageFaqData,
        nannyPageData,
        updateNannyPage,
        resetNannyPage,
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
