'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function NewbornCareClassSections() {
  const { newbornCareClassFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        classIdSlug: 'class-newborn-care',
        classTitle: 'Newborn Care Class for New Parents',
        heroTitlePrefix: "Prepare for Your Baby's",
        heroTitleHighlight: 'First Days and Beyond',
        heroDescription:
          'Learn the essentials of newborn care through a personalised, one-to-one class. From handling, feeding and dressing your baby to understanding their cries and establishing daily routines, our certified childbirth educators and doulas provide proper guidance to help you navigate the early days of parenthood with confidence.',
        heroImage: '/images/training-newborn-care.jpg',
        heroImageAlt: "Prepare for Your Baby's First Days and Beyond — SEYOL Newborn Care Class",
        learnSubtitle:
          'From bringing your baby home for the first time to understanding their everyday needs, learn the essentials of newborn care with easy-to-follow, step-by-step guidance.',
        learnItems: [
          {
            id: 'bringing-newborn-home',
            title: 'Bringing Your Newborn Home',
            description:
              'Preparing for the first day after hospital discharge, establishing daily routines and managing visitors.',
          },
          {
            id: 'newborn-handling-care',
            title: 'Newborn Handling & Personal Care',
            description:
              'Holding and handling your baby, umbilical cord care, nail trimming, diapering, dressing and swaddling.',
          },
          {
            id: 'feeding-essentials',
            title: 'Feeding Essentials',
            description:
              'Understanding feeding needs, breastmilk storage, handling and feeding techniques.',
          },
          {
            id: 'newborn-health-cues-comfort',
            title: 'Newborn Health, Cues & Comfort',
            description:
              'Recognising common newborn health concerns, understanding different types of cries and learning soothing techniques.',
          },
          {
            id: 'traditional-indian-newborn-care',
            title: 'Traditional Indian Newborn Care Practices',
            description:
              'Understanding traditional baby-care practices and incorporating them into modern parenting routines.',
          },
        ],
        rightForYouImage: '/images/newborn-handling.jpg',
        rightForYouImageAlt: 'Newborn Care Class for New Parents',
        rightForYouDescription:
          "Bringing a newborn home comes with many new responsibilities, and knowing what to expect can make the transition into parenthood easier. Our Newborn Care Class provides personalised guidance and clear demonstrations to help you feel more prepared and confident in managing your baby's everyday needs.",
        rightForYouLeadIn: 'Our class is ideal for parents, families and caregivers who are:',
        rightForYouBullets: [
          'Expecting a baby and preparing for the early days of parenthood.',
          'Unfamiliar with essential newborn care techniques.',
          'Unsure about feeding, diapering, dressing and swaddling their baby.',
          "Finding it difficult to understand their baby's cries, cues and needs.",
          'Looking to establish a manageable daily newborn care routine.',
          'Seeking clarity on traditional Indian newborn care practices.',
        ],
        recommendedItems: [
          {
            id: 'baby-massage-bath-class',
            title: 'Traditional Baby Massage & Bath Class',
            description:
              'Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.',
            linkHref: '/classes/traditional-baby-massage-and-bath-workshop',
            actionText: 'Explore Class',
            imgSrc: '/assets4/baby massage.JPG',
            imagePos: 'center center',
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
              'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
            linkHref: '/services/infant-massage-and-bath',
            actionText: 'Explore Service',
            imgSrc: '/assets4/sleeping-newborn-heritage.jpg',
            imagePos: 'center center',
          },
        ],
        faqData: newbornCareClassFaqData,
      }}
    />
  );
}
