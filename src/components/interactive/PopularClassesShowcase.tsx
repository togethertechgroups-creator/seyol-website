'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Star, 
  ArrowRight, 
  Clock, 
  MapPin, 
  Users, 
  CheckCircle2, 
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';
import { useCmsContent } from '../../context/CmsDynamicContext';

interface PopularClassItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  whoItIsFor: string;
  image: string;
  duration: string;
  mode: string;
  modeShort: string;
  pricing: number;
  priceNote: string;
  rating: string;
  graduatesCount: string;
  highlights: string[];
}

const POPULAR_CLASSES: PopularClassItem[] = [
  {
    id: 'birth-prep',
    slug: 'preparing-for-birth-with-seyol',
    title: 'Birth Preparation Class',
    tagline: 'Master physiological birth mechanics, active breathing techniques, and hands-on partner labour support.',
    whoItIsFor: 'Pregnant women in 2nd or 3rd trimester and their birth partners wanting physiological birth mechanics and labour comfort.',
    image: '/images/training-maternity-support.jpg',
    duration: '3.0 Hours',
    mode: 'Live Interactive Online & Studio (Chennai)',
    modeShort: 'Studio & Online',
    pricing: 2200,
    priceNote: 'Couple Pass • Partner Admitted Free',
    rating: '4.98/5 Rating',
    graduatesCount: '2,800+ Couples Graduated',
    highlights: [
      'Physiological birth mechanics, hormonal cascade & labour stages',
      'Active pain-coping: rhythmic breathing, vocal toning & movement',
      'Hands-on partner counter-pressure, hip squeezes & birth positions',
      'Hospital bag sanctuary packing, birth preferences & informed consent'
    ]
  },
  {
    id: 'newborn-care',
    slug: 'newborn-care-essentials-for-modern-parents',
    title: 'Newborn Care Class for New Parents',
    tagline: 'Demystify the first 100 days. Build rock-solid confidence in swaddling, paediatric sleep, and infant soothing.',
    whoItIsFor: 'First-time and expectant parents preparing for day-to-day newborn routines, soothing, sleep, and hygiene.',
    image: '/images/training-newborn-care.jpg',
    duration: '2.0 Hours',
    mode: 'Live Interactive Online (Zoom HD)',
    modeShort: 'Live Online',
    pricing: 1500,
    priceNote: 'Couple Pass • Partner Admitted Free',
    rating: '4.99/5 Rating',
    graduatesCount: '3,400+ Parents Trained',
    highlights: [
      'Decoding the 5 primary newborn hunger, tiredness, and crying cues',
      'Paediatric safe sleep practices, room temperature & safe swaddling',
      'Effective burping mechanics, diapering & umbilical cord stump hygiene',
      'Establishing gentle day/night conditioning and daily rhythm'
    ]
  },
  {
    id: 'baby-massage',
    slug: 'traditional-baby-massage-and-bath-workshop',
    title: 'Traditional Baby Massage & Bath Class',
    tagline: 'Hands-on masterclass in time-tested Ayurvedic & Siddha infant touch, colic soothing, and warm bath rituals.',
    whoItIsFor: 'Expectant parents in 3rd trimester and parents with newborns aged 0–6 months. Both parents are welcomed together.',
    image: '/images/training-infant-massage.jpg',
    duration: '2.5 Hours',
    mode: 'In-Person Studio (Chennai) & Live Interactive Online',
    modeShort: 'Studio & Online',
    pricing: 1800,
    priceNote: 'Couple Pass • Partner Admitted Free',
    rating: '5.0/5 Rating',
    graduatesCount: '3,200+ Parents Trained',
    highlights: [
      'Traditional Indian infant massage strokes & neuro-developmental bonding',
      'Specialized colic, gas, and reflux soothing routines (I Love U & bicycle strokes)',
      'Safe warm bath hold, water temperature check & herbal wash powders',
      'Hands-on practice with weighted anatomical simulation dolls'
    ]
  },
  {
    id: 'postpartum-prep',
    slug: 'postpartum-and-confinement-preparation',
    title: 'Postpartum & Confinement Preparation Class',
    tagline: 'Holistic preparation for fourth trimester healing, traditional South Indian belly binding, and maternal recovery.',
    whoItIsFor: 'Expectant mothers and partners preparing for 4th trimester recovery, maternal confinement rituals, and healing nutrition.',
    image: '/images/preparing-postpartum.jpg',
    duration: '2.5 Hours',
    mode: 'Live Interactive Online & Studio',
    modeShort: 'Studio & Online',
    pricing: 1800,
    priceNote: 'Couple Pass • Partner Admitted Free',
    rating: '4.97/5 Rating',
    graduatesCount: '2,100+ Mothers Supported',
    highlights: [
      'Sacred 40-day postpartum healing roadmap and fourth trimester expectations',
      'Traditional South Indian belly binding (Bengkung/cotton wrap) technique',
      'Herbal water preparation, sitz baths, and pelvic floor restoration',
      'Emotional recovery, postpartum mood wellness & confinement meal planning'
    ]
  }
];

