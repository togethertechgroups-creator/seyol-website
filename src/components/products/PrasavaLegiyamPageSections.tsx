'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ProductDetailTemplate from './ProductDetailTemplate';

export default function PrasavaLegiyamPageSections() {
  const { prasavaLegiyamPageData } = useCmsContent();

  return (
    <ProductDetailTemplate
      config={{
        productId: 'traditional-prasava-legiyam',
        title: 'Traditional Prasava Legiyam',
        rating: 4.9,
        reviewCount: 265,
        description:
          'Herbal paste for improved digestive comfort and maternal well-being.',
        priceDisplay: '$45.00',
        numericPrice: 45,
        volume: '250 g',
        defaultImage: '/images/sey-ingredients.jpg',
        slides: prasavaLegiyamPageData?.mediaSlides || [],
        accordionItems: [
          {
            id: 'ingredients',
            title: 'Ingredients',
            bullets: [
              'Liquorice Root, Dried Ginger, Black Cumin, Sweet Flag, Haritaki, Black Pepper, Cumin and Other Selected Herbs',
            ],
          },
          {
            id: 'benefits',
            title: 'Benefits',
            bullets: [
              'Supports digestion and helps ease bloating.',
              'Helps relieve digestive discomfort and trapped wind.',
              'Supports maternal well-being during postpartum recovery.',
            ],
          },
          {
            id: 'how-to-use',
            title: 'How to Use',
            bullets: ['Take half a teaspoon of Prasava Legiyam in the afternoon after lunch.'],
          },
        ],
        faqTitle: prasavaLegiyamPageData?.faqTitle || 'Quick Answers Before You Buy',
        faqs: prasavaLegiyamPageData?.faqs || [],
        recommendedProducts: [
          {
            id: 'product-restorative-oil',
            slug: 'restorative-mother-postpartum-massage-oil',
            title: 'Restorative Mother Massage Oil',
            description:
              'Coconut and almond oil blend for skin nourishment and massage relaxation.',
            volume: '200 ml',
            price: 41,
            displayPrice: 'S$41.00',
            rating: 4.96,
            reviewCount: 280,
            image: '/images/product-mom.jpg',
          },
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
