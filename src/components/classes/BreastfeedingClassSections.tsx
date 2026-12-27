'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function BreastfeedingClassSections() {
  const { breastfeedingClassFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        classIdSlug: 'class-breastfeeding',
        classTitle: 'Breastfeeding & Bottle Feeding Class',
        heroTitlePrefix: 'Every Feeding Journey',
        heroTitleHighlight: 'Begins with Understanding',
        heroDescription:
          "Prepare for your baby's feeding journey through a personalised, one-to-one class. From breastfeeding and bottle feeding techniques to pumping, breastmilk storage and understanding your baby's nutritional needs, our certified childbirth educators and doulas provide guidance to help you make informed feeding choices with confidence.",
        heroImage: '/assets4/lactation-support.jpeg',
        heroImageAlt: 'Every Feeding Journey Begins with Understanding — SEYOL Class',
        inPersonPrice: 175,
        onlinePrice: 110,
        durationText: '2 Hours',
        learnSubtitle:
          "From understanding how breastmilk is produced to recognising your baby's feeding needs, gain practical knowledge to navigate your feeding journey with confidence.",
        learnItems: [
          {
            id: 'understanding-lactation',
            title: 'Understanding Lactation',
            description:
              'Understanding breastmilk production, milk supply and the changes that occur during your breastfeeding journey.',
          },
          {
            id: 'breastfeeding-techniques',
            title: 'Breastfeeding Techniques',
            description:
              'Learning breastfeeding positions, proper latching techniques and managing common breastfeeding challenges.',
          },
          {
            id: 'bottle-feeding-formula-essentials',
            title: 'Bottle Feeding & Formula Essentials',
            description:
              'Understanding bottle feeding techniques, formula preparation and introducing bottle feeds.',
          },
          {
            id: 'pumping-storage-handling',
            title: 'Breastmilk Pumping, Storage & Handling',
            description:
              'Learning pumping techniques, breastmilk collection, storage, thawing and preparation for feeding.',
          },
          {
            id: 'babys-feeding-needs',
            title: "Understanding Your Baby's Feeding Needs",
            description:
              'Recognising hunger and fullness cues, monitoring feeding patterns, urine output and bowel movements.',
          },
        ],
        rightForYouImage: '/assets4/lactation-care.jpg',
        rightForYouImageAlt: 'Breastfeeding & Bottle Feeding Class',
        rightForYouDescription:
          "Feeding your baby can come with many questions, especially when navigating different feeding methods and advice. Our Breastfeeding & Bottle Feeding Class provides personalised guidance to help you understand your feeding options, recognise your baby's needs and establish a feeding routine that works for you and your baby.",
        rightForYouLeadIn: 'Our class is ideal for expectant and new parents who are:',
        rightForYouBullets: [
          "Preparing for their baby's feeding journey before childbirth.",
          'Unfamiliar with breastfeeding and bottle feeding techniques.',
          'Unsure about latching, breastfeeding positions or breastmilk supply.',
          'Looking to understand pumping, breastmilk storage and handling.',
          'Planning to introduce bottle feeding or combine different feeding methods.',
          'Unsure whether their baby is receiving enough milk.',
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
            id: 'nutrition-class',
            title: 'Pregnancy & Postpartum Nutrition Class',
            description:
              'Learn nutrition for pregnancy and postpartum recovery, including balanced meals, traditional ingredients and everyday food planning tips.',
            linkHref: '/classes/pregnancy-to-postpartum-traditional-nourishment',
            actionText: 'Explore Class',
            imgSrc: '/images/sey-ingredients.jpg',
            imagePos: 'center center',
          },
          {
            id: 'lactation-feeding-support',
            title: 'Lactation & Feeding Support',
            description:
              'Personalised breastfeeding support covering latch, feeding positions, pumping, milk storage and common feeding concerns.',
            linkHref: '/services/lactation-and-breastfeeding-support',
            actionText: 'Explore Service',
            imgSrc: '/assets4/lactation-support.jpeg',
            imagePos: 'center 25%',
          },
        ],
        faqData: breastfeedingClassFaqData,
      }}
    />
  );
}
