'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ProductDetailTemplate from './ProductDetailTemplate';

export default function SoothingBabyOilPageSections() {
  const { soothingOilPageData } = useCmsContent();

  return (
    <ProductDetailTemplate
      config={{
        productId: 'product-soothing-baby-oil',
        title: 'Soothing Baby Massage Oil',
        rating: 4.95,
        reviewCount: 342,
        description:
          'Coconut oil-based massage oil for everyday skin moisturisation and softness.',
        priceDisplay: '$21.00',
        numericPrice: 21,
        volume: '200 ml',
        defaultImage: '/images/soothing-baby-massage-oil.png',
        slides: soothingOilPageData?.mediaSlides || [],
        accordionItems: [
          {
            id: 'ingredients',
            title: 'Ingredients',
            bullets: ['Coconut Oil'],
          },
          {
            id: 'benefits',
            title: 'Benefits',
            bullets: [
              'Provides everyday skin moisturisation',
              'Helps maintain soft and smooth skin',
              'Offers a light, easy-to-spread texture',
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
        faqTitle: soothingOilPageData?.faqTitle || 'Quick Answers Before You Buy',
        faqs: soothingOilPageData?.faqs || [],
        recommendedProducts: [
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
