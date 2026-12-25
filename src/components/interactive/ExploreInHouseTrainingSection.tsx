'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Clock,
  GraduationCap,
  Users,
} from 'lucide-react';

const COURSE_TOPICS = [
  {
    number: '01',
    title: 'Newborn Care',
    description:
      'Safe handling, bathing, traditional leg bath, newborn massage, diapering, cord care, swaddling, burping, calming and sleep-support techniques.',
  },
  {
    number: '02',
    title: 'Breastfeeding Support',
    description:
      'Breastfeeding positions, attachment support, respectful assistance and feeding-time tracking.',
  },
  {
    number: '03',
    title: 'Bottle Feeding & Pumping Support',
    description:
      'Sterilisation, feeding-equipment care, bottle-feeding techniques and basic breast-pump support.',
  },
  {
    number: '04',
    title: 'Postpartum Mother Care',
    description:
      'Bath assistance, sitting-bath support, leg-swelling comfort measures, positioning and safe physical assistance.',
  },
  {
    number: '05',
    title: 'Confinement Food',
    description:
      'An introduction to confinement nutrition principles and selected traditional recipes.',
  },
  {
    number: '06',
    title: 'Caregiver Self-Care & Professional Boundaries',
    description:
      'Workplace protection, healthy boundaries, physical wellbeing, professional responsibilities and understanding the limits of the caregiver role.',
  },
];

const DETAILED_COURSE_MODULES = [
  {
    number: '01',
    title: 'Topic 1: Newborn Care (Core Practical Skills)',
    intro: 'This module focuses on safe, confident, and gentle newborn handling.',
    points: [
      'Correct holding and carrying techniques for newborn safety',
      'Sponging methods for newborn hygiene',
      'Bathing techniques',
      'Bathtub bath',
      'Traditional leg bath',
      'Newborn massage basics and benefits',
      'Safe nail cutting techniques',
      'Proper diaper changing and hygiene practices',
      'Umbilical cord care and warning signs',
      'Correct application of moisturisers',
      'Newborn relaxation and calming techniques',
      'Proper burping methods',
      'Safe swaddling techniques',
      'How to calm a crying baby',
      'Techniques to help baby sleep better',
      'Understanding and using sounds to soothe newborns',
    ],
  },
  {
    number: '02',
    title: 'Topic 2: Breastfeeding Support',
    intro:
      'Designed to help caregivers support mothers respectfully and effectively, without overstepping boundaries.',
    points: [
      'Common breastfeeding positions',
      'How to guide and support mothers confidently',
      'Correct breastfeeding attachment (latch) techniques',
      'Pain-free breastfeeding support methods',
      'How to record and track feeding times',
    ],
  },
  {
    number: '03',
    title: 'Topic 3: Bottle Feeding & Pumping Support',
    intro:
      'This module ensures hygienic and safe feeding practices for expressed milk and formula.',
    points: [
      'Proper sterilising methods',
      'Cleaning and maintenance of feeding equipment',
      'Correct holding techniques during bottle feeding',
      'Safe feeding practices',
      'Bottle-feeding positions',
      'Basics of breast pump handling and support',
    ],
  },
  {
    number: '04',
    title: 'Topic 4: Mother Care (Postpartum Support)',
    intro:
      'Focused on comfort, safety, and respectful physical assistance during the confinement period.',
    points: [
      'Normal bath and sitting bath assistance',
      'How to help reduce leg swelling',
      'Basic postpartum care support',
      'Best sitting positions for postpartum recovery',
      'How to safely help mothers stand up and sit down',
    ],
  },
  {
    number: '05',
    title: 'Topic 5: Confinement Food',
    intro: 'An overview of confinement nutrition principles.',
    points: [
      'Basic understanding of confinement food concepts',
      'Selected traditional recipes commonly prepared during confinement',
    ],
  },
  {
    number: '06',
    title: 'Topic 6: Self-Care for Caregiver / Confinement Nanny',
    intro: 'A crucial module to prevent burnout, injury, and exploitation.',
    points: [
      'Personal protection in the workplace',
      'Setting healthy work boundaries',
      'How to avoid overworking and physical strain',
      'Understanding professional limits and responsibilities',
    ],
  },
];

