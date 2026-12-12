'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useCmsContent } from '../../context/CmsDynamicContext';

import planningStageImg from '../../assets4/guid servicepg.jpg';
import pregnancyStageImg from '../../assets4/preganancy servicepg.JPG';
import birthStageImg from '../../assets4/Birth Doula Support.JPG';
import postpartumStageImg from '../../assets4/post service pg.jpg';
import newbornStageImg from '../../assets4/newborn servicepg.jpg';

interface StageServiceDetail {
  title: string;
  description: string;
  href: string;
}

interface StageCardItem {
  id: string;
  title: string;
  services: string;
  imgSrc: any;
  imgAlt: string;
  href: string;
  objectPosition?: string;
}

const STAGE_SERVICES_MAP: Record<string, { description: string; items: StageServiceDetail[] }> = {
  planning: {
    description: 'Preconception support, wellness & personalised guidance',
    items: [
      {
        title: 'Preconception Support',
        description:
          'Personalised support to help you prepare for pregnancy through cycle awareness, lifestyle guidance and traditional women’s wellness practices.',
        href: '/services/preconception-support',
      },
      {
        title: 'General Consultation',
        description:
          'Personalised guidance on preconception wellness, pregnancy preparation and general concerns before conception.',
        href: '/services/holistic-care-guidance-consultation',
      },
    ],
  },
  pregnancy: {
    description: 'Prenatal massage, maternal wellness & pregnancy support',
    items: [
      {
        title: 'Prenatal Massage',
        description:
          'Gentle massage for the second and third trimester to help ease pregnancy-related tension and support everyday comfort.',
        href: '/services/prenatal-massage-therapy',
      },
      {
        title: 'Birth Doula Support',
        description:
          'Personalised support before, during and after birth, including comfort measures, partner support and continuous labour presence.',
        href: '/services/birth-doula-support',
      },
      {
        title: 'General Consultation',
        description:
          'Personalised guidance on pregnancy wellness, prenatal care, birth preparation and general pregnancy-related concerns.',
        href: '/services/holistic-care-guidance-consultation',
      },
    ],
  },
  birth: {
    description: 'Labour preparation, birth guidance & doula support',
    items: [
      {
        title: 'Birth Doula Support',
        description:
          'Personalised support before, during and after birth, including comfort measures, partner support and continuous labour presence.',
        href: '/services/birth-doula-support',
      },
      {
        title: 'General Consultation',
        description:
          'Personalised guidance on labour preparation, birth preferences, delivery expectations and general concerns leading up to childbirth.',
        href: '/services/holistic-care-guidance-consultation',
      },
    ],
  },
  postpartum: {
    description: 'Postpartum massage, confinement care & recovery',
    items: [
      {
        title: 'Postpartum Massage & Wrap',
        description:
          'Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.',
        href: '/services/postpartum-massage-and-wrap',
      },
      {
        title: 'Mother & Baby Combo Packages',
        description:
          'In-home postpartum massage and wrap for the mother, paired with traditional baby massage and bathing for the newborn.',
        href: '/services/mother-and-baby-combo-packages',
      },
      {
        title: 'Stay-In Confinement Nanny Support',
        description:
          'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
        href: '/services/stay-in-confinement-nanny-support',
      },
      {
        title: 'Lactation & Feeding Support',
        description:
          'Personalised breastfeeding support covering latch, feeding positions, pumping, milk storage and common feeding concerns.',
        href: '/services/lactation-and-breastfeeding-support',
      },
      {
        title: 'General Consultation',
        description:
          'Personalised guidance on postpartum recovery, wellness, confinement practices and general postpartum care concerns.',
        href: '/services/holistic-care-guidance-consultation',
      },
    ],
  },
  newborn: {
    description: 'Infant massage & bath, feeding & newborn care support',
    items: [
      {
        title: 'Signature Infant Massage & Bath',
        description:
          'Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.',
        href: '/services/infant-massage-and-bath',
      },
      {
        title: 'Hourly Newborn Support',
        description:
          'Flexible newborn care by the hour to support recovering parents.',
        href: '/services/hourly-newborn-support',
      },
      {
        title: 'Stay-In Confinement Nanny Support',
        description:
          'Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.',
        href: '/services/stay-in-confinement-nanny-support',
      },
      {
        title: 'Mother & Baby Combo Packages',
        description:
          'In-home postpartum massage and wrap for the mother, paired with traditional baby massage and bathing for the newborn.',
        href: '/services/mother-and-baby-combo-packages',
      },
      {
        title: 'Lactation & Feeding Support',
        description:
          'Personalised breastfeeding support covering latch, feeding positions, pumping, milk storage and common feeding concerns.',
        href: '/services/lactation-and-breastfeeding-support',
      },
      {
        title: 'General Consultation',
        description:
          'Personalised guidance on newborn care, sleep routines, infant hygiene and general baby care concerns.',
        href: '/services/holistic-care-guidance-consultation',
      },
    ],
  },
};

