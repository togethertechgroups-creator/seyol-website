'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function NutritionClassSections() {
  const { nutritionClassFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        classIdSlug: 'class-nourishment',
        classTitle: 'Pregnancy & Postpartum Nutrition Class',
        heroTitlePrefix: 'Nourish Your Body',
        heroTitleHighlight: 'Through Every Change',
        heroDescription:
          'Understand your changing nutritional needs during pregnancy and after childbirth through a personalised, one-to-one class. From essential nutrients and balanced meal planning to traditional Indian confinement foods and breastfeeding nutrition, learn how to make informed dietary choices that support your well-being and postpartum recovery.',
        heroImage: '/images/sey-ingredients.jpg',
        heroImageAlt: 'Nourish Your Body Through Every Change — SEYOL Class',
        onlineOnly: true,
        onlinePrice: 110,
        durationText: '2 Hours',
        learningModeText: 'Available Online Worldwide.',
        learnSubtitle:
          'From understanding your changing nutritional requirements to preparing traditional confinement meals, gain knowledge to nourish your body during pregnancy and after childbirth.',
        learnItems: [
          {
            id: 'nutrition-during-pregnancy',
            title: 'Nutrition During Pregnancy',
            description:
              'Understanding nutritional requirements, essential nutrients, vitamins, supplements and foods to include or avoid.',
          },
          {
            id: 'dietary-management-pregnancy-discomforts',
            title: 'Dietary Management of Pregnancy Discomforts',
            description:
              'Exploring dietary choices to manage common pregnancy discomforts such as nausea, constipation and heartburn.',
          },
          {
            id: 'postpartum-breastfeeding-nutrition',
            title: 'Postpartum & Breastfeeding Nutrition',
            description:
              'Understanding nutritional needs after childbirth, foods that support recovery and healing, and dietary requirements during breastfeeding.',
          },
          {
            id: 'traditional-indian-confinement-food',
            title: 'Traditional Indian Confinement Food',
            description:
              'Exploring traditional confinement foods, herbs, spices, their uses and foods to limit during confinement.',
          },
          {
            id: 'meal-planning-food-preparation',
            title: 'Meal Planning & Food Preparation',
            description:
              'Learning balanced meal planning, portion sizes, hydration, suitable beverages and traditional confinement food preparation and cooking.',
          },
        ],
        rightForYouImage: '/images/sey-mother-care.jpg',
        rightForYouImageAlt: 'Pregnancy & Postpartum Nutrition Class',
        rightForYouDescription:
          "Nutritional needs change throughout pregnancy and after childbirth, and knowing what to eat can become confusing with so much conflicting advice available. Our Pregnancy & Postpartum Nutrition Class provides personalised guidance to help you understand your body's nutritional needs and make informed dietary choices.",
        rightForYouLeadIn: 'Our class is ideal for expectant and new mothers who are:',
        rightForYouBullets: [
          'Unsure about what foods to include or avoid during pregnancy.',
          'Looking to understand their changing nutritional requirements.',
          'Seeking dietary guidance to manage common pregnancy discomforts.',
          'Preparing for postpartum recovery and breastfeeding.',
          'Interested in traditional Indian confinement foods, herbs and spices.',
          'Looking for practical guidance on meal planning, portion sizes and confinement food preparation.',
        ],
        recommendedItems: [
          {
            id: 'postpartum-prep-class',
            title: 'Postpartum & Confinement Preparation Class',
            description:
              'Learn how to prepare for postpartum recovery, traditional mother care, confinement routines, nutrition, rest and everyday recovery support.',
            linkHref: '/classes/postpartum-and-confinement-preparation',
            actionText: 'Explore Class',
            imgSrc: '/images/preparing-postpartum.jpg',
            imagePos: 'center 25%',
          },
          {
            id: 'breastfeeding-class',
            title: 'Breastfeeding & Bottle Feeding Class',
            description:
              'Learn breast preparation, latching techniques, breastfeeding and bottle-feeding positions, bottle types, sterilisation and feeding demonstrations.',
            linkHref: '/classes/breastfeeding-and-bottle-feeding-basics',
            actionText: 'Explore Class',
            imgSrc: '/assets4/lactation-support.jpeg',
            imagePos: 'center 25%',
          },
          {
            id: 'confinement-nanny-service',
            title: 'Stay-In Confinement Nanny Support',
            description:
              'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
            linkHref: '/services/stay-in-confinement-nanny-support',
            actionText: 'Explore Service',
            imgSrc: '/assets4/stay-in-confinement-nanny.jpg',
            imagePos: 'center 25%',
          },
        ],
        faqData: nutritionClassFaqData,
      }}
    />
  );
}
