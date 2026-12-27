'use client';

import React, { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Clock, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Check, 
  AlertCircle, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  ChevronDown, 
  ChevronUp, 
  Heart, 
  Flower2, 
  Baby, 
  MessageCircle, 
  ExternalLink,
  Users,
  Compass,
  Smile,
  Zap,
  Star,
  Play,
  PhoneCall
} from 'lucide-react';
import { useAdminData } from '../../../context/AdminDataContext';
import { BookingServiceId } from '../../../types/booking';
import { productsData } from '../../../data/products';
import { classesData } from '../../../data/classes';
import { TestimonialCarousel } from '../../../components/shared/TestimonialCarousel';
import { EmailCapture } from '../../../components/shared/EmailCapture';
import { useQuickEnquiry } from '../../../context/QuickEnquiryContext';
import { useBookingModal } from '../../../context/BookingModalContext';
import { useFifteenMinuteCall } from '../../../context/FifteenMinuteCallContext';
import { useRequestPricing } from '../../../context/RequestPricingContext';
import { useCmsContent } from '../../../context/CmsDynamicContext';
import { PreconceptionExploreSection } from '../../../components/services/PreconceptionExploreSection';
import { PreconceptionRightForYouSection } from '../../../components/services/PreconceptionRightForYouSection';
import {
  PrenatalHighlightsSection,
  PrenatalSupportBodySection,
  PrenatalRightForYouSection,
  PrenatalRelatedSection,
} from '../../../components/services/PrenatalMassageSections';
import {
  DoulaHighlightsSection,
  DoulaSupportBirthSection,
  DoulaRightForYouSection,
  DoulaPackagesSection,
  DoulaRelatedSection,
} from '../../../components/services/BirthDoulaSections';
import {
  PostpartumHighlightsSection,
  PostpartumRoutineSection,
  PostpartumRecoverySection,
  PostpartumRightForYouSection,
} from '../../../components/services/PostpartumCareSections';
import {
  InfantHighlightsSection,
  InfantRoutineSection,
  InfantGrowthSection,
  InfantRightForYouSection,
  InfantPackagesSection,
  InfantRelatedSection,
} from '../../../components/services/InfantMassageSections';
import {
  ComboHighlightsSection,
  ComboCareSection,
  ComboRightForYouSection,
  ComboPackagesSection,
  ComboRelatedSection,
} from '../../../components/services/MotherBabyComboSections';
import {
  NannyHighlightsSection,
  NannyTakesCareSection,
  NannyRightForYouSection,
  NannyPackagesSection,
  NannyBookingJourneySection,
  NannyRelatedSection,
} from '../../../components/services/StayInConfinementNannySections';
import {
  HourlyHighlightsSection,
  HourlyCareSection,
  HourlyRightForYouSection,
  HourlyRelatedSection,
} from '../../../components/services/HourlyNewbornSections';
import {
  LactationHighlightsSection,
  LactationExploreSection,
  LactationPositiveExperienceSection,
  LactationRightForYouSection,
  LactationRelatedSection,
} from '../../../components/services/LactationSupportSections';
import {
  ConsultationHighlightsSection,
  ConsultationHelpSection,
  ConsultationRightForYouSection,
  ConsultationRelatedSection,
} from '../../../components/services/GeneralConsultationSections';
import benefitImg1 from '../../../assets4/ChatGPT Image Aug 19, 2026, 07_28_27 PM.png';
import benefitImg2 from '../../../assets4/ChatGPT Image Aug 19, 2026, 07_42_32 PM.png';
import lactationCareImg from '../../../assets4/lactation-care.jpg';
import clientReviewImg from '../../../assets4/ChatGPT Image Aug 19, 2026, 08_05_50 PM.png';

const combinedPackages = [
  {
    id: 'package-1',
    num: '01',
    name: 'SEYOL Package 1',
    badge: 'Starter Care',
    infantSessions: '15 Sessions of Infant Massage & Bath',
    postpartumSessions: '10 Sessions of Postpartum Massage & Wrap',
    waLink: 'https://wa.link/fzumx8',
  },
  {
    id: 'package-2',
    num: '02',
    name: 'SEYOL Package 2',
    badge: 'Extended Healing',
    infantSessions: '30 Sessions of Infant Massage & Bath',
    postpartumSessions: '15 Sessions of Postpartum Massage & Wrap',
    waLink: 'https://wa.link/1ux56m',
  },
  {
    id: 'package-3',
    num: '03',
    name: 'SEYOL Package 3',
    badge: 'Most Popular',
    popular: true,
    infantSessions: '40 Sessions of Infant Massage & Bath',
    postpartumSessions: '20 Sessions of Postpartum Massage & Wrap',
    waLink: 'https://wa.link/zi9nsk',
  },
  {
    id: 'package-4',
    num: '04',
    name: 'SEYOL Package 4',
    badge: 'Complete Recovery',
    infantSessions: '60 Sessions of Infant Massage & Bath',
    postpartumSessions: '30 Sessions of Postpartum Massage & Wrap',
    waLink: 'https://wa.link/txyz6m',
  },
  {
    id: 'package-5',
    num: '05',
    name: 'SEYOL Package 5',
    badge: 'Deep Sanctuary',
    infantSessions: '90 Sessions of Infant Massage & Bath',
    postpartumSessions: '40 Sessions of Postpartum Massage & Wrap',
    waLink: 'https://wa.link/stusd8',
  },
  {
    id: 'package-6',
    num: '06',
    name: 'SEYOL Package 6',
    badge: 'Master Confinement',
    infantSessions: '120 Sessions of Infant Massage & Bath',
    postpartumSessions: '60 Sessions of Postpartum Massage & Wrap',
    waLink: 'https://wa.link/cxpviv',
  },
];

const preconceptionFaqs = [
  {
    q: 'When should I book a preconception consultation?',
    a: 'Ideally, begin preparing a few months before you plan to conceive. However, you can also benefit from a consultation if you have already started trying.',
  },
  {
    q: 'Can my partner attend the consultation with me?',
    a: 'Yes. We encourage both partners to participate, as preconception preparation involves the readiness of both prospective parents.',
  },
  {
    q: 'How long does the consultation last?',
    a: 'Each consultation lasts approximately 60 minutes.',
  },
];

const postpartumFaqs = [
  {
    q: 'Will I get a discount if I book together with Infant Massage & Bath?',
    a: 'In most cases, yes. Please submit our Price Quote Form, and we will provide you with a suitable package that will include discounts for booking multiple services together.',
  },
  {
    q: 'What is the recommended frequency for this service?',
    a: 'We recommend daily postpartum massage and wrap sessions for the first month after childbirth, followed by sessions every other day for continued support and recovery..',
  },
  {
    q: 'How far in advance should I book?',
    a: "You can book your postpartum massage and wrap sessions as soon as you know you're pregnant to secure your SEYOL slots. Early booking is advisable to ensure availability.",
  },
  {
    q: 'What is the payment process?',
    a: 'For bookings under $10,000, a 20% advance payment is required to confirm your booking. For bookings over $10,000, a 10% advance is necessary. Depending on the number of sessions you take, payments are typically made every 15 days.',
  },
  {
    q: 'What if I give birth before or after my Estimated Due Date (EDD)?',
    a: 'We always allocate your slots 2 weeks before and after your EDD to accommodate potential variations in your delivery date.',
  },
  {
    q: 'What if I have a caesarean section?',
    a: "If you've had or will have a caesarean section, we can typically start the postpartum massage 5-7 days after delivery, depending on how your body is recovering. During the first few sessions, we will avoid touching your abdomen. The timing may vary based on your doctor's advice or depending on your individual circumstances.",
  },
];

const lactationPillars = [
  {
    title: 'Techniques',
    desc: "Our knowledgeable lactation specialists will demonstrate and teach you effective breastfeeding techniques. You'll learn how to ensure a proper latch, manage milk flow, and make adjustments to enhance your baby's nursing experience.",
    icon: Sparkles,
  },
  {
    title: 'Positions',
    desc: "Explore comfortable breastfeeding positions for you and your baby's needs. We'll guide you to find positions that ease discomfort, ensuring a strong latch and an enjoyable breastfeeding experience for both.",
    icon: Compass,
  },
  {
    title: 'Process',
    desc: 'Understanding the breastfeeding process is essential for building confidence and success. Our team will guide you through the natural stages of breastfeeding, including the initial colostrum feedings and the transition to mature milk.',
    icon: Clock,
  },
  {
    title: 'Latching',
    desc: "Achieving a correct latch is crucial for successful breastfeeding. We'll focus on teaching you how to encourage a deep and secure latch, minimizing discomfort and ensuring your baby receives an adequate milk supply.",
    icon: Heart,
  },
  {
    title: 'Partner Support',
    desc: 'We recognize the importance of partner involvement in the breastfeeding journey. Our service extends support to partners, providing them with valuable insights and practical tips on how they can actively participate and support you during this special time.',
    icon: Users,
  },
];