const WHO_COURSE_IS_FOR = [
  'Aspiring confinement nannies',
  'Experienced caregivers seeking structured training',
  'Indian caregivers planning to work in Singapore or overseas households',
  'Caregivers who want to work professionally and confidently',
];

interface ExploreInHouseTrainingSectionProps {
  /** Show complete course structure, price ($680), full 6-module curriculum, eligibility & certification */
  showFullDetails?: boolean;
  onRegisterNow?: () => void;
}

export default function ExploreInHouseTrainingSection({
  showFullDetails = false,
  onRegisterNow,
}: ExploreInHouseTrainingSectionProps) {
  return (
    <section
      id="training-courses"
      style={{ backgroundColor: '#EEDDE2' }}
      className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#EEDDE2] border-y border-[#E2CCD3] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold text-[#3A1D1D] leading-[1.18]">
            Explore SEYOL In-House{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Training
            </span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
            A comprehensive, practical training programme designed to equip caregivers and confinement nannies with essential newborn care, mother care and professional caregiving skills for the confinement period.
          </p>
        </div>

        {/* Single Large Premium-Looking Course Card */}
        <div
          id="course-details"
          className="bg-[#FAF6EE] rounded-3xl border-2 border-[#EAE1D5] p-6 sm:p-10 lg:p-12 shadow-warm-lg space-y-8 sm:space-y-10 relative overflow-hidden"
        >
          {/* Top Accent Gradient Bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[#7B1131] via-[#C8A45D] to-[#7B1131]" />

          {/* Course Title & Overview */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-4">
              <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
                Indian Caregiver (Confinement Nanny) Course
              </h3>

              <p className="text-sm sm:text-base md:text-lg text-[#5C4547] leading-relaxed max-w-4xl font-normal">
                A comprehensive, practical training programme designed to equip caregivers and confinement nannies with essential newborn care, mother care and professional caregiving skills for the confinement period.
              </p>
            </div>

            {showFullDetails && (
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#7B1131] text-white shrink-0 self-start">
                <span className="text-xs uppercase tracking-wider font-bold text-[#F2D59B]">
                  Course Price
                </span>
                <span className="font-heading font-extrabold text-xl sm:text-2xl">
                  $680
                </span>
              </div>
            )}
          </div>

          {/* Course Highlights (Visual Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2">
            <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-[#EAE1D5] shadow-xs">
              <div className="p-3 rounded-xl bg-[#FAF0EB] text-[#7B1131] border border-[#EAC8D2] shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D]">
                  Hybrid Training Model
                </div>
                <div className="text-xs sm:text-sm text-[#6E5652] leading-snug">
                  Combines structured theory with supervised hands-on practical demonstrations and assessments.
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-5 rounded-2xl bg-white border border-[#EAE1D5] shadow-xs">
              <div className="p-3 rounded-xl bg-[#FAF0EB] text-[#7B1131] border border-[#EAC8D2] shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D]">
                  12 Hours of Learning
                </div>
                <div className="text-xs sm:text-sm text-[#6E5652] leading-snug">
                  Intensive, structured curriculum covering neonatal handling, mother recovery, and household boundaries.
                </div>
              </div>
            </div>
          </div>

          {showFullDetails ? (
            <>
              {/* Course Structure Breakdown */}
              <div className="bg-white rounded-2xl border border-[#EAE1D5] p-5 sm:p-6 space-y-4">
                <h4 className="font-heading font-bold text-base sm:text-lg text-[#7B1131] flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>Course Structure</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs sm:text-sm text-[#3A1D1D]">
                  <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#EAE1D5]">
                    <span className="font-bold">1 Physical Class:</span> 6 hours (excluding 1-hour lunch break)
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#EAE1D5]">
                    <span className="font-bold">4 Virtual Classes:</span> 1.5 hours per session
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#EAE1D5]">
                    <span className="font-bold">Total Learning Time:</span> 12 hours
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#EAE1D5]">
                    <span className="font-bold">Mode:</span> Hybrid (In-person + Online)
                  </div>
                </div>
              </div>

              {/* Full Detailed 6 Curriculum Topics */}
              <div className="space-y-5 pt-2 border-t border-[#EAE1D5]">
                <div className="space-y-1">
                  <h4 className="font-heading font-bold text-lg sm:text-xl text-[#3A1D1D]">
                    Course Curriculum
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6E5652]">
                    Six essential modules providing complete foundation and practical mastery for the confinement period.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {DETAILED_COURSE_MODULES.map((mod) => (
                    <div
                      key={mod.number}
                      className="p-6 rounded-2xl bg-white border border-[#EAE1D5] space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-2.5">
                        <span className="font-heading font-extrabold text-xs text-[#C8A45D]">
                          {mod.number}
                        </span>
                        <h5 className="font-heading font-bold text-base sm:text-lg text-[#7B1131] leading-snug">
                          {mod.title}
                        </h5>
                        <p className="text-xs sm:text-[13px] text-[#55403D] leading-relaxed">
                          {mod.intro}
                        </p>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#3A1D1D] pt-1">
                          Participants will learn:
                        </div>
                        <ul className="space-y-1.5 text-xs text-[#4A2E33]">
                          {mod.points.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#7B1131] mt-1.5 shrink-0" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Who This Course Is For + Certification + Register Now */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#EAE1D5]">
                <div className="bg-white rounded-2xl border border-[#EAE1D5] p-6 space-y-3">
                  <h4 className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D] flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#7B1131]" />
                    <span>Who This Course Is For?</span>
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#4A2E33]">
                    {WHO_COURSE_IS_FOR.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#7B1131] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-2xl border border-[#EAE1D5] p-6 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h4 className="font-heading font-bold text-base sm:text-lg text-[#3A1D1D] flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#7B1131]" />
                      <span>Certification</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-[#4A2E33] leading-relaxed">
                      Participants will receive a Certificate of Completion upon successful attendance.
                    </p>
                  </div>

                  <div className="pt-4">
                    {onRegisterNow ? (
                      <button
                        type="button"
                        onClick={onRegisterNow}
                        className="w-full sm:w-auto px-9 py-3.5 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm shadow-warm-md hover:scale-[1.02] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <GraduationCap className="w-4 h-4" />
                        <span>Register Now</span>
                      </button>
                    ) : (
                      <Link
                        href="/careers/training#training-registration"
                        className="w-full sm:w-auto px-9 py-3.5 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm shadow-warm-md hover:scale-[1.02] transition-all inline-flex items-center justify-center gap-2"
                      >
                        <GraduationCap className="w-4 h-4" />
                        <span>Register Now</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Topics Covered (6 Topics Summary Grid) */}
              <div className="space-y-5 pt-6 border-t border-[#EAE1D5]">
                <div className="space-y-1">
                  <h4 className="font-heading font-bold text-lg sm:text-xl text-[#3A1D1D]">
                    Topics Covered
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6E5652]">
                    Six essential modules providing complete foundation and practical mastery for the confinement period.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {COURSE_TOPICS.map((topic) => (
                    <div
                      key={topic.number}
                      className="p-5 rounded-2xl bg-white border border-[#EAE1D5] hover:border-[#7B1131]/40 transition-colors shadow-xs flex flex-col justify-between space-y-2.5"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-heading font-extrabold text-sm text-[#C8A45D]">
                            {topic.number}
                          </span>
                        </div>
                        <h5 className="font-heading font-bold text-base text-[#3A1D1D] leading-snug">
                          {topic.title}
                        </h5>
                      </div>
                      <p className="text-xs sm:text-[12.5px] text-[#6E5652] leading-relaxed">
                        {topic.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Card Footer & Action Button */}
              <div className="pt-6 border-t border-[#EAE1D5] flex items-center justify-center sm:justify-end">
                <Link
                  href="/careers/training#course-details"
                  className="w-full sm:w-auto px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-bold text-xs sm:text-sm shadow-warm-md hover:scale-[1.02] transition-all flex items-center justify-center space-x-2 cursor-pointer shrink-0"
                >
                  <span>Explore Full Course</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
