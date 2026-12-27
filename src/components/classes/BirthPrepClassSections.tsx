'use client';

import React from 'react';
import { useCmsContent } from '../../context/CmsDynamicContext';
import ClassDetailTemplate from './ClassDetailTemplate';

export default function BirthPrepClassSections() {
  const { birthPrepClassFaqData } = useCmsContent();

  return (
    <ClassDetailTemplate
      config={{
        classIdSlug: 'class-birth-prep',
        classTitle: 'Birth Preparation Class',
        heroTitlePrefix: 'Approach Your Birth with',
        heroTitleHighlight: 'Knowledge and Confidence.',
        heroDescription:
          'Prepare for labour and childbirth through a personalised, one-to-one class. From understanding the stages of labour and exploring birth options to learning pain management techniques and preparing your birth partner, our certified childbirth educators and doulas equip you with the knowledge to make informed decisions and approach your birth experience with confidence.',
        heroImage: '/images/training-maternity-support.jpg',
        heroImageAlt: 'Approach Your Birth with Knowledge and Confidence. — SEYOL Class',
        inPersonPrice: 280,
        onlinePrice: 200,
        durationText: '2 Sessions × 2 Hours',
        learnSubtitle:
          'From recognising the early signs of labour to understanding what happens immediately after birth, gain practical knowledge to prepare for your childbirth experience.',
        learnItems: [
          {
            id: 'understanding-labour-childbirth',
            title: 'Understanding Labour & Childbirth',
            description:
              'Recognising signs of labour, understanding its different stages and knowing what to expect during childbirth.',
          },
          {
            id: 'birth-options-medical-procedures',
            title: 'Birth Options & Medical Procedures',
            description:
              'Exploring different types of delivery, medical interventions and making informed birth decisions.',
          },
          {
            id: 'labour-comfort-pain-management',
            title: 'Labour Comfort & Pain Management',
            description:
              'Learning breathing techniques, labour positions, comfort measures and available pain relief options.',
          },
          {
            id: 'preparing-your-birth-partner',
            title: 'Preparing Your Birth Partner',
            description:
              "Understanding the birth partner's role and various ways to provide physical and emotional support throughout labour.",
          },
          {
            id: 'first-moments-after-birth',
            title: 'The First Moments After Birth',
            description:
              'Understanding placenta delivery, delayed cord clamping, the Golden Hour, skin-to-skin contact, the first breastfeed and immediate care for mother and baby.',
          },
        ],
        rightForYouImage: '/assets4/birth-doula-support.jpg',
        rightForYouImageAlt: 'Birth Preparation Class',
        rightForYouDescription:
          'Childbirth is a unique experience, and understanding what to expect can help you approach it with greater confidence. Our Birth Preparation Class provides personalised guidance to help you and your birth partner understand the birth process, explore your options and prepare for the decisions you may encounter along the way.',
        rightForYouLeadIn: 'Our class is ideal for expectant parents who are:',
        rightForYouBullets: [
          'Preparing for childbirth, whether for the first time or again.',
          'Unsure about the stages of labour and what to expect during delivery.',
          'Looking to understand different birth options and medical interventions.',
          'Interested in learning labour comfort and pain management techniques.',
          'Looking to involve their birth partner more actively during childbirth.',
          'Seeking to feel more informed, prepared and confident about their upcoming birth.',
        ],
        recommendedItems: [
          {
            id: 'prenatal-movement-class',
            title: 'Prenatal Movement & Comfort Class',
            description:
              'Learn prenatal yoga, pregnancy-safe exercises, breathing and relaxation, birth-ball movements and positioning techniques for comfort.',
            linkHref: '/classes/prenatal-movement-and-pelvic-comfort',
            actionText: 'Explore Class',
            imgSrc: '/images/during-pregnancy.jpg',
            imagePos: 'center 25%',
          },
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
        faqData: birthPrepClassFaqData,
      }}
    />
  );
}