const hourlyFaqs = [
  {
    q: 'What age group is this service suitable for?',
    a: 'Our service is available for babies from birth up to 12 months of age. If you require care for a child above 12 months, please contact our team to check the availability of suitable caregivers.',
  },
  {
    q: 'Can I choose my preferred days and timings?',
    a: 'Yes, you can indicate your preferred dates, timings and duration of care when submitting your request. Arrangements are subject to caregiver availability.',
  },
  {
    q: "Will the caregiver follow my baby's existing routine?",
    a: "Yes, once communicated, our caregivers will follow your baby's established feeding, sleeping and bathing routines.",
  },
];

const lactationFaqs = [
  {
    q: 'Is lactation support necessary?',
    a: 'While breastfeeding is natural, it is also a learned skill. Professional lactation support helps prevent nipple trauma, ensures adequate milk transfer, relieves engorgement, and establishes confidence early on.',
  },
  {
    q: 'What breastfeeding or pumping issues do you help with?',
    a: 'We assist with painful latches, cracked nipples, low or overabundant milk supply, engorgement, blocked ducts, transition from breast to bottle, pumping schedules, and returning-to-work milk plans.',
  },
  {
    q: 'When should I book lactation support sessions?',
    a: 'You can book prenatally during your third trimester to prepare your techniques, or immediately after childbirth within the first few days or weeks when challenges arise.',
  },
  {
    q: 'Do you offer in-person and virtual lactation support sessions?',
    a: 'Yes, we offer both in-home hands-on consultations across Chennai / Tamil Nadu and interactive virtual video consultations worldwide.',
  },
  {
    q: 'Can I contact you in between sessions if I have any doubts or questions?',
    a: 'Absolutely. All our lactation packages include direct WhatsApp chat support so you can send questions and receive quick reassurance between sessions.',
  },
];

