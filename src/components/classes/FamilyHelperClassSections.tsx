'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function FamilyHelperClassSections() {
  const { familyHelperClassFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        classIdSlug: 'class-partner-prep',
        classTitle: 'Family & Helper Newborn Care Class',
        heroTitlePrefix: 'It Does Takes a Village,',
        heroTitleHighlight: "Let's Prepare Yours",
        heroDescription:
          "Prepare the people who will be part of your baby's everyday care through a personalised, one-to-one class. From supporting the mother and assisting with newborn care to managing household responsibilities, maintaining hygiene and respecting parental preferences, equip your family members and helpers with the practical skills to work together confidently.",
        heroImage: '/images/training-family-communication.jpg',
        heroImageAlt: "It Does Takes a Village, Let's Prepare Yours — SEYOL Class",
        inPersonPrice: 175,
        onlinePrice: 110,
        durationText: '2 Hours',
        learnSubtitle:
          'From understanding caregiving responsibilities to managing everyday household routines, learn different ways to provide coordinated support for both mother and baby.',
        learnItems: [
          {
            id: 'supporting-mother-confinement',
            title: 'Supporting the Mother During Confinement',
            description:
              "Understanding the mother's needs during the first 40 days, providing emotional support and assisting with breastfeeding and daily activities.",
          },
          {
            id: 'newborn-care-caregiving-responsibilities',
            title: 'Newborn Care & Caregiving Responsibilities',
            description:
              'Understanding everyday newborn care duties, organising baby essentials and sharing nighttime care responsibilities.',
          },
          {
            id: 'household-management-hygiene',
            title: 'Household Management & Hygiene',
            description:
              "Maintaining personal hygiene, keeping the baby's environment clean and managing household chores around newborn care.",
          },
          {
            id: 'communication-boundaries-family-dynamics',
            title: 'Communication, Boundaries & Family Dynamics',
            description:
              'Following parental instructions, respecting privacy and preferences, managing differences in caregiving opinions and communicating updates effectively.',
          },
          {
            id: 'caregiver-wellbeing-teamwork',
            title: 'Caregiver Well-being & Teamwork',
            description:
              'Managing caregiving stress, recognising fatigue, balancing responsibilities and ensuring adequate rest while working together as a care team.',
          },
        ],
        rightForYouImage: '/images/newborn-handling.jpg',
        rightForYouImageAlt: 'Family & Helper Newborn Care Class',
        rightForYouDescription:
          'Welcoming a newborn often involves the support of family members and helpers, each bringing different experiences and approaches to caregiving. Our Family & Helper Newborn Care Class provides guidance to help everyone understand their responsibilities, respect parental preferences and work together in caring for both mother and baby.',
        rightForYouLeadIn: 'Our class is ideal for partners, family members and helpers who are:',
        rightForYouBullets: [
          'Preparing to support a mother and her newborn after childbirth.',
          'Looking to equip their domestic helper with essential newborn care knowledge.',
          'Grandparents looking to refresh their baby-care knowledge and practices.',
          'Unsure about their roles and responsibilities during the confinement period.',
          'Looking to establish consistent caregiving routines and improve communication.',
          'Seeking to create a supportive and well-coordinated home environment for mother and baby.',
        ],
        recommendedItems: [
          {
            id: 'baby-massage-bath-class',
            title: 'Traditional Baby Massage & Bath Class',
            description:
              'Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.',
            linkHref: '/classes/traditional-baby-massage-and-bath-workshop',
            actionText: 'Explore Class',
            imgSrc: '/images/training-baby-bathing.jpg',
            imagePos: 'center 25%',
          },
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
            id: 'hourly-newborn-support',
            title: 'Hourly Newborn Support',
            description:
              'Flexible newborn care by the hour to support recovering parents.',
            linkHref: '/services/hourly-newborn-support',
            actionText: 'Explore Service',
            imgSrc: '/assets4/hourly-newborn-support.jpg',
            imagePos: 'center 25%',
          },
        ],
        faqData: familyHelperClassFaqData,
      }}
    />
  );
}
