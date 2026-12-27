'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ProductDetailTemplate from './ProductDetailTemplate';

export default function GentleBathPowderPageSections() {
  const { bathPowderPageData } = useCmsContent();

  return (
    <ProductDetailTemplate
      config={{
        productId: 'product-bath-powder',
        title: 'Gentle Baby Bath Powder',
        rating: 4.88,
        reviewCount: 198,
        description:
          'Plant-based baby bath powder for everyday skin cleansing and freshness.',
        priceDisplay: '$17.00',
        numericPrice: 17,
        volume: '250g',
        defaultImage: '/images/product-bath.jpg',
        slides: bathPowderPageData?.mediaSlides || [],
        accordionItems: [
          {
            id: 'ingredients',
            title: 'Ingredients',
            bullets: ['Chickpea Flour, Rice Flour and Green Gram Flour'],
          },
          {
            id: 'benefits',
            title: 'Benefits',
            bullets: [
              'Cleanses the skin and removes excess oil.',
              'Helps maintain soft and smooth skin.',
              'Provides a soap-free bathing alternative.',
            ],
          },
          {
            id: 'how-to-use',
            title: 'How to Use',
            bullets: [
              'Mix the required amount of bath powder with breastmilk or water to form a smooth paste.',
              "Apply to the baby's body during bath time and rinse thoroughly with lukewarm water.",
              'Avoid the eyes, nose and mouth.',
            ],
          },
        ],
        faqTitle: bathPowderPageData?.faqTitle || 'Quick Answers Before You Buy',
        faqs: bathPowderPageData?.faqs || [],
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
