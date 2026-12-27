'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function BabyMassageClassSections() {
  const { babyMassageClassFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        classIdSlug: 'class-baby-massage',
        classTitle: 'Traditional Baby Massage & Bath Class',
        heroTitlePrefix: 'Learn the Art of',
        heroTitleHighlight: 'Traditional Baby Care',
        heroDescription:
          "Discover the traditional Indian techniques of baby massage and bathing through a personalised, one-to-one class. Guided by our certified childbirth educators and doulas, learn step-by-step and build the confidence to make massage and bath time a part of your baby's daily routine.",
        heroImage: '/assets4/baby massage.JPG',
        heroImageAlt: 'Learn the Art of Traditional Baby Care — SEYOL Class',
        learnSubtitle:
          "From preparing your baby's massage and bath essentials to learning traditional massage techniques, this class takes you through the entire routine with easy-to-follow, step-by-step guidance.",
        learnItems: [
          {
            id: 'preparing-massage-bath',
            title: 'Preparing for Massage & Bath',
            description:
              'Essential items, preparation and setting up a comfortable space for your baby.',
          },
          {
            id: 'choosing-massage-oil',
            title: 'Choosing the Right Massage Oil',
            description:
              'Where to sit, how to position your baby and different massage setups.',
          },
          {
            id: 'positioning-setup',
            title: 'Positioning & Massage Setup',
            description:
              'Understand your available options and make decisions that align with your needs and preferences.',
          },
          {
            id: 'traditional-full-body-massage',
            title: 'Traditional Full-Body Baby Massage',
            description:
              "Step-by-step demonstration of traditional Indian massage strokes for each part of your baby's body.",
          },
          {
            id: 'baby-bathing',
            title: 'Baby Bathing',
            description:
              'Different bathing methods, including traditional Indian lap bathing and modern bath setups.',
          },
        ],
        rightForYouImage: '/assets4/baby bath.jpg',
        rightForYouImageAlt: 'Traditional Baby Massage & Bath Class',
        rightForYouDescription:
          'Learning how to massage and bathe your baby can feel overwhelming, especially when you are unsure where to begin. Our Traditional Baby Massage & Bath Class provides personalised guidance and clear demonstrations to help you develop the skills and confidence to care for your baby independently.',
        rightForYouLeadIn: 'Our class is ideal for parents, families and caregivers who are:',
        rightForYouBullets: [
          "Preparing for their baby's arrival.",
          'Unfamiliar with baby massage and bathing techniques.',
          'Interested in learning traditional Indian baby-care practices.',
          'Unsure about which massage oils, bath essentials and setups to use.',
          'Looking to establish a regular massage and bath routine for their baby.',
          'Seeking professional guidance to improve their existing baby-care techniques.',
        ],
        recommendedItems: [
          {
            id: 'newborn-care-class',
            title: 'Newborn Care Class For New Parents',
            description:
              'Develop practical skills in newborn feeding, diapering, bathing, soothing and everyday care to confidently navigate the early days of parenthood.',
            linkHref: '/classes/newborn-care-essentials-for-modern-parents',
            actionText: 'Explore Class',
            imgSrc: '/images/training-newborn-care.jpg',
            imagePos: 'center 25%',
          },
          {
            id: 'breastfeeding-class',
            title: 'Breastfeeding & Bottle Feeding Class',
            description:
              'Learn breast preparation, latching techniques, breastfeeding and bottle-feeding positions, bottle types, sterilisation and feeding demonstrations.',
            linkHref: '/classes/breastfeeding-and-bottle-feeding-basics',
            actionText: 'Explore Class',
            imgSrc: '/images/preparing-for-baby.jpg',
            imagePos: 'center 25%',
          },
          {
            id: 'signature-infant-massage',
            title: 'Signature Infant Massage & Bath',
            description:
              'Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.',
            linkHref: '/services/infant-massage-and-bath',
            actionText: 'Explore Service',
            imgSrc: '/assets4/sleeping-newborn-heritage.jpg',
            imagePos: 'center center',
          },
        ],
        faqData: babyMassageClassFaqData,
      }}
    />
  );
}