export default function ServiceDetailPage() {
  const { services, bookingConfigs, combinedPackages } = useAdminData();
  const { prenatalFaqData, doulaFaqData, infantFaqData, comboFaqData, lactationFaqData, consultationFaqData, nannyPageData } = useCmsContent();
  const params = useParams();
  const rawSlug = (params?.slug as string) || '';
  const cleanSlug = decodeURIComponent(rawSlug).toLowerCase().replace(/\s+/g, '-').trim();
  const { openEnquiry } = useQuickEnquiry();
  const { openBooking } = useBookingModal();
  const { openCallBooking } = useFifteenMinuteCall();
  const { openPricingModal } = useRequestPricing();

  const [openPostpartumFaq, setOpenPostpartumFaq] = useState<number | null>(null);
  const [openLactationFaq, setOpenLactationFaq] = useState<number | null>(null);
  const [selectedNannyDuration, setSelectedNannyDuration] = useState<string>('28 Days');

  const isPostpartumPage =
    cleanSlug.includes('postnatal') ||
    cleanSlug.includes('postpartum') ||
    cleanSlug.includes('wrap');

  const isPreconceptionPage = cleanSlug.includes('preconception');
  const isPrenatalPage = cleanSlug.includes('prenatal');
  const isDoulaPage = cleanSlug.includes('doula');
  const isPostpartumMassagePage =
    cleanSlug.includes('postpartum-massage') ||
    cleanSlug.includes('postnatal') ||
    (cleanSlug.includes('postpartum') && !cleanSlug.includes('combo'));
  const isInfantBathPage = cleanSlug.includes('infant') || cleanSlug.includes('baby-massage');
  const isMotherBabyComboPage = cleanSlug.includes('combo');
  const isNannyPage = cleanSlug.includes('nanny');
  const isHourlyPage = cleanSlug.includes('hourly');
  const isLactationPage = cleanSlug.includes('lactation') || cleanSlug.includes('feeding');
  const isConsultationPage = cleanSlug.includes('consultation') || cleanSlug.includes('guidance');
  const useServicesStyleHero =
    isPreconceptionPage ||
    isPrenatalPage ||
    isDoulaPage ||
    isPostpartumMassagePage ||
    isInfantBathPage ||
    isMotherBabyComboPage ||
    isNannyPage ||
    isHourlyPage ||
    isLactationPage ||
    isConsultationPage;

  const service = services.find(
    (s) =>
      s.slug === cleanSlug ||
      s.id === cleanSlug ||
      s.slug.includes(cleanSlug) ||
      cleanSlug.includes(s.slug) ||
      s.title.toLowerCase().includes(cleanSlug.replace(/-/g, ' ')) ||
      (cleanSlug.includes('preconception') && s.id === 'preconception-care') ||
      (cleanSlug.includes('pregnancy') && s.id === 'prenatal-massage') ||
      (cleanSlug.includes('newborn') && s.id === 'hourly-newborn-support') ||
      ((cleanSlug.includes('infant') || cleanSlug.includes('baby-massage')) && s.id === 'infant-massage-bath') ||
      ((cleanSlug.includes('combo') || cleanSlug.includes('wellness')) && s.id === 'mother-baby-combo') ||
      ((cleanSlug.includes('consultation') || cleanSlug.includes('parenting')) && s.id === 'general-consultation') ||
      (cleanSlug.includes('prenatal') && s.id === 'prenatal-massage') ||
      (cleanSlug.includes('postnatal') && s.id === 'postpartum-massage-wrap') ||
      (cleanSlug.includes('postpartum') && s.id === 'postpartum-massage-wrap') ||
      (cleanSlug.includes('doula') && s.id === 'birth-doula-support') ||
      (cleanSlug.includes('infant') && s.id === 'infant-massage-bath') ||
      (cleanSlug.includes('combo') && s.id === 'mother-baby-combo') ||
      (cleanSlug.includes('nanny') && s.id === 'confinement-nanny') ||
      (cleanSlug.includes('hourly') && s.id === 'hourly-newborn-support') ||
      (cleanSlug.includes('lactation') && s.id === 'lactation-support') ||
      (cleanSlug.includes('consultation') && s.id === 'general-consultation')
  ) || services[0];

  const getBookingKey = (svc: typeof service): BookingServiceId => {
    const sId = svc.id.toLowerCase();
    const sSlug = svc.slug.toLowerCase();
    if (sId.includes('preconception') || sSlug.includes('preconception')) return 'preconception-support';
    if (sId.includes('prenatal') || sSlug.includes('prenatal')) return 'prenatal-massage';
    if (sId.includes('doula') || sSlug.includes('doula')) return 'birth-doula-support';
    if (sId.includes('postpartum') || sSlug.includes('postpartum') || sId.includes('postnatal')) return 'postpartum-massage-wrap';
    if (sId.includes('infant') || sSlug.includes('infant')) return 'infant-massage-bath';
    if (sId.includes('combo') || sSlug.includes('combo')) return 'mother-baby-combo';
    if (sId.includes('nanny') || sSlug.includes('nanny')) return 'confinement-nanny';
    if (sId.includes('hourly') || sSlug.includes('hourly')) return 'hourly-newborn-support';
    if (sId.includes('lactation') || sSlug.includes('lactation')) return 'lactation-support';
    return 'general-consultation';
  };

  const bookingKey = getBookingKey(service);
  const currentConfig = bookingConfigs[bookingKey];

  const dynamicPackages: any[] = currentConfig?.packages
    ? [
        ...(currentConfig.packages.flat || []),
        ...(currentConfig.packages.standard || []),
        ...(currentConfig.packages.premium || []),
      ]
    : [];

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown">
      
      {/* ========================================================================= */}
      {/* 1. HERO SHOWCASE SECTION                                                  */}
      {/* ========================================================================= */}
      {useServicesStyleHero ? (
        <div className="w-full bg-white">
          <section className="px-2 sm:px-4 lg:px-6 pt-20 sm:pt-24 lg:pt-26 pb-4 sm:pb-6 max-w-[98%] 2xl:max-w-[1780px] mx-auto w-full">
            <div className="relative rounded-3xl sm:rounded-[36px] overflow-hidden min-h-[460px] sm:min-h-[500px] lg:min-h-[540px] bg-[#FAF6EE] text-[#3A1D1D] flex flex-col justify-center p-6 sm:p-12 lg:p-16 shadow-warm-lg border border-[#EAE1D5]">
              {/* Right-Aligned Hero Photography with Seamless Left Feather into #FAF6EE */}
              <div
                className={`absolute inset-y-0 right-0 z-0 overflow-hidden pointer-events-none select-none ${
                  isPrenatalPage ? 'w-full' : 'w-full lg:w-[60%] xl:w-[58%]'
                }`}
              >
                <img
                  src={
                    isNannyPage
                      ? nannyPageData.hero.imageSrc || '/assets4/stay-in-confinement-nanny.jpg'
                      : isInfantBathPage
                        ? '/assets4/sleeping-newborn-heritage.jpg'
                        : isMotherBabyComboPage
                          ? '/assets4/mother-and-baby.jpg'
                          : isPreconceptionPage &&
                              (!service.heroImage || service.heroImage.includes('preconception-consultation'))
                            ? '/images/customer-review-4.jpg'
                            : service.heroImage
                  }
                  alt={service.title}
                  style={{
                    objectPosition: isDoulaPage
                      ? '35% top'
                      : isNannyPage
                        ? 'center 25%'
                        : isHourlyPage
                          ? 'center 20%'
                          : isLactationPage
                            ? 'center 25%'
                            : isConsultationPage
                              ? 'center 25%'
                              : isPrenatalPage
                            ? '72% 28%'
                            : isPostpartumMassagePage
                              ? 'center 35%'
                              : isInfantBathPage
                                ? 'center center'
                                : isMotherBabyComboPage
                                  ? 'center 15%'
                                  : isPreconceptionPage
                                    ? '60% 28%'
                                    : service.imagePosition || 'center 35%',
                  }}
                  className="w-full h-full object-cover"
                />
                {/* Seamless left fade blending smoothly into the #FAF6EE text area */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r from-[#FAF6EE] to-transparent ${
                    isPrenatalPage
                      ? 'via-[#FAF6EE]/92 md:via-[#FAF6EE]/75'
                      : isDoulaPage ||
                          isPostpartumMassagePage ||
                          isInfantBathPage ||
                          isMotherBabyComboPage ||
                          isNannyPage ||
                          isHourlyPage ||
                          isLactationPage ||
                          isConsultationPage
                        ? 'via-[#FAF6EE]/75 lg:via-[#FAF6EE]/22'
                        : 'via-[#FAF6EE]/88 lg:via-[#FAF6EE]/45'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FAF6EE]/85 via-transparent to-transparent lg:hidden" />
              </div>

              {/* Left Text Content */}
              <div
                className={`relative z-10 space-y-4 sm:space-y-6 text-left ${
                  isPrenatalPage ||
                  isDoulaPage ||
                  isPostpartumMassagePage ||
                  isInfantBathPage ||
                  isMotherBabyComboPage ||
                  isNannyPage ||
                  isHourlyPage ||
                  isLactationPage ||
                  isConsultationPage
                    ? 'max-w-xl lg:max-w-2xl'
                    : 'max-w-xl lg:max-w-[46%] xl:max-w-[48%]'
                }`}
              >
                <h1
                  className={`font-heading font-extrabold leading-[1.14] tracking-tight text-[#3A1D1D] ${
                    isPrenatalPage ||
                    isDoulaPage ||
                    isPostpartumMassagePage ||
                    isInfantBathPage ||
                    isMotherBabyComboPage ||
                    isNannyPage ||
                    isHourlyPage ||
                    isLactationPage ||
                    isConsultationPage
                      ? 'text-3xl sm:text-4xl md:text-5xl lg:text-[54px]'
                      : 'text-3xl sm:text-4xl md:text-5xl lg:text-[52px]'
                  }`}
                >
                  {isConsultationPage ? (
                    <>
                      Making Sense of
                      <br />
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        Motherhood &amp; Beyond
                      </span>
                    </>
                  ) : isLactationPage ? (
                    <>
                      Understanding Your Baby,
                      <br />
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        Find Your Flow
                      </span>
                    </>
                  ) : isHourlyPage ? (
                    <>
                      A Helping Hand,
                      <br />
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        Whenever You Need It
                      </span>
                    </>
                  ) : isNannyPage ? (
                    <>
                      {nannyPageData.hero.titlePrefix}
                      <br />
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        {nannyPageData.hero.titleHighlight}
                      </span>
                    </>
                  ) : isPreconceptionPage ? (
                    <>
                      Preparing for Pregnancy,{' '}
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        Before Pregnancy
                      </span>
                    </>
                  ) : isPrenatalPage ? (
                    <>
                      Nurturing You, As You{' '}
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        Nurture Life
                      </span>
                    </>
                  ) : isPostpartumMassagePage ? (
                    <>
                      Nurturing the Mother,
                      <br />
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        Restoring the Body
                      </span>
                    </>
                  ) : isInfantBathPage ? (
                    <>
                      Nurturing Your Baby,
                      <br />
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        The Traditional Way
                      </span>
                    </>
                  ) : isMotherBabyComboPage ? (
                    <>
                      Two Journeys,
                      <br />
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        One Complete Care Experience
                      </span>
                    </>
                  ) : (
                    <>
                      By Your Side,
                      <br />
                      <span
                        className="italic font-serif font-bold text-[#7B1131]"
                        style={{ fontFamily: "'Times New Roman', Times, serif", fontWeight: 700 }}
                      >
                        When It Matters Most
                      </span>
                    </>
                  )}
                </h1>

                <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] leading-relaxed max-w-lg">
                  {isConsultationPage
                    ? 'Whether you are planning for pregnancy, preparing for childbirth, navigating postpartum recovery or caring for your child, our general consultation offers a dedicated space to discuss your questions and concerns. Guided by certified childbirth educators and doulas, each session is tailored to your individual circumstances, helping you make informed decisions and confidently navigate your next steps.'
                    : isLactationPage
                    ? 'Every mother and baby has a unique feeding journey. Whether you are breastfeeding for the first time or looking to improve your existing feeding routine, our certified childbirth educators and doulas help you build confidence while equipping your partner with the knowledge to support you throughout your journey.'
                    : isHourlyPage
                    ? "Enjoy the flexibility of professional infant care in the comfort of your home. Whether you need time to rest, attend to personal commitments or manage your daily responsibilities, our hourly care service provides support for your baby's everyday needs, from birth up to one year of age."
                    : isNannyPage
                      ? nannyPageData.hero.description
                      : isPrenatalPage
                        ? 'As your body changes throughout pregnancy, give it the care and attention it deserves. Our specialised prenatal massage combines traditional Indian massage techniques guided by modern safety standards to ease muscular tension, relieve everyday discomfort and promote relaxation.'
                        : isDoulaPage
                          ? 'Prepare for childbirth with personalised guidance and professional support from our certified birth doulas. From birth preparation to labour and the postpartum transition, we provide physical comfort, emotional reassurance and informed guidance for you and your partner.'
                          : isPostpartumMassagePage
                            ? 'Give your body the care and attention it deserves after childbirth. Rooted in traditional Indian postpartum practices, our personalised massage and wrapping services help relieve muscular tension, support physical recovery and promote relaxation during your confinement period.'
                            : isInfantBathPage
                              ? "Bring the warmth of traditional Indian baby care into your home with SEYOL's signature and most-booked service. From a soothing full-body oil massage to a traditional baby bath, we give your baby the nurturing care that generations of Indian families have cherished."
                              : isMotherBabyComboPage
                                ? 'Motherhood begins with two individuals who deserve equal care and attention. Combining our signature infant massage and bath with traditional Indian postpartum massage and wrapping, our Mother & Baby Combo Packages bring personalised care for both mother and baby together in the comfort of your home.'
                                : service.summary}
                </p>

                {/* Compact Meta Info Row (omitted on full Services-hero service pages) */}
                {!isPrenatalPage &&
                  !isDoulaPage &&
                  !isPostpartumMassagePage &&
                  !isInfantBathPage &&
                  !isMotherBabyComboPage &&
                  !isNannyPage &&
                  !isHourlyPage &&
                  !isLactationPage &&
                  !isConsultationPage && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg bg-white/80 backdrop-blur-sm p-3.5 sm:p-4 rounded-2xl border border-[#EAE1D5] text-xs">
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[#7B1131] tracking-wider">
                        Session Duration
                      </div>
                      <div className="font-semibold text-[#3A1D1D] mt-0.5">{service.duration}</div>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase font-bold text-[#7B1131] tracking-wider">
                        When Can You Start
                      </div>
                      <div className="font-semibold text-[#3A1D1D] mt-0.5">
                        {service.recommendedTimeline}
                      </div>
                    </div>
                  </div>
                )}

                {/* CTA Buttons (Matching Services Page Hero) */}
                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      openPricingModal(
                        isConsultationPage
                          ? 'General Consultation'
                          : isLactationPage
                            ? 'Lactation & Feeding Support'
                            : isHourlyPage
                              ? 'Hourly Newborn Support'
                              : service.shortTitle || service.title,
                      )
                    }
                    className="px-8 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <span>Request Pricing</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openCallBooking()}
                    className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/95 hover:bg-white text-[#7B1131] border border-[#EAE1D5] hover:border-[#7B1131]/40 font-heading font-bold text-xs sm:text-sm tracking-wide shadow-2xs hover:scale-105 active:scale-95 transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4 text-[#7B1131]" />
                    <span>Book a 15-Minute Call</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <section className="pt-24 sm:pt-28 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Details */}
          <div className="lg:col-span-7 space-y-4 pl-2 sm:pl-6 md:pl-10 lg:pl-12">


            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-brown tracking-tight leading-[1.12]">
              {service.title}
            </h1>

            <p className="text-sm sm:text-base text-maroon font-serif italic">
              "{service.tagline}"
            </p>

            <p className="text-xs sm:text-sm text-brown-muted leading-relaxed font-medium">
              {service.summary}
            </p>

            {/* If Postpartum Page, show the Two Core Elements */}
            {isPostpartumPage && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-cream-border shadow-warm-xs space-y-1.5">
                  <div className="font-heading font-bold text-sm sm:text-base text-[#7B1131] flex items-center space-x-1.5">
                    <Sparkles className="w-4 h-4 text-gold-dark" />
                    <span>Full-Body Oil Massage</span>
                  </div>
                  <p className="text-[11px] text-brown-muted leading-relaxed">
                    Combines gentle strokes and aromatic oils to ease tension, release muscle knots, and promote whole-body tranquility.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-cream-border shadow-warm-xs space-y-1.5">
                  <div className="font-heading font-bold text-sm sm:text-base text-[#7B1131] flex items-center space-x-1.5">
                    <Heart className="w-4 h-4 text-maroon" />
                    <span>Abdominal Wrap</span>
                  </div>
                  <p className="text-[11px] text-brown-muted leading-relaxed">
                    Gentle compression and support to the abdominal area aiding postpartum healing, reducing swelling, and restoring core stability.
                  </p>
                </div>
              </div>
            )}

            {/* Quick Meta Specs / Package Selectors */}
            {isMotherBabyComboPage ? (
              /* Requirement 7: For Mother & Baby Postpartum Combo, completely remove session duration and when can you start bubbles */
              null
            ) : isNannyPage ? (
              /* Requirement 3: 24/7 Stay-In Confinement Nanny Care - display selectable package durations (no session duration) */
              <div className="space-y-3 bg-cream-light p-4 sm:p-5 rounded-2xl border border-cream-border">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-[#7B1131]">
                    Available Confinement Packages
                  </span>
                  <span className="text-[11px] text-brown-muted font-medium">Select package to enquire</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {['14 Days', '28 Days', '42 Days', '56 Days'].map((pkg) => (
                    <button
                      key={pkg}
                      type="button"
                      onClick={() => setSelectedNannyDuration(pkg)}
                      className={`py-3 px-2 rounded-xl text-xs sm:text-sm font-heading font-extrabold text-center transition-all cursor-pointer ${
                        selectedNannyDuration === pkg
                          ? 'bg-[#7B1131] text-white shadow-warm-xs border border-[#7B1131]'
                          : 'bg-white text-brown border border-cream-border hover:border-[#7B1131]/40'
                      }`}
                    >
                      {pkg}
                    </button>
                  ))}
                </div>
                <div className="text-[11px] text-brown-muted flex items-center justify-between pt-1 border-t border-cream-border/60">
                  <span>Selected Package: <strong className="text-[#7B1131] font-bold">{selectedNannyDuration} Confinement Care</strong></span>
                  <span>Advance booking recommended</span>
                </div>
              </div>
            ) : isPostpartumMassagePage ? (
              /* Requirement 6: Postpartum Massage & Wrap - Classic (60 mins) & Premium (80 mins) + separate starting guidance */
              <div className="space-y-3 bg-cream-light p-4 sm:p-5 rounded-2xl border border-cream-border">
                <div className="text-[11px] font-heading font-extrabold uppercase tracking-wider text-[#7B1131]">
                  Available Sessions:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-white border border-cream-border shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-extrabold text-sm text-[#7B1131]">Classic</span>
                      <span className="text-xs font-bold text-brown bg-cream-light px-2.5 py-0.5 rounded-md">60 minutes</span>
                    </div>
                    <p className="text-[11px] text-brown-muted mt-1 leading-snug">
                      Traditional full-body postpartum oil massage and abdominal binding.
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white border border-cream-border shadow-2xs">
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-extrabold text-sm text-[#7B1131]">Premium</span>
                      <span className="text-xs font-bold text-brown bg-cream-light px-2.5 py-0.5 rounded-md">80 minutes</span>
                    </div>
                    <p className="text-[11px] text-brown-muted mt-1 leading-snug">
                      Deep restorative bodywork, herbal Kizhi hot compress, and firm cotton wrap.
                    </p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-white/90 border border-[#EAC8D2] text-xs text-brown leading-relaxed">
                  <div className="text-[11px] uppercase font-heading font-extrabold text-[#7B1131] mb-1">
                    When Can You Start?
                  </div>
                  <p className="font-medium text-brown">
                    You can typically start 4–5 days after normal delivery or 5–7 days after caesarean section. You can also start after your doctor’s clearance.
                  </p>
                </div>
              </div>
            ) : (
              /* Standard Meta Specs for other services */
              <div className="grid grid-cols-2 gap-3 bg-cream-light p-4 rounded-2xl border border-cream-border text-xs">
                <div>
                  <div className="text-[10px] uppercase font-bold text-brown-muted">Session Duration</div>
                  <div className="font-semibold text-brown mt-0.5">{service.duration}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-brown-muted">When Can You Start</div>
                  <div className="font-semibold text-brown mt-0.5">{service.recommendedTimeline}</div>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() =>
                  openPricingModal(
                    isNannyPage
                      ? `${service.shortTitle || service.title} (${selectedNannyDuration} Package)`
                      : service.shortTitle || service.title,
                  )
                }
                className="px-7 py-3.5 rounded-full bg-maroon hover:bg-maroon-dark text-cream-light font-bold text-xs sm:text-sm shadow-warm-md hover:scale-105 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Request Pricing</span>
                <ArrowRight className="w-4 h-4 text-gold-light" />
              </button>
            </div>
          </div>

          {/* Right Hero Image */}
          <div className="lg:col-span-5 flex justify-center items-center w-full">
            <div className="relative w-full h-[320px] sm:h-[380px] lg:h-[420px] max-w-[480px] rounded-3xl overflow-hidden shadow-2xl border border-cream-border/80 group">
              <img
                src={service.heroImage}
                alt={service.title}
                style={{ objectPosition: service.imagePosition || 'center center' }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

        </div>
      </section>
      )}

      {/* ========================================================================= */}
      {/* PRECONCEPTION 4-PILLAR FOCUS SECTION (Right after Hero)                   */}
      {/* ========================================================================= */}
      {isPreconceptionPage && (
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#7B1131] border-t border-[#600D26]/40 border-b border-[#C89D4B]/25">
          <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto px-2 sm:px-6 md:px-10 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {[
                {
                  title: '60-Minute Consultation',
                  description:
                    'Ample time to discuss your concerns, understand your needs and prepare ahead.',
                  iconBg: 'bg-[#D9ED82]',
                  iconColor: 'text-[#3F5913]',
                  Icon: Clock,
                },
                {
                  title: 'Certified Professionals',
                  description:
                    'Professional guidance from internationally certified doulas and childbirth educators.',
                  iconBg: 'bg-[#E2D7FA]',
                  iconColor: 'text-[#4C2A85]',
                  Icon: ShieldCheck,
                },
                {
                  title: 'Flexible Consultation Modes',
                  description:
                    'In-person sessions in Singapore and virtual sessions accessible from anywhere in the world.',
                  iconBg: 'bg-[#BCEEEF]',
                  iconColor: 'text-[#145C63]',
                  Icon: MapPin,
                },
                {
                  title: 'One-to-One Support',
                  description:
                    'Personalised attention and guidance tailored to your individual needs, lifestyle and pregnancy goals.',
                  iconBg: 'bg-[#D9ED82]',
                  iconColor: 'text-[#3F5913]',
                  Icon: Heart,
                },
              ].map((card) => {
                const IconComponent = card.Icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl bg-[#FAF6EE] border border-[#EAE0D0] p-6 sm:p-7 shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col items-start"
                  >
                    <div
                      className={`w-11 h-11 rounded-full ${card.iconBg} ${card.iconColor} flex items-center justify-center mb-5 shrink-0`}
                    >
                      <IconComponent className="w-5 h-5 stroke-[1.9]" />
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-[#3D1B22] mb-2.5">
                      {card.title}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#4A2E33] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* PRENATAL, BIRTH DOULA, POSTPARTUM & INFANT SECTION 2: 4 FEATURE CARDS     */}
      {/* ========================================================================= */}
      {isPrenatalPage && <PrenatalHighlightsSection />}
      {isDoulaPage && <DoulaHighlightsSection />}
      {isPostpartumMassagePage && <PostpartumHighlightsSection />}
      {isInfantBathPage && <InfantHighlightsSection />}
      {isMotherBabyComboPage && <ComboHighlightsSection />}
      {isNannyPage && <NannyHighlightsSection />}
      {isHourlyPage && <HourlyHighlightsSection />}
      {isLactationPage && <LactationHighlightsSection />}
      {isConsultationPage && <ConsultationHighlightsSection />}

      {/* ========================================================================= */}
      {/* 2. BENEFITS / EXPLORE / ROUTINE SECTIONS (Section 3+)                     */}
      {/* ========================================================================= */}
      {isPrenatalPage ? (
        <PrenatalSupportBodySection />
      ) : isPreconceptionPage ? (
        <PreconceptionExploreSection />
      ) : isDoulaPage ? (
        <DoulaSupportBirthSection />
      ) : isPostpartumMassagePage ? (
        <>
          <PostpartumRoutineSection />
          <PostpartumRecoverySection />
          <PostpartumRightForYouSection
            onBookPostpartum={() => openBooking({ serviceId: 'postpartum-massage-wrap' })}
          />
        </>
      ) : isInfantBathPage ? (
        <>
          <InfantRoutineSection />
          <InfantGrowthSection />
          <InfantRightForYouSection
            onBookInfant={() => openBooking({ serviceId: 'infant-massage-bath' })}
          />
          <InfantPackagesSection
            onRequestPricing={(packageName) => openPricingModal(packageName)}
          />
        </>
      ) : isMotherBabyComboPage ? (
        <>
          <ComboCareSection />
          <ComboRightForYouSection
            onBookCombo={() => openBooking({ serviceId: 'mother-baby-combo' })}
          />
          <ComboPackagesSection
            onRequestPricing={(packageName) => openPricingModal(packageName)}
          />
        </>
      ) : isNannyPage ? (
        <>
          <NannyTakesCareSection />
          <NannyRightForYouSection
            onBookNanny={() => openBooking({ serviceId: 'confinement-nanny' })}
          />
          <NannyPackagesSection
            onRequestPricing={(packageName) => openPricingModal(packageName)}
          />
          <NannyBookingJourneySection
            onBookNanny={() => openBooking({ serviceId: 'confinement-nanny' })}
          />
        </>
      ) : isHourlyPage ? (
        <>
          <HourlyCareSection />
          <HourlyRightForYouSection
            onBookHourly={() => openBooking({ serviceId: 'hourly-newborn-support' })}
          />
        </>
      ) : isLactationPage ? (
        <>
          <LactationExploreSection />
          <LactationPositiveExperienceSection />
          <LactationRightForYouSection
            onBookLactation={() => openBooking({ serviceId: 'lactation-support' })}
          />
        </>
      ) : isConsultationPage ? (
        <>
          <ConsultationHelpSection />
          <ConsultationRightForYouSection />
        </>
      ) : (
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#872341] via-[#6d132c] to-[#4a0b1c] text-white relative overflow-hidden border-y border-maroon-dark/50">
        {/* Ambient Glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-black/25 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Heading & 6 Clean Benefit Items with Checkmarks */}
          <div className="lg:col-span-8 space-y-6 flex flex-col justify-center pl-4 sm:pl-8 lg:pl-[30mm]">
            <div className="space-y-2">

              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-white tracking-tight">
                Benefits Of Service
              </h2>
            </div>

            {/* Benefits List */}
            {isPrenatalPage ? (
              /* Requirement 5: Display the three prenatal benefits as separate, easy-to-read content blocks */
              <div className="space-y-4 max-w-2xl">
                <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm space-y-1.5 transition-all hover:bg-white/15">
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-white flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-gold/20 text-[#E8C574] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span>Alleviating Pregnancy Stress</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-sans pl-7">
                    Amidst hormonal shifts, morning discomforts, and bodily strains, our massages provide a serene relief, addressing both mind and body stress.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm space-y-1.5 transition-all hover:bg-white/15">
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-white flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-gold/20 text-[#E8C574] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span>Boosted Circulation</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-sans pl-7">
                    Prenatal massage eases blood flow, aiding the removal of pooled blood and lactic acid build-up, enhancing muscle oxygenation during pregnancy.
                  </p>
                </div>

                <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm space-y-1.5 transition-all hover:bg-white/15">
                  <h3 className="font-heading font-extrabold text-base sm:text-lg text-white flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-gold/20 text-[#E8C574] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span>Increased Flexibility</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-sans pl-7">
                    Massage can increase flexibility and range of motion by loosening tight hip muscles, offering comfort and the ability to assume diverse birthing positions.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 max-w-2xl">
                {service.features.map((feat, idx) => {
                  const parts = feat.split(' - ');
                  const title = parts[0] || feat;
                  const desc = parts[1] || '';

                  return (
                    <div key={idx} className="flex items-start space-x-3.5 group">
                      <div className="w-6 h-6 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-white shrink-0 group-hover:bg-gold group-hover:text-maroon transition-all shadow-xs mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <div className="text-sm sm:text-base leading-relaxed text-white max-w-xl">
                        <span className="font-extrabold text-white group-hover:text-gold-light transition-colors">
                          {title}
                        </span>
                        {desc && (
                          <span className="font-semibold text-white/95">
                            {' '}– {desc}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: 2 Stacked Luxury Photo Cards */}
          <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-5 justify-center w-full max-w-[380px] mx-auto lg:ml-auto">
            <div className="relative w-full h-[180px] sm:h-[210px] rounded-3xl overflow-hidden shadow-2xl border border-white/20 group bg-neutral-900">
              <img
                src={
                  isPreconceptionPage
                    ? '/assets4/preconception-consultation.jpg'
                    : isConsultationPage
                    ? '/assets4/care-guidance-consultation.jpg'
                    : service.benefitImages?.[0] || benefitImg1.src || (benefitImg1 as any)
                }
                alt={isPreconceptionPage ? 'Personalised Fertility Consultation' : 'Care Guidance Consultation'}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 text-xs text-white flex items-center justify-between shadow-sm">
                <span className="font-semibold text-xs text-cream-light">
                  {isPreconceptionPage || isConsultationPage ? '1-on-1 Guidance' : 'Therapeutic Touch'}
                </span>
                <span className="text-gold-light text-[10px] uppercase font-bold tracking-wider">
                  {isPreconceptionPage || isConsultationPage ? 'Roadmap Session' : 'Certified Care'}
                </span>
              </div>
            </div>

            <div className="relative w-full h-[180px] sm:h-[210px] rounded-3xl overflow-hidden shadow-2xl border border-white/20 group bg-neutral-900">
              <img
                src={
                  isPreconceptionPage
                    ? '/assets4/care-guidance-consultation.jpg'
                    : isConsultationPage
                    ? '/assets4/preconception-consultation.jpg'
                    : service.benefitImages?.[1] || benefitImg2.src || (benefitImg2 as any)
                }
                alt={isPreconceptionPage ? 'Wellness Planning' : 'Care Advisor'}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/20 text-xs text-white flex items-center justify-between shadow-sm">
                <span className="font-semibold text-xs text-cream-light">
                  {isPreconceptionPage || isConsultationPage ? 'Bespoke Care Protocol' : 'Relaxation & Relief'}
                </span>
                <span className="text-gold-light text-[10px] uppercase font-bold tracking-wider">
                  {isPreconceptionPage || isConsultationPage ? 'Family Preparedness' : 'Deep Calm'}
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>
      )}

      {/* ========================================================================= */}
      {/* 3. HOW IS IT DONE? SECTION (Omitted on Preconception, Prenatal, Doula, Postpartum & Infant) */}
      {/* ========================================================================= */}
      {!isPreconceptionPage &&
        !isPrenatalPage &&
        !isDoulaPage &&
        !isPostpartumMassagePage &&
        !isInfantBathPage &&
        !isMotherBabyComboPage &&
        !isNannyPage &&
        !isHourlyPage &&
        !isLactationPage &&
        !isConsultationPage && (
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-cream-border">
          <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            <div className="lg:col-span-7 space-y-7 pl-4 sm:pl-8 lg:pl-[30mm]">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#7B1131] tracking-tight">
                How is it done?
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-brown-dark leading-relaxed">
                <div className="flex items-start space-x-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7B1131] mt-2 shrink-0" />
                  <p className="leading-relaxed">
                    <strong className="font-extrabold text-brown">Therapeutic Protocol &amp; Procedure:</strong>{' '}
                    <span className="text-brown/90 font-medium">
                      {service.summary}
                    </span>
                  </p>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7B1131] mt-2 shrink-0" />
                  <p className="leading-relaxed">
                    <strong className="font-extrabold text-brown">Key Physiological &amp; Emotional Benefits:</strong>{' '}
                    <span className="text-brown/90 font-medium">
                      {service.benefit}
                    </span>
                  </p>
                </div>

                {/* Duration: Suppressed for Mother & Baby Combo */}
                {!isMotherBabyComboPage && service.duration && (
                  <div className="flex items-start space-x-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#7B1131] mt-2 shrink-0" />
                    <p className="leading-relaxed">
                      <strong className="font-extrabold text-brown">Duration:</strong>{' '}
                      <span className="text-brown/90 font-medium">
                        {service.duration}
                      </span>
                    </p>
                  </div>
                )}

                {/* When Can You Start: Suppressed for Mother & Baby Combo */}
                {!isMotherBabyComboPage && service.recommendedTimeline && (
                  <div className="flex items-start space-x-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#7B1131] mt-2 shrink-0" />
                    <p className="leading-relaxed">
                      <strong className="font-extrabold text-brown">When Can You Start:</strong>{' '}
                      <span className="text-brown/90 font-medium">
                        {service.recommendedTimeline}
                      </span>
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  onClick={() =>
                    openEnquiry({
                      serviceTitle: isNannyPage
                        ? `${service.title} (${selectedNannyDuration} Package)`
                        : service.title,
                    })
                  }
                  className="bg-[#7B1131] hover:bg-[#5e0c24] text-white px-9 py-3 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </div>

            {/* Right Column: Image Frame */}
            <div className="lg:col-span-5 flex justify-center items-center w-full">
              <div className="relative w-full max-w-[380px] h-[440px] sm:h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-cream-border/80 group bg-neutral-900">
                <img
                  src={
                    isConsultationPage
                      ? '/assets4/care-guidance-consultation.jpg'
                      : service.processImage || benefitImg1.src || (benefitImg1 as any)
                  }
                  alt={isConsultationPage ? 'Care Guidance Session' : 'How is it done'}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 4. POSTPARTUM BATH ADD-ON SECTION (Postpartum Massage Only)               */}
      {/* ========================================================================= */}
      {isPostpartumMassagePage && (
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-cream/70 border-b border-cream-border">
          <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto space-y-12">
            
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#7B1131] tracking-tight">
                Postpartum Bath Add-On
              </h2>
              <p className="text-xs sm:text-sm text-brown-muted leading-relaxed">
                We combine our specially curated SEYOL Ayurvedic Herbal Bath Sachets with fresh herbs and essential oils in warm water to create a cocoon of comfort for you to unwind.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[
                {
                  title: 'Postpartum Healing',
                  desc: 'Ayurvedic herbs used in the bath aid tissue repair, soothe perineal discomfort, and reduce inflammation after childbirth.',
                  icon: Heart,
                },
                {
                  title: 'Improved Sleep',
                  desc: 'The soothing effects of warm water infused with medicinal herbs prepare new mothers for deep, revitalizing sleep.',
                  icon: Clock,
                },
                {
                  title: 'Detoxification',
                  desc: 'Ayurvedic botanicals support natural perspiration and lymphatic drainage, promoting wholesome bodily cleansing.',
                  icon: Sparkles,
                },
                {
                  title: 'Uplifts Mood',
                  desc: 'Aromatic herbal essences offer mood-enhancing aromatherapy, uplifting your spirits and creating emotional serenity.',
                  icon: Smile,
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl p-6 border border-cream-border shadow-warm-sm hover:shadow-warm-md transition-all duration-300 flex flex-col justify-between space-y-3"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-maroon-soft text-maroon flex items-center justify-center shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-heading font-bold text-base sm:text-lg text-brown">{item.title}</h3>
                      <p className="text-xs text-brown-muted leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Timing Note Card */}
            <div className="max-w-xl mx-auto bg-white border border-gold/40 rounded-2xl p-5 text-center shadow-warm-xs space-y-1">
              <div className="font-heading font-bold text-sm sm:text-base text-[#7B1131]">
                Total Duration of Postpartum Massage, Bath &amp; Wrap
              </div>
              <p className="text-xs text-brown font-semibold">
                Each session is 1 hour 30 Minutes long.
              </p>
            </div>

          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 5. COMBINED PACKAGES / ELIGIBILITY SECTIONS                               */}
      {/* ========================================================================= */}
      {isDoulaPage ? (
        <>
          <DoulaRightForYouSection
            onBookDoula={() => openBooking({ serviceId: 'birth-doula-support' })}
          />
          <DoulaPackagesSection
            onBookPackage={(packageId) =>
              openBooking({ serviceId: 'birth-doula-support', packageId })
            }
            onRequestPricing={(packageName) => openPricingModal(packageName)}
          />
        </>
      ) : isPrenatalPage ? (
        <PrenatalRightForYouSection
          onBookPrenatal={() => openBooking({ serviceId: 'prenatal-massage' })}
        />
      ) : isPreconceptionPage ? (
        <PreconceptionRightForYouSection
          onBookConsultation={() => openBooking({ serviceId: 'preconception-support' })}
        />
      ) : !isPostpartumMassagePage &&
        !isInfantBathPage &&
        !isMotherBabyComboPage &&
        !isNannyPage &&
        !isHourlyPage &&
        !isLactationPage &&
        !isConsultationPage ? (
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-cream/40 border-b border-cream-border relative overflow-hidden">
        <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto space-y-12 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">

            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#7B1131] tracking-tight">
              Combined Packages
            </h2>
            <p className="text-xs sm:text-sm text-brown-muted leading-relaxed">
              Comprehensive mother and infant care journeys curated for complete healing, relaxation, and bonding.
            </p>
          </div>

          {/* Bento Grid for Dynamic SEYOL Combined Packages */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {combinedPackages.map((pkg: any, idx: number) => {
              const isPopularTier = pkg.isPopular || pkg.popular;
              const sessionText = pkg.sessions || (pkg.infantSessions ? `${pkg.infantSessions} • ${pkg.postpartumSessions}` : 'Custom Schedule');
              const priceDisplay = pkg.price ? `₹${Number(pkg.price).toLocaleString()}` : (pkg.priceNote || 'Custom Quote');

              return (
                <div
                  key={pkg.id || idx}
                  className={`bg-white rounded-3xl p-7 sm:p-8 transition-all duration-500 flex flex-col justify-between group hover:-translate-y-2 relative overflow-hidden ${
                    isPopularTier
                      ? 'border-2 border-[#7B1131] shadow-warm-xl ring-4 ring-[#7B1131]/10'
                      : 'border border-cream-border hover:border-maroon/40 shadow-warm-sm hover:shadow-warm-lg'
                  }`}
                >
                  {isPopularTier && (
                    <div className="absolute top-0 right-0 bg-[#7B1131] text-gold-light text-[10px] font-extrabold uppercase tracking-widest py-1 px-4 rounded-bl-2xl shadow-sm flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-gold-light" />
                      <span>Most Chosen</span>
                    </div>
                  )}

                  <div className="space-y-6">
                    <div className="flex items-center justify-between pt-1">
                      <div className="w-10 h-10 rounded-2xl bg-maroon-soft border border-maroon/20 flex items-center justify-center text-maroon font-heading font-extrabold text-sm shadow-xs group-hover:bg-[#7B1131] group-hover:text-cream-light transition-colors duration-300">
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-brown group-hover:text-[#7B1131] transition-colors">
                        {pkg.name}
                      </h3>
                      <div className="text-[11px] font-semibold text-brown-muted uppercase tracking-wider">
                        Care Package Inclusions
                      </div>
                    </div>

                    <div className="space-y-3 pt-1">
                      <div className="p-3.5 rounded-2xl bg-cream-light/80 border border-cream-border group-hover:border-maroon/20 transition-colors space-y-1.5">
                        <div className="flex items-center space-x-2 text-xs font-bold text-[#7B1131]">
                          <Baby className="w-3.5 h-3.5 text-gold-dark shrink-0" />
                          <span>Included Sessions &amp; Care</span>
                        </div>
                        <div className="text-xs text-brown font-semibold pl-5.5">
                          {sessionText}
                        </div>
                        {(pkg.details || pkg.description) && (
                          <p className="text-xs text-brown-muted pl-5.5 leading-relaxed font-medium">
                            {pkg.details || pkg.description}
                          </p>
                        )}
                      </div>

                      <div className="p-3 rounded-2xl bg-[#FAF2F4] border border-[#7B1131]/20 flex items-center justify-between">
                        <span className="text-xs text-brown font-medium">Session Rate / Price:</span>
                        <span suppressHydrationWarning className="font-heading font-bold text-sm sm:text-base text-[#7B1131]">
                          {priceDisplay}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-cream-border/80 mt-6 flex flex-col gap-2">
                    <button
                      onClick={() => openBooking({ serviceId: bookingKey, packageId: pkg.id })}
                      className="w-full py-3 px-5 rounded-2xl bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-warm-sm hover:shadow-warm-md transition-all duration-300 group-hover:scale-[1.02] cursor-pointer"
                    >
                      <span>Book Care Package</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-light group-hover:translate-x-1 transition-transform" />
                    </button>
                    <a
                      href={pkg.waLink || 'https://wa.me/919940149090'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-2xl bg-cream border border-cream-border text-brown hover:text-maroon hover:bg-cream-dark font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>WhatsApp Pricelist</span>
                    </a>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>
      ) : null}

      {/* ========================================================================= */}
      {/* 6. WHAT OUR CLIENTS HAVE TO SAY ABOUT SEYOL? (Omitted on full pages)     */}
      {/* ========================================================================= */}
      {!isPrenatalPage &&
        !isDoulaPage &&
        !isInfantBathPage &&
        !isMotherBabyComboPage &&
        !isNannyPage &&
        !isHourlyPage &&
        !isLactationPage &&
        !isConsultationPage && (
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto w-full">
        <div className="bg-[#f5e3df] text-brown rounded-3xl p-8 sm:p-12 shadow-warm-lg border border-cream-border relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Text and CTA */}
          <div className="space-y-4 text-left max-w-xl z-10">
            <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#7B1131] tracking-tight leading-snug">
              What Our Clients Have To Say About SEYOL?
            </h3>
            <p className="text-xs sm:text-sm text-brown leading-relaxed font-medium">
              Read authentic postpartum stories, reviews, and recovery experiences from mothers across Singapore and India.
            </p>
            <div className="pt-2">
              <a
                href="https://www.facebook.com/seyolsgindiandoula"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 rounded-md bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-xs sm:text-sm shadow-md transition-all inline-flex items-center space-x-2 cursor-pointer"
              >
                <span>Read Written Reviews</span>
                <ExternalLink className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Right Video / Testimonial Preview Card */}
          <div className="relative w-full max-w-[440px] h-[220px] sm:h-[260px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/80 group z-10">
            <Image
              src={clientReviewImg}
              alt="SEYOL Client Video Testimonial"
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-white/90 text-[#7B1131] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>
            </div>
            {/* Tamil Subtitle Bar */}
            <div className="absolute bottom-2 left-2 right-2 bg-black/75 backdrop-blur-sm px-3 py-1.5 rounded-lg text-white text-[11px] text-center font-medium">
              சியோலக் மாஸா அக்கா வந்து மசாஜ் பண்ணி...
            </div>
          </div>

          {/* Decorative Circles on Bottom Right */}
          <div className="w-20 h-20 rounded-full bg-[#d09e9e]/50 absolute -bottom-6 -right-6 pointer-events-none" />
          <div className="w-10 h-10 rounded-full bg-[#7B1131]/70 absolute bottom-6 right-14 pointer-events-none" />
          <div className="w-6 h-6 rounded-full bg-white absolute bottom-16 right-4 pointer-events-none" />
        </div>
      </section>
      )}

      {/* ========================================================================= */}
      {/* 7. FREQUENTLY ASKED QUESTIONS (Accordion — Section 5 on Prenatal)         */}
      {/* ========================================================================= */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white border-b border-cream-border">
        <div className="max-w-4xl mx-auto space-y-10">
          
          <div className="text-center space-y-2">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-4xl lg:text-[44px] font-extrabold text-[#7B1131] tracking-tight">
              {isConsultationPage ? (
                !consultationFaqData.sectionTitle ||
                consultationFaqData.sectionTitle === 'Quick Answers Before You Book' ? (
                  <>
                    Quick Answers{' '}
                    <span
                      className="italic font-serif font-bold text-[#7B1131]"
                      style={{ fontFamily: "'Times New Roman', Times, serif" }}
                    >
                      Before You Book
                    </span>
                  </>
                ) : (
                  consultationFaqData.sectionTitle
                )
              ) : isLactationPage ? (
                lactationFaqData.sectionTitle || 'Frequently Asked Questions'
              ) : isHourlyPage ? (
                <>
                  Quick Answers{' '}
                  <span
                    className="italic font-serif font-bold text-[#7B1131]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    Before You Book
                  </span>
                </>
              ) : isNannyPage ? (
                <>
                  {nannyPageData.faqSection.titlePrefix}{' '}
                  <span
                    className="italic font-serif font-bold text-[#7B1131]"
                    style={{ fontFamily: "'Times New Roman', Times, serif" }}
                  >
                    {nannyPageData.faqSection.titleHighlight}
                  </span>
                </>
              ) : isDoulaPage ? (
                doulaFaqData.sectionTitle || 'Quick Answers Before You Book'
              ) : isPrenatalPage ? (
                prenatalFaqData.sectionTitle || 'Quick Answers Before You Book'
              ) : isInfantBathPage ? (
                infantFaqData.sectionTitle || 'Quick Answers Before You Book'
              ) : isMotherBabyComboPage ? (
                comboFaqData.sectionTitle || 'Quick Answers Before You Book'
              ) : isPreconceptionPage ? (
                'Quick Answers Before You Book'
              ) : (
                'Frequently Asked Questions'
              )}
            </h2>
            {isLactationPage && (
              <p className="font-heading text-base sm:text-lg font-bold text-[#3A1D1D]">
                Quick Answers{' '}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Before You Book
                </span>
              </p>
            )}
            {!isPreconceptionPage &&
              !isPrenatalPage &&
              !isDoulaPage &&
              !isInfantBathPage &&
              !isMotherBabyComboPage &&
              !isNannyPage &&
              !isHourlyPage &&
              !isLactationPage &&
              !isConsultationPage && (
              <p className="text-xs sm:text-sm text-brown-muted">
                Clear answers regarding postpartum scheduling, packages, and recovery guidelines.
              </p>
            )}
          </div>

          <div className="space-y-3">
            {(isConsultationPage
              ? consultationFaqData.faqs
              : isLactationPage
                ? lactationFaqData.faqs
                : isHourlyPage
                  ? hourlyFaqs
                  : isNannyPage
                    ? nannyPageData.faqSection.faqs
                    : isDoulaPage
                      ? doulaFaqData.faqs
                      : isPrenatalPage
                        ? prenatalFaqData.faqs
                        : isInfantBathPage
                          ? infantFaqData.faqs
                          : isMotherBabyComboPage
                            ? comboFaqData.faqs
                            : isPreconceptionPage
                              ? preconceptionFaqs
                              : postpartumFaqs
            ).map((faq, idx) => {
              const isOpen = openPostpartumFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-cream-border overflow-hidden transition-all duration-200 bg-cream-light/60"
                >
                  <button
                    onClick={() => setOpenPostpartumFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left font-heading font-bold text-sm sm:text-base text-brown flex items-center justify-between gap-4 cursor-pointer hover:text-maroon transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-maroon shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-brown-muted shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-brown leading-relaxed font-medium border-t border-cream-border/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* RELATED SERVICES & CLASSES SECTION                                        */}
      {/* ========================================================================= */}
      {isPrenatalPage && <PrenatalRelatedSection />}
      {isDoulaPage && <DoulaRelatedSection />}
      {isInfantBathPage && <InfantRelatedSection />}
      {isMotherBabyComboPage && <ComboRelatedSection />}
      {isNannyPage && <NannyRelatedSection />}
      {isHourlyPage && <HourlyRelatedSection />}
      {isConsultationPage && <ConsultationRelatedSection />}

      {isLactationPage && (
        <>
          {/* SECTION 7: TESTIMONIALS (Trusted by Families at Every Stage) */}
          <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto w-full">
            <TestimonialCarousel filterStage="all" />
          </section>

          {/* SECTION 8: EXPLORE RELATED SERVICES & CLASSES */}
          <LactationRelatedSection />
        </>
      )}

      {/* ========================================================================= */}
      {/* 8. LACTATION SUPPORT SECTION (Omitted on full pages)                      */}
      {/* ========================================================================= */}
      {!isPrenatalPage &&
        !isDoulaPage &&
        !isInfantBathPage &&
        !isMotherBabyComboPage &&
        !isNannyPage &&
        !isHourlyPage &&
        !isLactationPage &&
        !isConsultationPage && (
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FFFDF9] via-cream to-[#FBF8F2] border-b border-cream-border relative overflow-hidden">
        <div className="max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto space-y-16 relative z-10">
          
          {/* Overlapping Hero Layout matching reference design */}
          <div className="relative max-w-5xl mx-auto pb-6 lg:pb-14">
            
            {/* Left Photo Container with Maroon Border */}
            <div className="relative w-full lg:w-[72%] h-[300px] sm:h-[380px] md:h-[430px] border-2 border-[#7B1131] rounded-none sm:rounded-sm overflow-hidden shadow-xl">
              <Image
                src={lactationCareImg}
                alt="Lactation Support Care"
                fill
                priority
                unoptimized
                className="object-cover object-center"
              />
            </div>

            {/* Overlapping Dusty Rose Card on Bottom Right */}
            <div className="bg-[#caa0a0] text-[#3d0f19] p-6 sm:p-8 md:p-9 rounded-none sm:rounded-sm shadow-2xl w-full lg:max-w-[460px] lg:absolute lg:bottom-0 lg:right-0 z-20 space-y-4 text-left border border-white/25 mt-4 lg:mt-0">
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#7B1131] tracking-tight leading-snug">
                Lactation Support
              </h2>
              
              <p className="text-xs sm:text-sm text-[#4a121f] leading-relaxed font-medium">
                Welcome to our lactation support service, empowering mothers on their breastfeeding journey. Our consultants offer personalized care and expert advice for a successful experience, whether you're a first-time mother or facing challenges. We're committed to helping you achieve your breastfeeding goals and fostering a strong bond with your baby.
              </p>

              <div className="pt-1">
                <button
                  onClick={() => openPricingModal('Lactation Support Consultation')}
                  className="px-6 py-2.5 bg-[#7B1131] hover:bg-[#5e0c24] text-white font-bold text-xs rounded-sm transition-colors shadow-sm cursor-pointer"
                >
                  Request Pricing
                </button>
              </div>
            </div>

          </div>

          {/* 5 Lactation Guidance Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {lactationPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-cream-border shadow-warm-sm hover:shadow-warm-md transition-all duration-300 flex flex-col justify-between space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-maroon-soft text-[#7B1131] flex items-center justify-center shadow-xs">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-[#7B1131]">{pillar.title}</h3>
                    <p className="text-xs text-brown-muted leading-relaxed font-medium">{pillar.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lactation FAQs */}
          <div className="max-w-4xl mx-auto space-y-6 pt-4">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#7B1131] text-center">
              Lactation Support FAQs
            </h3>

            <div className="space-y-3">
              {lactationFaqs.map((faq, idx) => {
                const isOpen = openLactationFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-cream-border overflow-hidden transition-all duration-200 bg-white shadow-2xs"
                  >
                    <button
                      onClick={() => setOpenLactationFaq(isOpen ? null : idx)}
                      className="w-full p-5 text-left font-heading font-bold text-sm sm:text-base text-brown flex items-center justify-between gap-4 cursor-pointer hover:text-maroon transition-colors"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-maroon shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-brown-muted shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-brown leading-relaxed font-medium border-t border-cream-border/60 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
      )}

      {/* ========================================================================= */}
      {/* TESTIMONIALS (Trusted by Families at Every Stage)                         */}
      {/* ========================================================================= */}
      {!isLactationPage && (
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[96%] xl:max-w-[95%] 2xl:max-w-[1720px] mx-auto w-full">
        <TestimonialCarousel
          filterStage={
            isPrenatalPage ||
            isDoulaPage ||
            isPostpartumMassagePage ||
            isInfantBathPage ||
            isMotherBabyComboPage ||
            isNannyPage ||
            isHourlyPage ||
            isConsultationPage
              ? 'all'
              : service.stages[0] || 'all'
          }
          heading={
            isNannyPage ? (
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
                {nannyPageData.testimonialsSection.titlePrefix}{' '}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  {nannyPageData.testimonialsSection.titleHighlight}
                </span>
              </h2>
            ) : undefined
          }
          subtitle={
            isNannyPage
              ? nannyPageData.testimonialsSection.subtitle
              : undefined
          }
        />
      </section>
      )}

      {/* ========================================================================= */}
      {/* EXISTING RESOURCE SECTION (Your First SEYOL Resource)                     */}
      {/* ========================================================================= */}
      {(isPrenatalPage ||
        isDoulaPage ||
        isPostpartumMassagePage ||
        isInfantBathPage ||
        isMotherBabyComboPage ||
        isNannyPage ||
        isHourlyPage ||
        isLactationPage ||
        isConsultationPage) && (
        <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 site-container mx-auto w-full border-b border-cream-border/60">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-2.5">
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
                {isNannyPage ? nannyPageData.resourceSection.titlePrefix : 'Your First SEYOL'}{' '}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  {isNannyPage ? nannyPageData.resourceSection.titleHighlight : 'Resource'}
                </span>
              </h2>
              {isNannyPage &&
                nannyPageData.resourceSection.subtitle?.trim() &&
                nannyPageData.resourceSection.subtitle.trim() !==
                  'Start with a free pack of practical checklists and guides for pregnancy, postpartum and newborn care.' && (
                  <p className="font-sans text-sm sm:text-base md:text-lg text-brown-muted max-w-2xl mx-auto leading-relaxed">
                    {nannyPageData.resourceSection.subtitle}
                  </p>
                )}
            </div>

            <EmailCapture
              bundleTitle={isNannyPage ? nannyPageData.resourceSection.bundleTitle : undefined}
              bundleDescription={
                isNannyPage &&
                nannyPageData.resourceSection.bundleDescription?.trim() !==
                  'Start with a free pack of practical checklists and guides for pregnancy, postpartum and newborn care.'
                  ? nannyPageData.resourceSection.bundleDescription
                  : undefined
              }
              formTitle={isNannyPage ? nannyPageData.resourceSection.formTitle : undefined}
            />
          </div>
        </section>
      )}

    </div>
  );
}