const STAGE_CARDS: StageCardItem[] = [
  {
    id: 'planning',
    title: 'Planning for Pregnancy',
    services: 'Preconception support, wellness & personalised guidance',
    imgSrc: planningStageImg,
    imgAlt: 'Planning for Pregnancy Care',
    href: '/services/preconception-support',
    objectPosition: 'center 20%',
  },
  {
    id: 'pregnancy',
    title: 'Pregnancy',
    services: 'Prenatal massage, maternal wellness & pregnancy support',
    imgSrc: pregnancyStageImg,
    imgAlt: 'Pregnancy Care & Prenatal Massage',
    href: '/services/prenatal-massage-therapy',
    objectPosition: 'center 50%',
  },
  {
    id: 'birth',
    title: 'Preparing for Birth',
    services: 'Labour preparation, birth guidance & doula support',
    imgSrc: birthStageImg,
    imgAlt: 'Preparing for Birth Doula Support',
    href: '/services/birth-doula-support',
    objectPosition: 'center 30%',
  },
  {
    id: 'postpartum',
    title: 'Postpartum Recovery',
    services: 'Postpartum massage, confinement care & recovery',
    imgSrc: postpartumStageImg,
    imgAlt: 'Postpartum Recovery & Confinement Care',
    href: '/services/postpartum-massage-and-wrap',
    objectPosition: 'center 15%',
  },
  {
    id: 'newborn',
    title: 'Newborn & Baby Care',
    services: 'Infant massage & bath, feeding & newborn care support',
    imgSrc: newbornStageImg,
    imgAlt: 'Newborn and Infant Care & Massage',
    href: '/services/infant-massage-and-bath',
    objectPosition: 'center 15%',
  },
];

