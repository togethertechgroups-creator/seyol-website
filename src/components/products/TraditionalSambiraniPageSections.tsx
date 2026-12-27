'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ProductDetailTemplate from './ProductDetailTemplate';

export default function TraditionalSambiraniPageSections() {
  const { sambiraniPageData } = useCmsContent();

  return (
    <ProductDetailTemplate
      config={{
        productId: 'traditional-sambirani-set',
        title: 'Traditional Sambirani Care Set',
        rating: 4.75,
        reviewCount: 146,
        description: 'Complete Sambirani set for aromatic treatment and relaxation.',
        priceDisplay: '$45.00',
        numericPrice: 45,
        defaultImage: '/images/routine-bedtime.jpg',
        slides: sambiraniPageData?.mediaSlides || [],
        accordionItems: [
          {
            id: 'includes',
            title: 'Includes',
            bullets: [
              'Coconut Shell / Charcoal',
              'Sambirani Holder',
              'Paal Sambirani Powder',
            ],
          },
          {
            id: 'benefits',
            title: 'Benefits',
            bullets: [
              'Releases a rich and distinctive Sambirani fragrance.',
              'Creates a refreshing and relaxing atmosphere.',
              'Complements Indian post-bath care rituals.',
            ],
          },
          {
            id: 'how-to-use',
            title: 'How to Use',
            bullets: [
              'Place the coconut shell or charcoal in the Sambirani holder and light it until it glows red.',
              'Gradually sprinkle a small amount of Paal Sambirani powder over the heated charcoal to release its fragrance.',
              'Use in a well-ventilated space away.',
            ],
          },
        ],
        faqTitle: sambiraniPageData?.faqTitle || 'Quick Answers Before You Buy',
        faqs: sambiraniPageData?.faqs || [],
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
        ],
      }}
    />
  );
}
