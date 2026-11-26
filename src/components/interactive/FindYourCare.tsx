'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCmsContent } from '../../context/CmsDynamicContext';

import planningStageImg from '../../assets4/guid servicepg.jpg';
import pregnancyStageImg from '../../assets4/preganancy servicepg.JPG';
import birthStageImg from '../../assets4/Birth Doula Support.JPG';
import postpartumStageImg from '../../assets4/post service pg.jpg';
import newbornStageImg from '../../assets4/newborn servicepg.jpg';

interface StageCardItem {
  id: string;
  title: string;
  services: string;
  imgSrc: any;
  imgAlt: string;
  href: string;
  objectPosition?: string;
}

const STAGE_CARDS: StageCardItem[] = [
  {
    id: 'planning',
    title: 'Planning for Pregnancy',
    services: 'Preconception Support, General Consultation',
    imgSrc: planningStageImg,
    imgAlt: 'Planning for Pregnancy Care',
    href: '/services/preconception-support',
    objectPosition: 'center 20%',
  },
  {
    id: 'pregnancy',
    title: 'Pregnancy',
    services: 'Prenatal Massage, Birth Doula Support, General Consultation',
    imgSrc: pregnancyStageImg,
    imgAlt: 'Pregnancy Care & Prenatal Massage',
    href: '/services/prenatal-massage-therapy',
    objectPosition: 'center 50%',
  },
  {
    id: 'birth',
    title: 'Preparing for Birth',
    services: 'Birth Doula Support, General Consultation',
    imgSrc: birthStageImg,
    imgAlt: 'Preparing for Birth Doula Support',
    href: '/services/birth-doula-support',
    objectPosition: 'center 30%',
  },
  {
    id: 'postpartum',
    title: 'Postpartum Recovery',
    services: 'Postpartum Massage & Wrap, Mother & Baby Combo Packages, Stay-In Confinement Nanny Support, Lactation & Feeding Support, General Consultation',
    imgSrc: postpartumStageImg,
    imgAlt: 'Postpartum Recovery & Confinement Care',
    href: '/services/postpartum-massage-and-wrap',
    objectPosition: 'center 15%',
  },
  {
    id: 'newborn',
    title: 'Newborn & Baby Care',
    services: 'SEYOL Signature Infant Massage & Bath, Hourly Newborn Support, Stay-In Confinement Nanny Support, Mother & Baby Combo Packages, Lactation & Feeding Support, General Consultation',
    imgSrc: newbornStageImg,
    imgAlt: 'Newborn and Infant Care & Massage',
    href: '/services/infant-massage-and-bath',
    objectPosition: 'center 15%',
  },
];

export const FindYourCare: React.FC = () => {
  const { servicesChooseStageData } = useCmsContent();
  const title = servicesChooseStageData?.sectionTitle || 'Choose by Stage';
  const subtitle = servicesChooseStageData?.sectionSubtitle || 'Wherever you are in your motherhood journey, find thoughtful care and guidance for your next step.';
  const cards = (servicesChooseStageData?.cards && servicesChooseStageData.cards.length > 0)
    ? servicesChooseStageData.cards
    : STAGE_CARDS;

  return (
    <div className="w-full font-sans">
      {/* SECTION: CHOOSE BY STAGE */}
      <section className="w-full bg-[#FAF6EE] text-[#70152B] py-16 sm:py-20 lg:py-24 border-b border-[#EAE1D5]" id="choose-stage">
        <div className="max-w-[98%] xl:max-w-[96%] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <header className="text-center max-w-[680px] mx-auto mb-10 sm:mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#70152B] leading-[1.2] mb-3 tracking-tight">
              {title.includes('Stage') ? (
                <>
                  {title.replace('Stage', '')}
                  <span
                    className="italic font-serif text-[#70152B]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    Stage
                  </span>
                </>
              ) : (
                title
              )}
            </h2>
            <p className="text-[#6E5652] text-sm sm:text-base leading-[1.8]">
              {subtitle}
            </p>
          </header>

          {/* 5 Stage Cards in Maven Clinic Format */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
            {cards.map((card: any) => {
              const defaultCard = STAGE_CARDS.find((s) => s.id === card.id);
              const fallbackSrc = defaultCard?.imgSrc;
              const currentSrc = card.imgSrc || fallbackSrc;

              return (
                <Link
                  key={card.id}
                  href={card.href}
                  className="group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[450px] sm:h-[480px] lg:h-[470px] xl:h-[500px] shadow-warm-md hover:shadow-warm-xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-end p-6 sm:p-7 border border-white/20 select-none cursor-pointer"
                >
                  {/* Full-bleed Photo Background */}
                  {typeof currentSrc === 'string' ? (
                    <img
                      src={currentSrc}
                      alt={card.imgAlt || card.title}
                      style={{ objectPosition: card.objectPosition || defaultCard?.objectPosition || 'center top' }}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      onError={(e) => {
                        if (fallbackSrc) {
                          const target = e.target as HTMLImageElement;
                          if (typeof fallbackSrc === 'string') {
                            target.src = fallbackSrc;
                          } else if (fallbackSrc.src) {
                            target.src = fallbackSrc.src;
                          }
                        }
                      }}
                    />
                  ) : (
                    <Image
                      src={currentSrc}
                      alt={card.imgAlt || card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
                      style={{ objectPosition: card.objectPosition || defaultCard?.objectPosition || 'center top' }}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}

                  {/* Multi-Stop Scrim for Maximum Text Contrast (matching Maven Clinic reference) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none group-hover:from-black/90 transition-colors duration-500" />

                  {/* Bottom Content: Stage Title + Services */}
                  <div className="relative z-10 space-y-2 text-left">
                    <h3 className="font-heading font-extrabold text-xl sm:text-[22px] text-white tracking-tight leading-snug drop-shadow-sm group-hover:text-[#E8C574] transition-colors">
                      {card.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-[12.5px] text-white/90 leading-relaxed drop-shadow-sm">
                      {card.services}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>
      </section>
    </div>
  );
};

export default FindYourCare;