export const FindYourCare: React.FC = () => {
  const { servicesChooseStageData } = useCmsContent();
  const [selectedStageId, setSelectedStageId] = useState<string>('planning');
  const stageDetailRef = useRef<HTMLDivElement>(null);

  const title = servicesChooseStageData?.sectionTitle || 'Choose by Stage';
  const rawSubtitle = servicesChooseStageData?.sectionSubtitle?.trim() || '';
  const subtitle =
    !rawSubtitle ||
    rawSubtitle.includes('Wherever you are in your motherhood journey')
      ? 'Explore our personalised care services, from preparing for pregnancy to caring for your newborn.'
      : rawSubtitle;

  const cards = (servicesChooseStageData?.cards && servicesChooseStageData.cards.length > 0)
    ? servicesChooseStageData.cards
    : STAGE_CARDS;

  const activeCard = cards.find((c: any) => c.id === selectedStageId) || cards[0];
  const activeStageMeta = STAGE_SERVICES_MAP[activeCard?.id] || STAGE_SERVICES_MAP.planning;

  const handleSelectCard = (cardId: string) => {
    setSelectedStageId(cardId);
    setTimeout(() => {
      stageDetailRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }, 80);
  };

  return (
    <div className="w-full font-sans">
      {/* SECTION: CHOOSE BY STAGE */}
      <section className="w-full bg-[#FAF6EE] text-[#70152B] py-16 sm:py-20 lg:py-24 border-b border-[#EAE1D5]" id="choose-stage">
        <div className="max-w-[98%] xl:max-w-[96%] 2xl:max-w-[1780px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          
          <header className="text-center max-w-[700px] mx-auto">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#70152B] leading-[1.2] mb-3 tracking-tight">
              {title.includes('Stage') ? (
                <>
                  {title.replace('Stage', '')}
                  <span
                    className="italic font-serif font-bold text-[#70152B]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    Stage
                  </span>
                </>
              ) : (
                title
              )}
            </h2>
            <p className="text-[#55403D] text-sm sm:text-base leading-relaxed">
              {subtitle}
            </p>
          </header>

          {/* 5 Top Stage Selection Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-5">
            {cards.map((card: any) => {
              const defaultCard = STAGE_CARDS.find((s) => s.id === card.id);
              const fallbackSrc = defaultCard?.imgSrc;
              const currentSrc = card.imgSrc || fallbackSrc;
              const isSelected = activeCard?.id === card.id;
              const stageShortDesc =
                STAGE_SERVICES_MAP[card.id]?.description || card.services;

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectCard(card.id)}
                  aria-pressed={isSelected}
                  className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden h-[410px] sm:h-[440px] lg:h-[450px] text-left transition-all duration-300 flex flex-col justify-end p-6 sm:p-7 select-none cursor-pointer ${
                    isSelected
                      ? 'border-2 border-[#7B1131] ring-4 ring-[#7B1131]/15 shadow-warm-xl -translate-y-1'
                      : 'border border-white/25 shadow-warm-md hover:shadow-warm-xl hover:-translate-y-1'
                  }`}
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

                  {/* Multi-Stop Scrim for Contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none group-hover:from-black/95 transition-colors duration-300" />

                  {/* Selected Indicator */}
                  {isSelected && (
                    <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-[#7B1131] text-white text-[11px] font-heading font-bold shadow-xs">
                      Selected
                    </div>
                  )}

                  {/* Bottom Content: Stage Title + Short Description */}
                  <div className="relative z-10 space-y-2 text-left">
                    <h3 className="font-heading font-extrabold text-xl sm:text-[22px] text-white tracking-tight leading-snug drop-shadow-sm group-hover:text-[#E8C574] transition-colors">
                      {card.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-[13px] text-white/90 leading-relaxed drop-shadow-sm">
                      {stageShortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Two-Column Selected Stage Services Panel */}
          {activeCard && (
            <div
              ref={stageDetailRef}
              className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#EAE1D5] shadow-warm-lg text-[#3A1D1D] scroll-mt-24 animate-fadeIn"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left Column: Stage Name & Short Description */}
                <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#7B1131] tracking-tight leading-snug">
                    {activeCard.title}
                  </h3>
                  <p className="font-sans text-sm sm:text-base text-[#55403D] leading-relaxed">
                    {activeStageMeta.description}
                  </p>
                </div>

                {/* Right Column: Individual Services & Descriptions */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeStageMeta.items.map((svc) => (
                    <Link
                      key={svc.title}
                      href={svc.href}
                      className="group bg-[#FAF6EE] hover:bg-white rounded-2xl p-5 sm:p-6 border border-[#EAE1D5] hover:border-[#7B1131] shadow-2xs hover:shadow-warm-md transition-all duration-200 flex flex-col justify-between space-y-4 cursor-pointer"
                    >
                      <div className="space-y-2">
                        <h4 className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                          {svc.title}
                        </h4>
                        <p className="font-sans text-xs sm:text-sm text-[#55403D] leading-relaxed">
                          {svc.description}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#7B1131] pt-1">
                        <span>Explore Service</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};

export default FindYourCare;
