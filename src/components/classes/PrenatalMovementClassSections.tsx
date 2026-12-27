'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function PrenatalMovementClassSections() {
  const { prenatalMovementClassFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        classIdSlug: 'class-prenatal-movement',
        classTitle: 'Prenatal Movement & Comfort Class',
        heroTitlePrefix: 'Find Your Rhythm',
        heroTitleHighlight: 'Throughout Pregnancy',
        heroDescription:
          'Discover ways to stay active and comfortable throughout pregnancy through a personalised, one-to-one class. From prenatal exercises and stretching to breathing techniques, self-massage and birth ball exercises, learn practical ways to manage pregnancy discomforts and incorporate movement into your everyday routine.',
        heroImage: '/images/during-pregnancy.jpg',
        heroImageAlt: 'Find Your Rhythm Throughout Pregnancy — SEYOL Class',
        inPersonPrice: 115,
        onlinePrice: 80,
        durationText: '1 Hour',
        learnSubtitle:
          'Explore practical movement, relaxation and comfort techniques designed to support your changing body throughout pregnancy.',
        learnItems: [
          {
            id: 'prenatal-exercises-stretching',
            title: 'Prenatal Exercises & Stretching',
            description:
              'Learning gentle exercises, stretching techniques and ways to incorporate movement into your daily routine.',
          },
          {
            id: 'breathing-relaxation-techniques',
            title: 'Breathing & Relaxation Techniques',
            description:
              'Practising breathing exercises and relaxation techniques to ease tension and promote comfort.',
          },
          {
            id: 'managing-common-discomforts',
            title: 'Managing Common Pregnancy Discomforts',
            description:
              'Exploring practical techniques to manage muscular tension, back discomfort, swelling and support circulation.',
          },
          {
            id: 'prenatal-massage-self-massage',
            title: 'Prenatal Massage & Self-Massage',
            description:
              'Learning simple massage techniques to relieve everyday muscular discomfort and promote relaxation.',
          },
          {
            id: 'birth-ball-exercises-movement',
            title: 'Birth Ball Exercises & Movement',
            description:
              'Learning birth ball exercises, supportive positions and appropriate movement techniques for different stages of pregnancy.',
          },
        ],
        rightForYouImage: '/assets4/pregnancy-servicepg.jpg',
        rightForYouImageAlt: 'Prenatal Movement & Comfort Class',
        rightForYouDescription:
          'As your body changes throughout pregnancy, everyday movements and activities may become increasingly uncomfortable. Our Prenatal Movement & Comfort Class provides personalised guidance on gentle exercises, relaxation and useful comfort techniques to help you adapt to these changes.',
        rightForYouLeadIn: 'Our class is ideal for expectant mothers who are:',
        rightForYouBullets: [
          'Looking to stay active throughout pregnancy.',
          'Experiencing back discomfort, muscular tension or stiffness.',
          'Unsure about which exercises and stretches are suitable during pregnancy.',
          'Looking for practical ways to manage swelling and tiredness.',
          'Interested in learning breathing, relaxation and self-massage techniques.',
          'Looking to incorporate birth ball exercises and gentle movement into their daily routine.',
        ],
        recommendedItems: [
          {
            id: 'birth-preparation-class',
            title: 'Birth Preparation Class',
            description:
              'Learn about labour stages, birth options, partner support, comfort techniques, hospital preparation and practical ways to prepare for birth.',
            linkHref: '/classes/preparing-for-birth-with-seyol',
            actionText: 'Explore Class',
            imgSrc: '/images/training-maternity-support.jpg',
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
            id: 'prenatal-massage-service',
            title: 'Prenatal Massage',
            description:
              'Gentle massage for the second and third trimester to help ease pregnancy-related tension and support everyday comfort.',
            linkHref: '/services/prenatal-massage-therapy',
            actionText: 'Explore Service',
            imgSrc: '/assets4/prenatal-massage.jpg',
            imagePos: 'center 25%',
          },
        ],
        faqData: prenatalMovementClassFaqData,
      }}
    />
  );
}
