'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ProductDetailTemplate from './ProductDetailTemplate';

export default function TummyRollOnPageSections() {
  const { tummyRollOnPageData } = useCmsContent();

  return (
    <ProductDetailTemplate
      config={{
        productId: 'product-tummy-roll-on',
        title: 'Tummy Comfort Roll-On',
        rating: 4.92,
        reviewCount: 489,
        description:
          'Coconut oil-based herbal roll-on for tummy comfort and colic relief.',
        priceDisplay: '$18.00',
        numericPrice: 18,
        volume: '20 ml',
        defaultImage: '/images/product-bedtime.jpg',
        slides: tummyRollOnPageData?.mediaSlides || [],
        accordionItems: [
          {
            id: 'ingredients',
            title: 'Ingredients',
            bullets: ['Coconut Oil, Camphor, Carom Seeds and Asafoetida'],
          },
          {
            id: 'benefits',
            title: 'Benefits',
            bullets: [
              'Helps relieve colic-related discomfort.',
              'Supports digestive comfort.',
              'Helps ease trapped wind and bloating.',
            ],
          },
          {
            id: 'how-to-use',
            title: 'How to Use',
            bullets: [
              'Shake gently.',
              'Apply a thin layer around baby’s lower abdomen, avoiding the navel opening.',
              'Massage in gentle clockwise circles.',
              'May also be applied to the soles of the feet.',
            ],
          },
        ],
        faqTitle: tummyRollOnPageData?.faqTitle || 'Quick Answers Before You Buy',
        faqs: tummyRollOnPageData?.faqs || [],
        recommendedProducts: [
          {
            id: 'product-soothing-baby-oil',
            slug: 'soothing-baby-massage-oil',
            title: 'Soothing Baby Massage Oil',
            description:
              'Coconut oil-based massage oil for everyday skin moisturisation and softness.',
            volume: '200 ml',
            price: 21,
            displayPrice: 'S$21.00',
            rating: 4.95,
            reviewCount: 342,
            image: '/images/soothing-baby-massage-oil.png',
          },
          {
            id: 'product-nourishing-baby-oil',
            slug: 'nourishing-baby-massage-oil-traditional-herbal',
            title: 'Nourishing Baby Massage Oil',
            description:
              'Rich almond oil-based massage oil for skin nourishment and moisturisation.',
            volume: '200 ml',
            price: 41,
            displayPrice: 'S$41.00',
            rating: 4.9,
            reviewCount: 215,
            image: '/images/product-massage.jpg',
          },
          {
            id: 'product-bath-powder',
            slug: 'gentle-baby-bath-powder-nalangu-maavu',
            title: 'Gentle Baby Bath Powder',
            description:
              'Plant-based baby bath powder for everyday skin cleansing and freshness.',
            volume: '250g',
            price: 17,
            displayPrice: 'S$17.00',
            rating: 4.88,
            reviewCount: 198,
            image: '/images/product-bath.jpg',
          },
        ],
      }}
    />
  );
}
