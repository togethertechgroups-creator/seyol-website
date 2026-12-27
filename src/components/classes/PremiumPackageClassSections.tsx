'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function PremiumPackageClassSections() {
  const { premiumPackageFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        isPackage: true,
        classIdSlug: 'package-premium-holistic',
        classTitle: 'Premium Birth, Newborn Care & Postpartum Nutrition Package',
        heroTitlePrefix: 'From the First Trimester to',
        heroTitleHighlight: 'the Fourth.',
        heroDescription:
          'Our most comprehensive learning package brings together seven essential classes covering prenatal movement, maternal nutrition, childbirth preparation, postpartum recovery, newborn care, traditional baby massage and bathing, and feeding. A complete learning experience designed to support you throughout pregnancy and the early months of parenthood.',
        heroImage: '/images/mum-wellness-bundle.jpg',
        heroImageAlt: 'From the First Trimester to the Fourth. — SEYOL Package',
        inPersonPrice: 1170,
        onlinePrice: 795,
        durationText: '8 Sessions, totalling 15 Hours',
        formatText: 'Private, One-to-One Classes',
        learningModeText: 'Hybrid in Singapore, Online Worldwide.',
        learnSubtitle:
          'Seven complementary classes offering our most complete preparation for pregnancy, childbirth, postpartum recovery and early parenthood.',
        learnItems: [
          {
            id: 'prenatal-movement-comfort-class',
            title: 'Prenatal Movement & Comfort Class',
            description:
              'Learn prenatal yoga, pregnancy-safe exercises, breathing and relaxation, birth-ball movements and positioning techniques for comfort.',
            linkText: 'Explore Class',
            linkHref: '/classes/prenatal-movement-and-pelvic-comfort',
          },
          {
            id: 'pregnancy-postpartum-nutrition-class',
            title: 'Pregnancy & Postpartum Nutrition Class',
            description:
              'Learn nutrition for pregnancy and postpartum recovery, including balanced meals, traditional ingredients and everyday food planning tips.',
            linkText: 'Explore Class',
            linkHref: '/classes/pregnancy-to-postpartum-traditional-nourishment',
          },
          {
            id: 'birth-preparation-class',
            title: 'Birth Preparation Class',
            description:
              'Learn about labour stages, birth options, partner support, comfort techniques, hospital preparation and practical ways to prepare for birth.',
            linkText: 'Explore Class',
            linkHref: '/classes/preparing-for-birth-with-seyol',
          },
          {
            id: 'postpartum-confinement-prep-class',
            title: 'Postpartum & Confinement Preparation Class',
            description:
              'Learn how to prepare for postpartum recovery, traditional mother care, confinement routines, nutrition, rest and everyday recovery support.',
            linkText: 'Explore Class',
            linkHref: '/classes/postpartum-and-confinement-preparation',
          },
          {
            id: 'newborn-care-class-new-parents',
            title: 'Newborn Care Class for New Parents',
            description:
              'Understand newborn handling, umbilical cord care, diapering, dressing, swaddling, daily routines and soothing techniques.',
            linkText: 'Explore Class',
            linkHref: '/classes/newborn-care-essentials-for-modern-parents',
          },
          {
            id: 'traditional-baby-massage-bath-class',
            title: 'Traditional Baby Massage & Bath Class',
            description:
              "Understanding the mother's needs during the first 40 days, providing emotional support and assisting with breastfeeding and daily activities.",
            linkText: 'Explore Class',
            linkHref: '/classes/traditional-baby-massage-and-bath-workshop',
          },
          {
            id: 'breastfeeding-bottle-feeding-class',
            title: 'Breastfeeding & Bottle Feeding Class',
            description:
              'Understand lactation, breastfeeding positions, bottle feeding, pumping, breastmilk storage and formula preparation.',
            linkText: 'Explore Class',
            linkHref: '/classes/breastfeeding-and-bottle-feeding-basics',
          },
        ],
        whyPackageSection: {
          titlePrefix: 'Why Learn',
          titleHighlight: 'With a Package?',
          description:
            'Birth, postpartum recovery and newborn care are interconnected stages of parenthood. Learning about them together allows you to prepare not only for delivery but also for the weeks that follow.',
          benefits: [
            {
              id: 'save-when-you-bundle',
              title: 'Save When You Bundle',
              description:
                'Book your classes together for less than the individual class prices.',
              iconKey: 'save',
            },
            {
              id: 'complete-parenthood-preparation',
              title: 'Complete Parenthood Preparation',
              description:
                'Cover prenatal wellness, childbirth, postpartum recovery and newborn care in one package.',
              iconKey: 'comprehensive',
            },
            {
              id: 'flexible-scheduling',
              title: 'Flexible Scheduling',
              description:
                'Arrange your sessions around your availability and stage of parenthood.',
              iconKey: 'flexible',
            },
          ],
        },
        rightForYouImage: '/images/newborn-bundle.jpg',
        rightForYouImageAlt: 'Premium Birth, Newborn Care & Postpartum Nutrition Package',
        rightForYouDescription:
          'From the early stages of pregnancy to the first months after childbirth, each stage brings different needs and responsibilities. This package is designed for parents seeking complete preparation, with equal attention to maternal well-being, childbirth and newborn care.',
        rightForYouLeadIn: 'Our package is ideal for expectant parents who are:',
        rightForYouBullets: [
          'Looking to prepare for pregnancy, childbirth and early parenthood through one complete learning package.',
          'Interested in prenatal movement, relaxation techniques and managing pregnancy discomforts.',
          'Seeking to understand their nutritional needs during pregnancy, postpartum recovery and breastfeeding.',
          'Preparing for childbirth and exploring their birth options.',
          'Planning their postpartum recovery, confinement routines and everyday newborn care.',
          'Looking to gain comprehensive knowledge across seven essential classes at a more affordable price.',
        ],
        recommendedItems: [
          {
            id: 'birth-newborn-postpartum-package',
            title: 'Birth, Newborn Care & Postpartum Preparation Package',
            description:
              'Comprehensive preparation for parents covering childbirth, postpartum recovery, traditional baby massage, newborn care and feeding.',
            linkHref: '/classes/birth-newborn-care-and-postpartum-preparation-package',
            actionText: 'Explore Package',
            imgSrc: '/images/pregnancy-bundle.jpg',
            imagePos: 'center 25%',
          },
          {
            id: 'family-helper-class',
            title: 'Family & Helper Newborn Care Class',
            description:
              'Newborn care training for family members and helpers, covering safe handling, swaddling, burping, soothing and everyday baby-care routines.',
            linkHref: '/classes/partner-and-family-preparation-for-baby',
            actionText: 'Explore Class',
            imgSrc: '/images/training-family-communication.jpg',
            imagePos: 'center 25%',
          },
          {
            id: 'mother-baby-combo-packages',
            title: 'Mother & Baby Combo Packages',
            description:
              'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
            linkHref: '/services/mother-and-baby-combo-packages',
            actionText: 'Explore Package',
            imgSrc: '/assets4/mother-and-baby.jpg',
            imagePos: 'center 25%',
          },
        ],
        faqData: premiumPackageFaqData,
      }}
    />
  );
}
