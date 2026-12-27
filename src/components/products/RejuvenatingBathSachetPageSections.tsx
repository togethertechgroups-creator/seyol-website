'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ProductDetailTemplate from './ProductDetailTemplate';

export default function RejuvenatingBathSachetPageSections() {
  const { bathSachetPageData } = useCmsContent();

  return (
    <ProductDetailTemplate
      config={{
        productId: 'product-bath-sachet',
        title: 'Rejuvenating Herbal Bath Sachet',
        rating: 4.89,
        reviewCount: 164,
        description:
          'Herbal and floral blend for refreshing baths and postpartum rejuvenation.',
        priceDisplay: '$45.00',
        numericPrice: 45,
        volume: '15 Sachets',
        defaultImage: '/images/routine-bath.jpg',
        slides: bathSachetPageData?.mediaSlides || [],
        accordionItems: [
          {
            id: 'ingredients',
            title: 'Ingredients',
            bullets: [
              "Holy Basil, Tanner's Cassia Flower, Neem Leaf, Bermuda Grass, Hibiscus, Rose, Vetiver Root and Other Selected Herbs",
            ],
          },
          {
            id: 'benefits',
            title: 'Benefits',
            bullets: [
              'Helps cleanse and refresh the skin.',
              'Promotes body relaxation and rejuvenation.',
              'Enhances the bathing experience with natural herbal aromas.',
            ],
          },
          {
            id: 'how-to-use',
            title: 'How to Use',
            bullets: [
              'Method 1: Prepare 2.5 litres of hot water in a pail. Remove the sachet from its protective pouch and place it into the water. Allow it to steep for 30–40 minutes before use.',
              'Method 2: Prepare 1.5 litres of water in a pot. Remove the sachet from its protective pouch and place it into the water. Cover and bring to a rolling boil for 5 minutes.',
              'Allow the prepared herbal water to cool to a comfortable temperature.',
              'After your usual shower, pour the herbal water over your body and hair, if desired.',
              'Finish with a final rinse using clean water.',
            ],
          },
        ],
        faqTitle: bathSachetPageData?.faqTitle || 'Quick Answers Before You Buy',
        faqs: bathSachetPageData?.faqs || [],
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