export const PopularClassesShowcase: React.FC = () => {
  const { openEnquiry } = useQuickEnquiry();
  const { classesPopularData } = useCmsContent();
  const title = classesPopularData?.sectionTitle || 'Popular Classes Parents Start With';
  const subtitle = classesPopularData?.sectionSubtitle || 'These four core masterclasses provide the physical techniques, physiological clarity, and daily routines that empower new parents from day one.';
  const classList = classesPopularData?.classes ?? POPULAR_CLASSES;

  return (
    <div className="w-full space-y-10 sm:space-y-12 font-sans">
      
      {/* ── Section Heading with 'Start With' in Times New Roman italics ── */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#2D2422] tracking-tight leading-[1.18]">
          {title.includes('Start With') ? (
            <>
              {title.replace('Start With', '')}
              <span className="font-serif italic font-normal text-[#7B1131]" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
                Start With
              </span>
            </>
          ) : (
            title
          )}
        </h2>
        <p className="font-sans text-xs sm:text-sm md:text-base text-[#5C504D] max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* ── 2-Column Grid of Extra-Large High-Impact Cards ── */}
      {classList.length === 0 ? (
        <div className="text-center py-12 px-6 bg-white rounded-3xl border border-[#EAE1D5] max-w-2xl mx-auto text-sm text-[#5C504D]">
          No popular classes are currently featured. Please check back soon or reach out for cohort recommendations.
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto">
        {classList.map((cls) => {
          const detailHref = `/classes/${cls.slug || cls.id}`;
          const imageSrc = cls.image || '/images/training-maternity-support.jpg';
          const highlights = (cls.highlights || []).filter((h) => h.trim().length > 0);
          const numericPrice = Number(cls.pricing) || 0;

          return (
            <div
              key={cls.id}
              className="bg-white rounded-3xl sm:rounded-[32px] border border-[#EAE1D5] shadow-[0_8px_30px_rgba(58,29,29,0.08)] hover:shadow-[0_20px_48px_rgba(58,29,29,0.14)] hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden group"
            >
              {/* ── Large Feature Photo Header ── */}
              <div className="relative w-full aspect-[16/9] sm:h-[280px] overflow-hidden bg-[#FAF6EE] shrink-0">
                <Image
                  src={imageSrc}
                  alt={cls.title || 'SEYOL Popular Class'}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle vignette gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10 pointer-events-none" />

                {/* Top-Right Price & Couple Pass Pill */}
                <div className="absolute top-4 right-4 z-10 flex items-center space-x-1.5">
                  <span className="inline-flex items-center text-xs sm:text-sm font-extrabold text-[#2D2422] bg-white/95 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-[#EAE1D5] shadow-xs">
                    ₹{numericPrice.toLocaleString()}
                  </span>
                </div>

                {/* Bottom Left Student Social Proof */}
                {(cls.rating || cls.graduatesCount) && (
                  <div className="absolute bottom-3 left-4 z-10 flex items-center gap-2">
                    {cls.rating && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-black/55 backdrop-blur-xs px-2.5 py-1 rounded-md">
                        <Star className="w-3 h-3 fill-[#F9DF88] text-[#F9DF88]" />
                        <span>{cls.rating}</span>
                      </span>
                    )}
                    {cls.graduatesCount && (
                      <span className="hidden sm:inline-flex text-[11px] font-semibold text-white/90 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-md">
                        {cls.graduatesCount}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* ── Extra-Spacious Card Body ── */}
              <div className="p-6 sm:p-8 lg:p-9 flex flex-col flex-1">
                
                {/* Title */}
                <Link href={detailHref} className="block group/title mb-2">
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl lg:text-[25px] text-[#2D2422] group-hover/title:text-[#7B1131] transition-colors leading-tight">
                    {cls.title}
                  </h3>
                </Link>

                {/* Tagline */}
                <p className="font-sans text-xs sm:text-sm text-[#5C504D] leading-relaxed mb-4">
                  {cls.tagline}
                </p>

                {/* Who it is for Box */}
                <div className="p-3.5 sm:p-4 rounded-xl bg-[#FAF6EE] border border-[#EAE1D5] mb-5 text-xs sm:text-[13px] text-[#4A3E3D] leading-relaxed">
                  <strong className="font-bold text-[#7B1131]">Who it&apos;s for: </strong>
                  {cls.whoItIsFor}
                </div>

                {/* Practical Takeaways */}
                <div className="space-y-2 mb-6 flex-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#8A7B78]">
                    Key Practical Takeaways:
                  </div>
                  <ul className="space-y-2">
                    {highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start text-xs sm:text-[13px] text-[#4A3E3D] leading-snug">
                        <span className="text-[#B7791F] font-bold mr-2 text-sm leading-none shrink-0 mt-0.5">✓</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ── Metadata Strip (Tuition, Duration, Partner Free) ── */}
                <div className="pt-4 border-t border-[#F0E8DE] flex items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#8A7B78] block tracking-wider">
                      Couple Tuition
                    </span>
                    <span className="font-serif font-bold text-xl sm:text-2xl text-[#7B1131]">
                      ₹{numericPrice.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-[10.5px] uppercase font-bold text-[#B7791F] bg-[#FFF8E7] border border-[#F3E5AB] px-2.5 py-0.5 rounded-full inline-block">
                      Partner Free
                    </span>
                    <span className="text-xs font-semibold text-[#4A3E3D] block mt-1">
                      {cls.duration} • <span className="text-[#7B1131]">{cls.modeShort}</span>
                    </span>
                  </div>
                </div>

                {/* ── Action Buttons ── */}
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={() => openEnquiry({ classTitle: cls.title })}
                    className="w-full sm:flex-1 py-3 px-5 rounded-xl bg-[#7B1131] hover:bg-[#600D26] text-white font-bold text-xs sm:text-sm shadow-warm-sm transition-all flex items-center justify-center space-x-1.5 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>Reserve Couple Pass</span>
                    <ArrowRight className="w-4 h-4 text-[#F9DF88]" />
                  </button>

                  <Link
                    href={detailHref}
                    className="w-full sm:w-auto py-3 px-5 rounded-xl bg-[#FAF6EE] hover:bg-[#F2ECE1] text-[#2D2422] text-xs sm:text-sm font-bold border border-[#EAE1D5] text-center transition-all cursor-pointer whitespace-nowrap"
                  >
                    View Syllabus
                  </Link>
                </div>

              </div>
            </div>
          );
        })}
      </div>
      )}

    </div>
  );
};

export default PopularClassesShowcase;