'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function NewbornPackageClassSections() {
  const { newbornPackageFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        isPackage: true,
        classIdSlug: 'package-newborn-massage-bath-feeding',
        classTitle: 'Newborn Care, Massage, Bath & Feeding Class Package',
        heroTitlePrefix: 'From Feeding to Bathing,',
        heroTitleHighlight: 'Covering the Essentials.',
        heroDescription:
          'Prepare for life with your newborn through three complementary classes covering daily newborn care, traditional massage and bathing, breastfeeding and bottle feeding, all brought together in one comprehensive learning package.',
        heroImage: '/images/baby-massage-bundle.jpg',
        heroImageAlt: 'From Feeding to Bathing, Covering the Essentials. — SEYOL Package',
        inPersonPrice: 510,
        onlinePrice: 315,
        durationText: '3 Sessions x 2 Hours',
        formatText: 'Private, One-to-One Classes',
        learningModeText: 'In-person in Singapore, Online Worldwide.',
        learnSubtitle:
          'Three complementary classes covering the essential aspects of newborn care, bringing together traditional practices and modern parenting knowledge in one package.',
        learnItems: [
          {
            id: 'traditional-baby-massage-bath-class',
            title: 'Traditional Baby Massage & Bath Class',
            description:
              "Understanding the mother's needs during the first 40 days, providing emotional support and assisting with breastfeeding and daily activities.",
            linkText: 'Explore Class',
            linkHref: '/classes/traditional-baby-massage-and-bath-workshop',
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
            "Newborn care, massage, bathing and feeding are closely connected. Learning them together provides a more complete understanding of your baby's everyday needs rather than approaching each aspect separately.",
          benefits: [
            {
              id: 'save-when-you-bundle',
              title: 'Save When You Bundle',
              description:
                'Book your classes together for less than the individual class prices.',
              iconKey: 'save',
            },
            {
              id: 'comprehensive-learning',
              title: 'Comprehensive Learning',
              description:
                'Cover multiple aspects of newborn care through one coordinated learning experience.',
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
        rightForYouImage: '/assets4/mother-and-baby.jpg',
        rightForYouImageAlt: 'Newborn Care, Massage, Bath & Feeding Class Package',
        rightForYouDescription:
          "Preparing for a newborn involves learning a range of new skills, from feeding and soothing to massage and bathing. This package brings these essential areas together, helping you establish everyday baby-care routines before and after your little one's arrival.",
        rightForYouLeadIn: 'Our package is ideal for expectant and new parents who are:',
        rightForYouBullets: [
          'Preparing to welcome their first baby.',
          'Looking to refresh their newborn care knowledge before welcoming another child.',
          'Interested in learning traditional Indian baby massage and bathing techniques.',
          'Preparing for breastfeeding, bottle feeding or a combination of both.',
          "Looking to establish daily routines and better understand their baby's needs.",
          'Seeking a comprehensive learning experience at a more affordable price.',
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
            id: 'signature-infant-massage-bath',
            title: 'Signature Infant Massage & Bath',
            description:
              'Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.',
            linkHref: '/services/infant-massage-and-bath',
            actionText: 'Explore Service',
            imgSrc: '/assets4/baby bath.jpg',
            imagePos: 'center 25%',
          },
        ],
        faqData: newbornPackageFaqData,
      }}
    />
  );
}
