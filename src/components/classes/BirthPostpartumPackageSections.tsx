'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function BirthPostpartumPackageSections() {
  const { birthPostpartumPackageFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        isPackage: true,
        classIdSlug: 'package-birth-newborn-postpartum',
        classTitle: 'Birth, Newborn Care & Postpartum Preparation Package',
        heroTitlePrefix: 'From Expecting to',
        heroTitleHighlight: 'Experiencing Parenthood.',
        heroDescription:
          "Prepare for more than just your baby's arrival. Bringing together five essential classes, this package covers childbirth, postpartum recovery, newborn care, traditional baby massage and bathing, breastfeeding and bottle feeding, preparing you for the different stages of early parenthood.",
        heroImage: '/images/pregnancy-bundle.jpg',
        heroImageAlt: 'From Expecting to Experiencing Parenthood. — SEYOL Package',
        inPersonPrice: 955,
        onlinePrice: 615,
        durationText: '5 Sessions x 2 Hours',
        formatText: 'Private, One-to-One Classes',
        learningModeText: 'In-person in Singapore, Online Worldwide.',
        learnSubtitle:
          'Five complementary classes covering the journey from childbirth preparation to postpartum recovery and the everyday care of your newborn.',
        learnItems: [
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
              id: 'comprehensive-learning',
              title: 'Comprehensive Learning',
              description:
                'Prepare for childbirth, maternal recovery and newborn care through a single learning package.',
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
        rightForYouImage: '/images/baby-arrived.jpg',
        rightForYouImageAlt: 'Birth, Newborn Care & Postpartum Preparation Package',
        rightForYouDescription:
          "Preparing for a newborn involves learning a range of new skills, from feeding and soothing to massage and bathing. This package brings these essential areas together, helping you establish everyday baby-care routines before and after your little one's arrival.",
        rightForYouParagraphs: [
          "Preparing for a newborn involves learning a range of new skills, from feeding and soothing to massage and bathing. This package brings these essential areas together, helping you establish everyday baby-care routines before and after your little one's arrival.",
          'Preparing for parenthood involves more than understanding childbirth. From making informed birth decisions to planning your postpartum recovery and caring for your newborn, this package helps you prepare for the changes that come with welcoming a baby.',
        ],
        rightForYouLeadIn: 'Our package is ideal for expectant parents who are:',
        rightForYouBullets: [
          'Preparing for childbirth and exploring their birth options.',
          'Looking to involve their birth partner throughout labour and delivery.',
          'Planning their postpartum recovery and traditional confinement routines.',
          'Looking to develop essential newborn care, massage and bathing skills.',
          'Preparing for breastfeeding, bottle feeding or a combination of both.',
          'Seeking a well-rounded preparation for parenthood at a more affordable price.',
        ],
        recommendedItems: [
          {
            id: 'premium-birth-newborn-nutrition-package',
            title: 'Premium Birth, Newborn Care & Postpartum Nutrition Package',
            description:
              'Most complete learning package, covering prenatal wellness, childbirth preparation, postpartum recovery, maternal nutrition, newborn care and feeding.',
            linkHref: '/classes/premium-birth-newborn-care-and-postpartum-nutrition-package',
            actionText: 'Explore Package',
            imgSrc: '/images/mum-wellness-bundle.jpg',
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
            id: 'birth-doula-support-service',
            title: 'Birth Doula Support',
            description:
              'Personalised support before, during and after birth, including comfort measures, partner support and continuous labour presence.',
            linkHref: '/services/birth-doula-support',
            actionText: 'Explore Service',
            imgSrc: '/assets4/birth-doula-support.jpg',
            imagePos: 'center 20%',
          },
        ],
        faqData: birthPostpartumPackageFaqData,
      }}
    />
  );
}
