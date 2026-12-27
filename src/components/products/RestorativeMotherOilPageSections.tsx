'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ProductDetailTemplate from './ProductDetailTemplate';

export default function RestorativeMotherOilPageSections() {
  const { restorativeOilPageData } = useCmsContent();

  return (
    <ProductDetailTemplate
      config={{
        productId: 'product-restorative-oil',
        title: 'Restorative Mother Massage Oil',
        rating: 4.96,
        reviewCount: 280,
        description:
          'Coconut and almond oil blend for skin nourishment and massage relaxation.',
        priceDisplay: '$41.00',
        numericPrice: 41,
        volume: '200 ml',
        defaultImage: '/images/product-mom.jpg',
        slides: restorativeOilPageData?.mediaSlides || [],
        accordionItems: [
          {
            id: 'ingredients',
            title: 'Ingredients',
            bullets: ['Coconut Oil and Almond Oil'],
          },
          {
            id: 'benefits',
            title: 'Benefits',
            bullets: [
              'Promotes relaxation during postpartum massage.',
              'Helps nourish and condition dry skin.',
              'Restores skin softness and suppleness.',
            ],
          },
          {
            id: 'how-to-use',
            title: 'How to Use',
            bullets: [
              'Apply the required amount of oil onto the body and massage.',
              'Allow the oil to absorb into the skin before taking a warm bath.',
            ],
          },
        ],
        faqTitle: restorativeOilPageData?.faqTitle || 'Quick Answers Before You Buy',
        faqs: restorativeOilPageData?.faqs || [],
        recommendedProducts: [
          {
            id: 'product-bath-sachet',
            slug: 'warming-mother-herbal-bath-sachet-vethu-kuli',
            title: 'Rejuvenating Herbal Bath Sachet',
            description:
              'Herbal and floral blend for refreshing baths and postpartum rejuvenation.',
            volume: '15 Sachets',
            price: 45,
            displayPrice: 'S$45.00',
            rating: 4.89,
            reviewCount: 164,
            image: '/images/routine-bath.jpg',
          },
          {
            id: 'traditional-prasava-legiyam',
            slug: 'traditional-prasava-legiyam',
            title: 'Traditional Prasava Legiyam',
            description:
              'Herbal paste for improved digestive comfort and maternal well-being.',
            volume: '250g',
            price: 45,
            displayPrice: 'S$45.00',
            rating: 4.9,
            reviewCount: 265,
            image: '/images/sey-ingredients.jpg',
          },
          {
            id: 'traditional-sambirani-set',
            slug: 'traditional-sambirani-care-set',
            title: 'Traditional Sambirani Care Set',
            description:
              'Complete Sambirani set for aromatic treatment and relaxation.',
            volume: 'Coconut Shell / Charcoal + Sambirani Holder + Paal Sambirani Powder',
            price: 45,
            displayPrice: 'S$45.00',
            rating: 4.75,
            reviewCount: 146,
            image: '/images/routine-bedtime.jpg',
          },
        ],
      }}
    />
  );
}
