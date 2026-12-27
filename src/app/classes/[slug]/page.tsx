'use client';

import React, { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { 
  Clock, 
  MapPin, 
  Users, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  ChevronLeft, 
  Award,
  Video,
  Gift,
  BookOpen
} from 'lucide-react';
import { classesData } from '../../../data/classes';
import { useQuickEnquiry } from '../../../context/QuickEnquiryContext';
import { useCmsContent } from '../../../context/CmsDynamicContext';
import { ClassWorkshop, JourneyStage } from '../../../types';
import BabyMassageClassSections from '../../../components/classes/BabyMassageClassSections';
import NewbornCareClassSections from '../../../components/classes/NewbornCareClassSections';
import PostpartumClassSections from '../../../components/classes/PostpartumClassSections';
import BirthPrepClassSections from '../../../components/classes/BirthPrepClassSections';
import BreastfeedingClassSections from '../../../components/classes/BreastfeedingClassSections';
import PrenatalMovementClassSections from '../../../components/classes/PrenatalMovementClassSections';
import NutritionClassSections from '../../../components/classes/NutritionClassSections';
import FamilyHelperClassSections from '../../../components/classes/FamilyHelperClassSections';
import NewbornPackageClassSections from '../../../components/classes/NewbornPackageClassSections';
import BirthPostpartumPackageSections from '../../../components/classes/BirthPostpartumPackageSections';
import PremiumPackageClassSections from '../../../components/classes/PremiumPackageClassSections';

export default function ClassDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { openEnquiry } = useQuickEnquiry();
  const { classesExploreData, classesPopularData } = useCmsContent();

  if (
    slug === 'traditional-baby-massage-and-bath-workshop' ||
    slug === 'class-baby-massage' ||
    slug === 'baby-massage'
  ) {
    return <BabyMassageClassSections />;
  }

  if (
    slug === 'newborn-care-essentials-for-modern-parents' ||
    slug === 'class-newborn-care' ||
    slug === 'class-newborn-essentials' ||
    slug === 'newborn-care'
  ) {
    return <NewbornCareClassSections />;
  }

  if (
    slug === 'postpartum-and-confinement-preparation' ||
    slug === 'planning-your-postpartum-confinement-recovery' ||
    slug === 'class-postpartum-prep'
  ) {
    return <PostpartumClassSections />;
  }

  if (
    slug === 'preparing-for-birth-with-seyol' ||
    slug === 'class-birth-prep'
  ) {
    return <BirthPrepClassSections />;
  }

  if (
    slug === 'breastfeeding-and-bottle-feeding-basics' ||
    slug === 'class-breastfeeding' ||
    slug === 'class-breastfeeding-basics' ||
    slug === 'feeding-class'
  ) {
    return <BreastfeedingClassSections />;
  }

  if (
    slug === 'prenatal-movement-and-pelvic-comfort' ||
    slug === 'prenatal-movement-and-comfort' ||
    slug === 'class-prenatal-movement'
  ) {
    return <PrenatalMovementClassSections />;
  }

  if (
    slug === 'pregnancy-to-postpartum-traditional-nourishment' ||
    slug === 'class-nutrition' ||
    slug === 'class-nourishment'
  ) {
    return <NutritionClassSections />;
  }

  if (
    slug === 'partner-and-family-preparation-for-baby' ||
    slug === 'class-partner-prep' ||
    slug === 'class-family-helper' ||
    slug === 'family-and-helper-newborn-care'
  ) {
    return <FamilyHelperClassSections />;
  }

  if (
    slug === 'newborn-care-massage-bath-and-feeding-class-package' ||
    slug === 'package-newborn-massage-bath-feeding'
  ) {
    return <NewbornPackageClassSections />;
  }

  if (
    slug === 'birth-newborn-care-and-postpartum-preparation-package' ||
    slug === 'package-birth-newborn-postpartum'
  ) {
    return <BirthPostpartumPackageSections />;
  }

  if (
    slug === 'premium-birth-newborn-care-and-postpartum-nutrition-package' ||
    slug === 'package-premium-holistic'
  ) {
    return <PremiumPackageClassSections />;
  }

  const staticMatch = classesData.find((c) => c.slug === slug || c.id === slug);
  const exploreMatch = classesExploreData?.classes?.find((c) => c.slug === slug || c.id === slug);
  const popularMatch = classesPopularData?.classes?.find((c) => c.slug === slug || c.id === slug);
  const cmsMatch = popularMatch || exploreMatch;

  const cmsHighlights = (cmsMatch?.highlights || []).filter((h) => h.trim().length > 0);

  const classItem: ClassWorkshop | undefined = staticMatch
    ? {
        ...staticMatch,
        title: cmsMatch?.title || staticMatch.title,
        tagline: popularMatch?.tagline || staticMatch.tagline,
        whoShouldAttend: cmsMatch?.whoItIsFor || staticMatch.whoShouldAttend,
        pricing: cmsMatch?.pricing ?? staticMatch.pricing,
        duration: cmsMatch?.duration || staticMatch.duration,
        format: cmsMatch?.mode || staticMatch.format,
        whatYouLearn: cmsHighlights.length > 0 ? cmsHighlights : staticMatch.whatYouLearn,
      }
    : cmsMatch
    ? {
        id: cmsMatch.id,
        slug: cmsMatch.slug || cmsMatch.id,
        title: cmsMatch.title,
        stages: (exploreMatch?.stages && exploreMatch.stages.length > 0
          ? exploreMatch.stages
          : ['pregnancy', 'newborn']) as JourneyStage[],
        category: 'practical-skills',
        tagline: popularMatch?.tagline || exploreMatch?.badge || 'Practical Guided SEYOL Parent Workshop',
        summary:
          cmsMatch.whoItIsFor ||
          'Practical, evidence-based SEYOL workshop combining traditional Indian care wisdom with modern parenting confidence.',
        whatYouLearn:
          cmsHighlights.length > 0
            ? cmsHighlights
            : [
                'Guided hands-on practical demonstration with certified SEYOL educators',
                'Interactive Q&A tailored to your stage and family routines',
                'Take-home reference guide and partner participation tips',
              ],
        format: cmsMatch.mode || cmsMatch.modeShort || 'Live Interactive Online & In-Person Studio',
        duration: cmsMatch.duration || '2.0 Hours',
        pricing: Number(cmsMatch.pricing) || 0,
        currency: exploreMatch?.currency || 'INR',
        instructor: {
          name: 'Ms. Jemma Francis',
          role: 'Co-Founder & Master Parent Educator',
          avatar: '/images/founder-jemma-francis.jpg',
          credentials: 'Certified Infant Massage Instructor (IAIM) & Traditional Postnatal Matron',
        },
        scheduleUpcoming: [],
        materialsIncluded: [
          'Printed & Digital Session Reference Guide',
          'Free Admission for 1 Partner or Family Support Person',
          'Direct Q&A with SEYOL Care Specialists',
        ],
        whoShouldAttend: cmsMatch.whoItIsFor || 'Expectant parents and new families.',
      }
    : undefined;

  if (!classItem) {
    return (
      <div className="py-20 text-center space-y-4 max-w-md mx-auto">
        <h2 className="font-heading text-2xl font-bold text-maroon">Workshop Not Found</h2>
        <p className="text-xs text-brown-muted">The requested workshop could not be located.</p>
        <Link href="/classes" className="inline-block px-5 py-2.5 bg-maroon text-cream-light text-xs font-bold rounded-xl">
          Return to Classes Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full font-sans bg-cream text-brown">
      {/* Breadcrumb */}
      <div className="bg-cream-dark/30 pt-20 sm:pt-24 pb-3 px-4 sm:px-6 lg:px-8 border-b border-cream-border text-xs text-brown-muted">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <Link href="/classes" className="hover:text-maroon flex items-center space-x-1">
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>All Workshops</span>
          </Link>
          <span>/</span>
          <span className="text-maroon font-bold truncate">{classItem.title}</span>
        </div>
      </div>

      {/* Hero Showcase */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Details */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap gap-2">
              {classItem.stages.map((st) => (
                <span
                  key={st}
                  className="bg-maroon-soft text-maroon text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-maroon/20"
                >
                  {st}
                </span>
              ))}
              <span className="bg-gold-soft text-maroon-dark text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-gold-border">
                {classItem.format}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-brown tracking-tight leading-[1.12]">
              {classItem.title}
            </h1>

            <p className="text-sm sm:text-base text-maroon font-serif italic">
              "{classItem.tagline}"
            </p>

            <p className="text-xs sm:text-sm text-brown-muted leading-relaxed">
              {classItem.summary}
            </p>

            {/* Instructor Bio Snippet */}
            <div className="bg-cream-light p-4 rounded-2xl border border-cream-border flex items-center space-x-4">
              <img
                src={classItem.instructor.avatar}
                alt={classItem.instructor.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-gold/40 flex-shrink-0"
              />
              <div className="text-xs space-y-0.5">
                <div className="text-[10px] uppercase font-bold text-gold-dark">Lead Workshop Facilitator</div>
                <div className="font-heading font-bold text-base text-brown">{classItem.instructor.name}</div>
                <div className="text-brown-muted font-medium">{classItem.instructor.credentials}</div>
              </div>
            </div>

            {/* Curriculum Breakdown */}
            <div className="bg-cream-light rounded-3xl p-6 sm:p-8 border border-cream-border space-y-4">
              <h3 className="font-heading text-xl font-bold text-brown">
                Workshop Curriculum & Practical Learning Modules
              </h3>
              <div className="space-y-2.5 text-xs text-brown">
                {classItem.whatYouLearn.map((mod, i) => (
                  <div key={i} className="flex items-start space-x-3 bg-cream p-3 rounded-xl border border-cream-border/70">
                    <span className="w-5 h-5 rounded-full bg-maroon text-cream-light font-bold text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Included Materials */}
            <div className="bg-cream-light rounded-3xl p-6 sm:p-8 border border-cream-border space-y-3">
              <h3 className="font-heading text-lg font-bold text-brown flex items-center space-x-2">
                <Gift className="w-4 h-4 text-maroon" />
                <span>Materials & Take-Home Resources Included</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-brown">
                {classItem.materialsIncluded.map((mat, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-gold-dark flex-shrink-0 mt-0.5" />
                    <span>{mat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Cohort Booking Box (Sticky) */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 bg-cream-light rounded-3xl border-2 border-gold p-6 space-y-5 shadow-warm-lg">
              <div className="space-y-1 pb-4 border-b border-cream-border">
                <div className="text-[10px] font-bold uppercase tracking-wider text-maroon">
                  Cohort Tuition Fee
                </div>
                <div className="font-heading font-bold text-3xl text-maroon">
                  ₹{classItem.pricing}
                </div>
                <div className="text-[11px] text-gold-dark font-semibold">
                  ✓ Free admission for 1 partner / support person
                </div>
              </div>

              {/* Upcoming Cohorts */}
              <div className="space-y-3">
                <div className="text-xs font-bold text-brown uppercase tracking-wider">
                  Upcoming Cohort Dates:
                </div>
                {classItem.scheduleUpcoming.length > 0 ? (
                  classItem.scheduleUpcoming.map((sch, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-cream border border-cream-border space-y-1.5"
                    >
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-brown">{sch.date}</span>
                        <span className="text-[10px] font-bold text-maroon bg-maroon-soft px-2 py-0.5 rounded-full">
                          {sch.seatsLeft} seats left
                        </span>
                      </div>
                      <div className="text-[11px] text-brown-muted">{sch.time}</div>
                      <div className="text-[11px] text-gold-dark font-medium">{sch.format}</div>
                      <button
                        onClick={() =>
                          openEnquiry({
                            classTitle: `${classItem.title} (${sch.date} - ${sch.time})`,
                          })
                        }
                        className="w-full mt-2 py-2 rounded-lg bg-maroon hover:bg-maroon-dark text-cream-light font-bold text-xs transition-colors flex items-center justify-center space-x-1"
                      >
                        <span>Reserve for this Date</span>
                        <ArrowRight className="w-3 h-3 text-gold-light" />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="p-3.5 rounded-xl bg-cream border border-cream-border space-y-2.5">
                    <div className="text-xs font-bold text-brown">
                      Weekly Studio &amp; Live Online Cohorts
                    </div>
                    <p className="text-[11px] text-brown-muted leading-relaxed">
                      Reserve your spot and our care team will confirm your preferred weekend or weekday batch.
                    </p>
                    <button
                      onClick={() => openEnquiry({ classTitle: classItem.title })}
                      className="w-full py-2.5 rounded-lg bg-maroon hover:bg-maroon-dark text-cream-light font-bold text-xs transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                    >
                      <span>Reserve Cohort Spot</span>
                      <ArrowRight className="w-3 h-3 text-gold-light" />
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-2 text-[10px] text-brown-muted text-center leading-relaxed">
                Need a private 1-on-1 session or custom date? <button onClick={() => openEnquiry({ classTitle: `Private ${classItem.title}` })} className="text-maroon underline font-semibold">Request Private Cohort</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
