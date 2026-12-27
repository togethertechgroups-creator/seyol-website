'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function PostpartumClassSections() {
  const { postpartumClassFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        classIdSlug: 'class-postpartum-prep',
        classTitle: 'Postpartum & Confinement Preparation Class',
        heroTitlePrefix: 'Preparing for Birth Is Important.',
        heroTitleHighlight: 'So Is Preparing for Recovery.',
        heroDescription:
          'Learn how to prepare for your postpartum recovery through a personalised, one-to-one class. From traditional Ayurvedic postpartum massage and herbal baths to abdominal binding, personal hygiene and confinement practices, our certified childbirth educators and doulas guide you in preparing for the crucial weeks following childbirth.',
        heroImage: '/images/preparing-postpartum.jpg',
        heroImageAlt:
          'Preparing for Birth Is Important. So Is Preparing for Recovery. — SEYOL Class',
        learnSubtitle:
          'From traditional confinement practices to everyday maternal care, learn how to prepare for your postpartum recovery with practical, easy-to-follow guidance.',
        learnItems: [
          {
            id: 'traditional-ayurvedic-massage',
            title: 'Traditional Ayurvedic Postpartum Massage',
            description:
              'Understanding the importance of postpartum massage, its benefits and traditional care techniques.',
          },
          {
            id: 'traditional-herbal-bathing',
            title: 'Traditional Herbal Bathing',
            description:
              'Understanding the use of herbs, preparation methods and traditional postpartum bathing practices.',
          },
          {
            id: 'abdominal-binding',
            title: 'Abdominal Binding',
            description:
              'Learning different tummy wrapping techniques and abdominal support options for postpartum recovery.',
          },
          {
            id: 'clothing-personal-hygiene',
            title: 'Postpartum Clothing & Personal Hygiene',
            description:
              'Choosing suitable clothing, selecting maternity sanitary pads and maintaining personal hygiene after childbirth.',
          },
          {
            id: 'wellbeing-during-confinement',
            title: 'Well-being During Confinement',
            description:
              'Understanding common postpartum concerns, preventive care measures and maintaining overall well-being throughout the confinement period.',
          },
        ],
        rightForYouImage: '/assets4/Postpartum Massage & Wrap.JPG',
        rightForYouImageAlt: 'Postpartum & Confinement Preparation Class',
        rightForYouDescription:
          "While much of pregnancy is spent preparing for your baby's arrival, preparing for your own recovery is equally important. Our Postpartum & Confinement Preparation Class provides personalised guidance to help you understand your body's needs, traditional confinement practices and everyday self-care following childbirth.",
        rightForYouLeadIn: 'Our class is ideal for expectant and new mothers who are:',
        rightForYouBullets: [
          'Preparing for their postpartum recovery and confinement period.',
          'Unfamiliar with traditional Indian postpartum care practices.',
          'Unsure about postpartum massage, herbal bathing and abdominal binding.',
          'Overwhelmed by conflicting advice about confinement practices.',
          'Looking for guidance on postpartum personal hygiene and daily self-care.',
          'Seeking to feel more informed and prepared for the weeks following childbirth.',
        ],
        recommendedItems: [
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
            id: 'birth-prep-class',
            title: 'Birth Preparation Class',
            description:
              'Learn about labour stages, birth options, partner support, comfort techniques, hospital preparation and practical ways to prepare for birth.',
            linkHref: '/classes/preparing-for-birth-with-seyol',
            actionText: 'Explore Class',
            imgSrc: '/images/training-maternity-support.jpg',
            imagePos: 'center 25%',
          },
          {
            id: 'postpartum-massage-wrap-service',
            title: 'Postpartum Massage & Wrap',
            description:
              'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
            linkHref: '/services/postpartum-massage-and-wrap',
            actionText: 'Explore Service',
            imgSrc: '/assets4/postpartum-massage-wrap.jpg',
            imagePos: 'center 20%',
          },
        ],
        faqData: postpartumClassFaqData,
      }}
    />
  );
}
