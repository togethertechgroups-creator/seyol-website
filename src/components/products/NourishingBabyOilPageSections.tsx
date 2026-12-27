'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ProductDetailTemplate from './ProductDetailTemplate';

export default function NourishingBabyOilPageSections() {
  const { nourishingOilPageData } = useCmsContent();

  return (
    <ProductDetailTemplate
      config={{
        productId: 'product-nourishing-baby-oil',
        title: 'Nourishing Baby Massage Oil',
        rating: 4.9,
        reviewCount: 215,
        description:
          'Rich almond oil-based massage oil for skin nourishment and suppleness.',
        priceDisplay: '$41.00',
        numericPrice: 41,
        volume: '200 ml',
        defaultImage: '/images/product-massage.jpg',
        slides: nourishingOilPageData?.mediaSlides || [],
        accordionItems: [
          {
            id: 'ingredients',
            title: 'Ingredients',
            bullets: ['Almond Oil'],
          },
          {
            id: 'benefits',
            title: 'Benefits',
            bullets: [
              'Provides rich nourishment to the skin.',
              'Softens and conditions dry, rough skin.',
              'Helps maintain smooth and supple skin.',
            ],
          },
          {
            id: 'how-to-use',
            title: 'How to Use',
            bullets: [
              'Pour the desired amount of oil into a separate container and warm gently using a double boiler method, low heat, or a microwave until comfortably warm to the touch.',
              "Apply onto baby's skin and massage using soft, circular motions.",
            ],
          },
        ],
        faqTitle: nourishingOilPageData?.faqTitle || 'Quick Answers Before You Buy',
        faqs: nourishingOilPageData?.faqs || [],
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
            id: 'product-tummy-roll-on',
            slug: 'colic-relief-tummy-roll-on',
            title: 'Tummy Comfort Roll-On',
            description:
              'Coconut oil-based herbal roll-on for tummy comfort and colic relief.',
            volume: '20 ml',
            price: 18,
            displayPrice: 'S$18.00',
            rating: 4.92,
            reviewCount: 489,
            image: '/images/product-bedtime.jpg',
          },
          {
            id: 'ayurvedic-baby-kajal',
            slug: 'ayurvedic-baby-kajal',
            title: 'Ayurvedic Baby Kajal',
            description: 'Castor oil and almond-based kajal for evil eye protection.',
            volume: '8g',
            price: 18,
            displayPrice: 'S$18.00',
            rating: 4.9,
            reviewCount: 172,
            image: '/images/product-baby-care.jpg',
          },
        ],
      }}
    />
  );
}
