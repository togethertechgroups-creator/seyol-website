'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ProductDetailTemplate from './ProductDetailTemplate';

export default function AyurvedicBabyKajalPageSections() {
  const { ayurvedicKajalPageData } = useCmsContent();

  return (
    <ProductDetailTemplate
      config={{
        productId: 'ayurvedic-baby-kajal',
        title: 'Ayurvedic Baby Kajal',
        rating: 4.9,
        reviewCount: 172,
        description: 'Castor oil and almond-based kajal for evil eye protection.',
        priceDisplay: '$18.00',
        numericPrice: 18,
        volume: '8 g',
        defaultImage: '/images/product-baby-care.jpg',
        slides: ayurvedicKajalPageData?.mediaSlides || [],
        accordionItems: [
          {
            id: 'ingredients',
            title: 'Ingredients',
            bullets: ['Castor Oil and Almond'],
          },
          {
            id: 'benefits',
            title: 'Benefits',
            bullets: [
              'Protects from evil eyes.',
              'Creates bonding moment between baby and caregiver.',
              'Helps relax and sleep deeply.',
            ],
          },
          {
            id: 'how-to-use',
            title: 'How to Use',
            bullets: [
              'After bathing, apply a small dot of kajal to the forehead using a clean fingertip or cotton bud.',
            ],
          },
        ],
        faqTitle: ayurvedicKajalPageData?.faqTitle || 'Quick Answers Before You Buy',
        faqs: ayurvedicKajalPageData?.faqs || [],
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
