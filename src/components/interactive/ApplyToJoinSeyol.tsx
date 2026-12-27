'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Upload,
} from 'lucide-react';
import { ALL_COUNTRY_CODES, getCountryByIso } from '../../data/countries';

interface ApplyToJoinSeyolProps {
  initialPathwayId?: string;
  initialHasCertification?: boolean | null;
  initialHasExperience?: boolean | null;
}

type ActivePathwayKey =
  | 'pathway-1-foundation'
  | 'pathway-2-practical'
  | 'pathway-3-experienced'
  | 'pathway-4-professional';

const PATHWAY_META: Record<
  ActivePathwayKey,
  { id: ActivePathwayKey; label: string; shortLabel: string }
> = {
  'pathway-1-foundation': {
    id: 'pathway-1-foundation',
    label: 'I’m New to Confinement Care',
    shortLabel: 'Foundation Care Training Pathway',
  },
  'pathway-2-practical': {
    id: 'pathway-2-practical',
    label: 'Practical Care Training Pathway',
    shortLabel: 'Practical Care Training Pathway',
  },
  'pathway-3-experienced': {
    id: 'pathway-3-experienced',
    label: 'Experienced Care Provider Pathway',
    shortLabel: 'Experienced Care Provider Pathway',
  },
  'pathway-4-professional': {
    id: 'pathway-4-professional',
    label: 'Professional Care Provider Pathway',
    shortLabel: 'Professional Care Provider Pathway',
  },
};

function calculateAgeFromDob(dobStr: string): string {
  if (!dobStr) return '';
  const birth = new Date(dobStr);
  if (Number.isNaN(birth.getTime())) return '';
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age >= 0 && age <= 120 ? String(age) : '';
}

const APPLICATION_STEPS = [
  { key: 1, label: 'Step 1 · About You' },
  { key: 2, label: 'Step 2 · Find Pathway' },
  { key: 3, label: 'Step 3 · Experience' },
  { key: 4, label: 'Step 4 · Work Interest' },
  { key: 6, label: 'Step 6 · Motivation & Interview' },
  { key: 7, label: 'Step 7 · Consent' },
] as const;

type FormStepNum = (typeof APPLICATION_STEPS)[number]['key'];

export default function ApplyToJoinSeyol({
  initialPathwayId,
  initialHasCertification,
  initialHasExperience,
}: ApplyToJoinSeyolProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeStep, setActiveStep] = useState<FormStepNum>(1);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Step 1: About You
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [countryIso, setCountryIso] = useState('SG');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [currentCityCountry, setCurrentCityCountry] = useState('');
  const [residencyStatus, setResidencyStatus] = useState('');

  // Step 2: Pathway Discovery
  const [hasCertification, setHasCertification] = useState<boolean>(
    initialHasCertification ?? false,
  );
  const [hasExperience, setHasExperience] = useState<boolean>(
    initialHasExperience ?? false,
  );

  // Sync from URL / Choose Your Path selection
  useEffect(() => {
    if (typeof initialHasCertification === 'boolean') {
      setHasCertification(initialHasCertification);
    }
    if (typeof initialHasExperience === 'boolean') {
      setHasExperience(initialHasExperience);
    }
    if (
      typeof initialHasCertification !== 'boolean' &&
      typeof initialHasExperience !== 'boolean' &&
      initialPathwayId
    ) {
      if (initialPathwayId === 'pathway-2-practical') {
        setHasCertification(true);
        setHasExperience(false);
      } else if (initialPathwayId === 'pathway-3-experienced') {
        setHasCertification(false);
        setHasExperience(true);
      } else if (
        initialPathwayId === 'pathway-4-professional' ||
        initialPathwayId === 'pathway-4-certified'
      ) {
        setHasCertification(true);
        setHasExperience(true);
      } else {
        setHasCertification(false);
        setHasExperience(false);
      }
    }
  }, [initialPathwayId, initialHasCertification, initialHasExperience]);

  const resolvedPathwayKey: ActivePathwayKey = useMemo(() => {
    if (!hasCertification && !hasExperience) return 'pathway-1-foundation';
    if (hasCertification && !hasExperience) return 'pathway-2-practical';
    if (!hasCertification && hasExperience) return 'pathway-3-experienced';
    return 'pathway-4-professional';
  }, [hasCertification, hasExperience]);

  const calculatedAge = useMemo(() => calculateAgeFromDob(dob), [dob]);

  // Step 3: Pathway-Specific Fields
  // Pathway 1
  const [interestedLearningArea, setInterestedLearningArea] = useState('');
  // Pathway 2 & 4
  const [completedCertificate, setCompletedCertificate] = useState('');
  const [certificateFileName, setCertificateFileName] = useState('');
  // Pathway 2
  const [practiceAreas, setPracticeAreas] = useState<string[]>([]);
  // Pathway 3 & 4
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  // Pathway 3
  const [workedAsCaregiverCountry, setWorkedAsCaregiverCountry] = useState('');
  const [familiesSupportedCount, setFamiliesSupportedCount] = useState('');
  const [careTypesProvided, setCareTypesProvided] = useState<string[]>([]);
  // Pathway 4
  const [workedCountries, setWorkedCountries] = useState<string[]>([]);

  // Step 4: Work Interest
  const [preferredWorkCountry, setPreferredWorkCountry] = useState('');
  const [preferredWorkType, setPreferredWorkType] = useState('');
  const [availableFrom, setAvailableFrom] = useState('');

  // Step 6: Motivation & Interview
  const [motivation, setMotivation] = useState('');
  const [willingToAttendInterview, setWillingToAttendInterview] = useState<'Yes' | 'No' | ''>('');
  const [preferredInterviewTiming, setPreferredInterviewTiming] = useState('');

  // Step 7: Consent
  const [applicationAcknowledgement, setApplicationAcknowledgement] = useState(false);
  const [trainingReviewAcknowledgement, setTrainingReviewAcknowledgement] = useState(false);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const toggleMultiValue = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    val: string,
  ) => {
    setter(list.includes(val) ? list.filter((i) => i !== val) : [...list, val]);
  };

  const handleCertificateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setErrorMessage('Certificate file must be under 10 MB.');
      return;
    }
    setErrorMessage('');
    setCertificateFileName(file.name);
  };

  const validateCurrentStep = (): boolean => {
    setErrorMessage('');

    if (activeStep === 1) {
      if (!fullName.trim() || fullName.trim().length < 2) {
        setErrorMessage('Please enter your full name.');
        return false;
      }
      if (!dob || !calculatedAge) {
        setErrorMessage('Please select your valid Date of Birth.');
        return false;
      }
      if (!phone.trim() || phone.replace(/\D/g, '').length < 6) {
        setErrorMessage('Please enter a valid WhatsApp number.');
        return false;
      }
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setErrorMessage('Please enter a valid email address.');
        return false;
      }
      if (!currentCityCountry.trim()) {
        setErrorMessage('Please enter your Current Country of Residence.');
        return false;
      }
      if (!residencyStatus.trim()) {
        setErrorMessage('Please specify your Citizenship or Current Residency / Work-Pass Status.');
        return false;
      }
      return true;
    }

    if (activeStep === 3) {
      if (resolvedPathwayKey === 'pathway-1-foundation') {
        if (!interestedLearningArea) {
          setErrorMessage('Please select the area you are most interested in learning.');
          return false;
        }
      } else if (resolvedPathwayKey === 'pathway-2-practical') {
        if (!completedCertificate.trim()) {
          setErrorMessage('Please enter the certification or course you have completed.');
          return false;
        }
        if (practiceAreas.length === 0) {
          setErrorMessage('Please select at least one area where you need more practice.');
          return false;
        }
      } else if (resolvedPathwayKey === 'pathway-3-experienced') {
        if (!yearsOfExperience) {
          setErrorMessage('Please select your years of experience in confinement care.');
          return false;
        }
        if (!workedAsCaregiverCountry) {
          setErrorMessage('Please indicate where you have worked as a confinement caregiver before.');
          return false;
        }
        if (familiesSupportedCount === '' || Number(familiesSupportedCount) < 0) {
          setErrorMessage('Please enter the number of families supported.');
          return false;
        }
        if (careTypesProvided.length === 0) {
          setErrorMessage('Please select at least one type of care you have provided.');
          return false;
        }
      } else if (resolvedPathwayKey === 'pathway-4-professional') {
        if (!yearsOfExperience) {
          setErrorMessage('Please select your years of experience in confinement care.');
          return false;
        }
        if (workedCountries.length === 0) {
          setErrorMessage('Please select where you have worked before.');
          return false;
        }
        if (!completedCertificate.trim()) {
          setErrorMessage('Please enter the certification or course you have completed.');
          return false;
        }
      }
      return true;
    }

    if (activeStep === 4) {
      if (!preferredWorkCountry) {
        setErrorMessage('Please select your preferred work country.');
        return false;
      }
      if (!preferredWorkType) {
        setErrorMessage('Please select the type of work you are interested in.');
        return false;
      }
      if (!availableFrom) {
        setErrorMessage('Please select when you are available to start.');
        return false;
      }
      return true;
    }

    if (activeStep === 6) {
      if (!motivation.trim() || motivation.trim().length < 5) {
        setErrorMessage('Please share why you are interested in joining SEYOL.');
        return false;
      }
      if (willingToAttendInterview === 'No') {
        setErrorMessage(
          'Willingness to attend an interview with SEYOL is required to proceed with your application.',
        );
        return false;
      }
      if (!willingToAttendInterview) {
        setErrorMessage('Please indicate whether you are willing to attend an interview with SEYOL.');
        return false;
      }
      if (!preferredInterviewTiming) {
        setErrorMessage('Please select your preferred interview timing.');
        return false;
      }
      return true;
    }

    if (activeStep === 7) {
      if (!applicationAcknowledgement || !trainingReviewAcknowledgement || !privacyConsent) {
        setErrorMessage(
          'Please accept all three consent acknowledgements to submit your application.',
        );
        return false;
      }
    }

    return true;
  };

  const goNextStep = () => {
    if (!validateCurrentStep()) return;
    const currentIndex = APPLICATION_STEPS.findIndex((s) => s.key === activeStep);
    if (currentIndex >= 0 && currentIndex < APPLICATION_STEPS.length - 1) {
      setActiveStep(APPLICATION_STEPS[currentIndex + 1].key);
    }
  };

  const goPrevStep = () => {
    setErrorMessage('');
    const currentIndex = APPLICATION_STEPS.findIndex((s) => s.key === activeStep);
    if (currentIndex > 0) {
      setActiveStep(APPLICATION_STEPS[currentIndex - 1].key);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const payload = {
        fullName: fullName.trim(),
        dob,
        age: calculatedAge,
        phone: `${getCountryByIso(countryIso).code} ${phone.trim()}`.trim(),
        email: email.trim(),
        currentCityCountry: currentCityCountry.trim(),
        residencyStatus: residencyStatus.trim(),
        hasCertification,
        hasExperience,
        pathwayId: resolvedPathwayKey,
        pathwayLabel: PATHWAY_META[resolvedPathwayKey].label,
        interestedLearningArea,
        completedCertificate: completedCertificate.trim(),
        certificateFileName,
        practiceAreas,
        yearsOfExperience,
        workedCountries:
          resolvedPathwayKey === 'pathway-3-experienced' && workedAsCaregiverCountry
            ? [workedAsCaregiverCountry]
            : workedCountries,
        familiesSupportedCount,
        careTypesProvided,
        preferredWorkCountry,
        preferredWorkType,
        availableFrom,
        motivation: motivation.trim(),
        willingToAttendInterview,
        preferredInterviewTiming,
        applicationAcknowledgement,
        trainingReviewAcknowledgement,
        privacyConsent,
      };

      const response = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit application');
      }

      setStatus('success');
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong submitting your application.');
    }
  };

  return (
    <section
      id="apply-to-join"
      className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#EEDDE2] border-y border-[#E2CCD3] w-full scroll-mt-20"
    >
      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
        {/* Clean Section Heading & Description */}
        <div className="text-center space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#3A1D1D] tracking-tight leading-[1.15]">
            Apply to Join{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              SEYOL
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#5C3F44] max-w-2xl mx-auto leading-relaxed">
            Ready to take the next step with SEYOL? Share about yourself with us. Our recruitment team will review your application and contact suitable candidates about the next stage of the selection process.
          </p>
        </div>

        {/* White Card Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#EAE1D5] shadow-warm-lg">
          {status === 'success' ? (
            <div className="py-10 px-4 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#7B1131] text-white flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3A1D1D]">
                Application Submitted Successfully
              </h3>
              <p className="text-xs sm:text-sm text-[#55403D] max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{fullName}</strong>. Your application under{' '}
                <strong className="text-[#7B1131]">
                  {PATHWAY_META[resolvedPathwayKey].label}
                </strong>{' '}
                has been saved for our recruitment team to review.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStatus('idle');
                  setActiveStep(1);
                }}
                className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* STEP 1: ABOUT YOU */}
              {activeStep === 1 && (
                <div className="space-y-5">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                    About You
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Full Name <span className="text-[#7B1131]">*</span>
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Date of Birth <span className="text-[#7B1131]">*</span>
                        </label>
                        {calculatedAge && (
                          <span className="text-[11px] font-bold text-[#7B1131] bg-[#FAF0EB] px-2.5 py-0.5 rounded-full">
                            Age: {calculatedAge} years
                          </span>
                        )}
                      </div>
                      <input
                        type="date"
                        max={new Date().toISOString().split('T')[0]}
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        WhatsApp Number <span className="text-[#7B1131]">*</span>
                      </label>
                      <div className="flex gap-2">
                        <select
                          aria-label="WhatsApp country code"
                          value={countryIso}
                          onChange={(e) => setCountryIso(e.target.value)}
                          className="w-32 sm:w-36 shrink-0 px-2.5 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-xs text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                        >
                          {ALL_COUNTRY_CODES.map((c) => (
                            <option key={c.iso} value={c.iso}>
                              {c.name} ({c.code})
                            </option>
                          ))}
                        </select>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full min-w-0 px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Email Address <span className="text-[#7B1131]">*</span>
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Current Country of Residence <span className="text-[#7B1131]">*</span>
                      </label>
                      <input
                        type="text"
                        value={currentCityCountry}
                        onChange={(e) => setCurrentCityCountry(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                      />
                    </div>

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Citizenship or Current Residency / Work-Pass Status{' '}
                        <span className="text-[#7B1131]">*</span>
                      </label>
                      <input
                        type="text"
                        value={residencyStatus}
                        onChange={(e) => setResidencyStatus(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: FIND YOUR SEYOL PATHWAY */}
              {activeStep === 2 && (
                <div className="space-y-5">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                    Find Your SEYOL Pathway
                  </h3>

                  <div className="space-y-4">
                    <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EAE1D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-[11px] font-bold uppercase text-[#C8A45D]">
                          Question 1
                        </div>
                        <div className="text-sm font-semibold text-[#3A1D1D]">
                          Do you have any certification related to confinement care?
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {([true, false] as const).map((val) => (
                          <button
                            key={String(val)}
                            type="button"
                            onClick={() => setHasCertification(val)}
                            className={`px-5 py-2 rounded-full text-xs font-bold cursor-pointer transition-all ${
                              hasCertification === val
                                ? 'bg-[#7B1131] text-white'
                                : 'bg-white text-[#3A1D1D] border border-[#EAE1D5]'
                            }`}
                          >
                            {val ? 'Yes' : 'No'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EAE1D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="text-[11px] font-bold uppercase text-[#C8A45D]">
                          Question 2
                        </div>
                        <div className="text-sm font-semibold text-[#3A1D1D]">
                          Do you have hands-on experience in confinement care?
                        </div>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        {([true, false] as const).map((val) => (
                          <button
                            key={String(val)}
                            type="button"
                            onClick={() => setHasExperience(val)}
                            className={`px-5 py-2 rounded-full text-xs font-bold cursor-pointer transition-all ${
                              hasExperience === val
                                ? 'bg-[#7B1131] text-white'
                                : 'bg-white text-[#3A1D1D] border border-[#EAE1D5]'
                            }`}
                          >
                            {val ? 'Yes' : 'No'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF0EB] border border-[#DFC7CE] flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#7B1131]">
                        Selected SEYOL Pathway
                      </div>
                      <div className="font-heading font-bold text-base text-[#3A1D1D]">
                        {PATHWAY_META[resolvedPathwayKey].label}
                      </div>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-[#7B1131] shrink-0" />
                  </div>
                </div>
              )}

              {/* STEP 3: DYNAMIC PATHWAY-SPECIFIC EXPERIENCE & BACKGROUND */}
              {activeStep === 3 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#7B1131] uppercase tracking-wider">
                      {PATHWAY_META[resolvedPathwayKey].label}
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                      Experience &amp; Background
                    </h3>
                  </div>

                  {/* PATHWAY 1: I’m New to Confinement Care */}
                  {resolvedPathwayKey === 'pathway-1-foundation' && (
                    <div className="space-y-2.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        What area are you most interested in learning?{' '}
                        <span className="text-[#7B1131]">*</span>
                      </label>
                      <div className="space-y-2">
                        {[
                          'Newborn care and handling',
                          'Newborn massage and bath',
                          'Confinement Nutrition',
                          'Breastfeeding and lactation',
                          'Postpartum massage, bath and wrap',
                        ].map((opt) => (
                          <label
                            key={opt}
                            className={`flex items-center gap-3 p-3.5 rounded-xl border text-xs sm:text-sm cursor-pointer transition-colors ${
                              interestedLearningArea === opt
                                ? 'bg-[#FAF0EB] border-[#7B1131] font-bold text-[#7B1131]'
                                : 'bg-[#FAF6EE]/50 border-[#EAE1D5] text-[#3A1D1D]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="interestedLearningArea"
                              checked={interestedLearningArea === opt}
                              onChange={() => setInterestedLearningArea(opt)}
                              className="accent-[#7B1131]"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* PATHWAY 2: Practical Care Training Pathway */}
                  {resolvedPathwayKey === 'pathway-2-practical' && (
                    <div className="space-y-5">
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          What certification or course have you completed?{' '}
                          <span className="text-[#7B1131]">*</span>
                        </label>
                        <input
                          type="text"
                          value={completedCertificate}
                          onChange={(e) => setCompletedCertificate(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Upload your certificate
                        </label>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,image/*"
                          onChange={handleCertificateUpload}
                          className="hidden"
                        />
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-4 py-2.5 rounded-xl border border-[#7B1131]/30 bg-[#FAF6EE] hover:bg-[#EFE6D7] text-xs font-bold text-[#7B1131] inline-flex items-center gap-2 cursor-pointer"
                          >
                            <Upload className="w-4 h-4" />
                            <span>
                              {certificateFileName ? 'Replace File' : 'Upload Certificate'}
                            </span>
                          </button>
                          {certificateFileName && (
                            <span className="text-xs text-[#3A1D1D] font-medium truncate">
                              {certificateFileName}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          What area do you need more practice in?{' '}
                          <span className="text-[#7B1131]">*</span>
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {[
                            'Newborn handling',
                            'Baby massage and bath',
                            'Confinement routine',
                            'Mother care',
                            'Night support',
                            'Cooking / meal preparation',
                            'Communication with families',
                          ].map((opt) => (
                            <label
                              key={opt}
                              className="flex items-center gap-2.5 p-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-xs text-[#3A1D1D] cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={practiceAreas.includes(opt)}
                                onChange={() =>
                                  toggleMultiValue(practiceAreas, setPracticeAreas, opt)
                                }
                                className="accent-[#7B1131]"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PATHWAY 3: Experienced Care Provider Pathway */}
                  {resolvedPathwayKey === 'pathway-3-experienced' && (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Years of experience in confinement care{' '}
                          <span className="text-[#7B1131]">*</span>
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {['Less than 1 year', '1–3 years', '3–5 years', 'More than 5 years'].map(
                            (opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setYearsOfExperience(opt)}
                                className={`py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                                  yearsOfExperience === opt
                                    ? 'bg-[#7B1131] text-white border-[#7B1131]'
                                    : 'bg-[#FAF6EE]/50 text-[#3A1D1D] border-[#EAE1D5]'
                                }`}
                              >
                                {opt}
                              </button>
                            ),
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Have you worked as a confinement caregiver before?{' '}
                          <span className="text-[#7B1131]">*</span>
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {[
                            'Yes, in Singapore',
                            'Yes, in Malaysia',
                            'Yes, in India',
                            'Yes, in another country',
                          ].map((opt) => (
                            <label
                              key={opt}
                              className="flex items-center gap-2.5 p-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-xs text-[#3A1D1D] cursor-pointer"
                            >
                              <input
                                type="radio"
                                name="workedAsCaregiverCountry"
                                checked={workedAsCaregiverCountry === opt}
                                onChange={() => setWorkedAsCaregiverCountry(opt)}
                                className="accent-[#7B1131]"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Number of families supported <span className="text-[#7B1131]">*</span>
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={familiesSupportedCount}
                          onChange={(e) => setFamiliesSupportedCount(e.target.value)}
                          className="w-full sm:max-w-xs px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          What type of care have you provided?{' '}
                          <span className="text-[#7B1131]">*</span>
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                          {[
                            'Stay-in confinement nanny',
                            'Daytime confinement care',
                            'Newborn care',
                            'Baby bath',
                            'Baby massage',
                            'Mother care',
                            'Cooking / confinement meals',
                            'Night support',
                            'Other',
                          ].map((opt) => (
                            <label
                              key={opt}
                              className="flex items-center gap-2 p-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-xs text-[#3A1D1D] cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={careTypesProvided.includes(opt)}
                                onChange={() =>
                                  toggleMultiValue(careTypesProvided, setCareTypesProvided, opt)
                                }
                                className="accent-[#7B1131]"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* PATHWAY 4: Professional Care Provider Pathway */}
                  {resolvedPathwayKey === 'pathway-4-professional' && (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Years of experience in confinement care{' '}
                          <span className="text-[#7B1131]">*</span>
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {['Less than 1 year', '1–3 years', '3–5 years', 'More than 5 years'].map(
                            (opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setYearsOfExperience(opt)}
                                className={`py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                                  yearsOfExperience === opt
                                    ? 'bg-[#7B1131] text-white border-[#7B1131]'
                                    : 'bg-[#FAF6EE]/50 text-[#3A1D1D] border-[#EAE1D5]'
                                }`}
                              >
                                {opt}
                              </button>
                            ),
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Where have you worked before?{' '}
                          <span className="text-[#7B1131]">*</span>
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {['Singapore', 'Malaysia', 'India', 'Other'].map((opt) => (
                            <label
                              key={opt}
                              className="flex items-center gap-2.5 p-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-xs text-[#3A1D1D] cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={workedCountries.includes(opt)}
                                onChange={() =>
                                  toggleMultiValue(workedCountries, setWorkedCountries, opt)
                                }
                                className="accent-[#7B1131]"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          What certification or course have you completed?{' '}
                          <span className="text-[#7B1131]">*</span>
                        </label>
                        <input
                          type="text"
                          value={completedCertificate}
                          onChange={(e) => setCompletedCertificate(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Upload your certificate
                        </label>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".pdf,image/*"
                          onChange={handleCertificateUpload}
                          className="hidden"
                        />
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="px-4 py-2.5 rounded-xl border border-[#7B1131]/30 bg-[#FAF6EE] hover:bg-[#EFE6D7] text-xs font-bold text-[#7B1131] inline-flex items-center gap-2 cursor-pointer"
                          >
                            <Upload className="w-4 h-4" />
                            <span>
                              {certificateFileName ? 'Replace File' : 'Upload Certificate'}
                            </span>
                          </button>
                          {certificateFileName && (
                            <span className="text-xs text-[#3A1D1D] font-medium truncate">
                              {certificateFileName}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: WORK INTEREST */}
              {activeStep === 4 && (
                <div className="space-y-5">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                    Work Interest
                  </h3>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#3A1D1D]">
                      Which country would you prefer to work in?{' '}
                      <span className="text-[#7B1131]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {[
                        'Singapore',
                        'Malaysia',
                        'Both Singapore and Malaysia',
                        'Open to discuss',
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setPreferredWorkCountry(opt)}
                          className={`py-3 px-4 rounded-xl border text-xs font-bold text-left cursor-pointer ${
                            preferredWorkCountry === opt
                              ? 'bg-[#7B1131] text-white border-[#7B1131]'
                              : 'bg-[#FAF6EE]/50 text-[#3A1D1D] border-[#EAE1D5]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#3A1D1D]">
                      What type of work are you interested in?{' '}
                      <span className="text-[#7B1131]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {['Stay-in confinement nanny', 'Daytime confinement caregiver'].map(
                        (opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setPreferredWorkType(opt)}
                            className={`py-3 px-4 rounded-xl border text-xs font-bold text-left cursor-pointer ${
                              preferredWorkType === opt
                                ? 'bg-[#7B1131] text-white border-[#7B1131]'
                                : 'bg-[#FAF6EE]/50 text-[#3A1D1D] border-[#EAE1D5]'
                            }`}
                          >
                            {opt}
                          </button>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#3A1D1D]">
                      When are you available to start?{' '}
                      <span className="text-[#7B1131]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {['Immediately', 'Within 1 month', 'Within 3 months'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAvailableFrom(opt)}
                          className={`py-3 px-4 rounded-xl border text-xs font-bold cursor-pointer ${
                            availableFrom === opt
                              ? 'bg-[#7B1131] text-white border-[#7B1131]'
                              : 'bg-[#FAF6EE]/50 text-[#3A1D1D] border-[#EAE1D5]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 6: MOTIVATION & INTERVIEW */}
              {activeStep === 6 && (
                <div className="space-y-5">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                    Motivation &amp; Interview
                  </h3>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#3A1D1D]">
                      Why are you interested in joining SEYOL?{' '}
                      <span className="text-[#7B1131]">*</span>
                    </label>
                    <textarea
                      rows={4}
                      value={motivation}
                      onChange={(e) => setMotivation(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#3A1D1D]">
                      Are you willing to attend an interview with SEYOL?{' '}
                      <span className="text-[#7B1131]">*</span>
                    </label>
                    <div className="flex gap-3">
                      {(['Yes', 'No'] as const).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setWillingToAttendInterview(opt);
                            if (opt === 'No') {
                              setErrorMessage(
                                'Willingness to attend an interview with SEYOL is required to proceed with your application.',
                              );
                            } else {
                              setErrorMessage('');
                            }
                          }}
                          className={`px-6 py-2.5 rounded-full text-xs font-bold border cursor-pointer transition-all ${
                            willingToAttendInterview === opt
                              ? 'bg-[#7B1131] text-white border-[#7B1131]'
                              : 'bg-[#FAF6EE] text-[#3A1D1D] border-[#EAE1D5]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-[#3A1D1D]">
                      Preferred interview timing <span className="text-[#7B1131]">*</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {[
                        'Weekday morning',
                        'Weekday afternoon',
                        'Weekday evening',
                        'Weekend',
                        'Flexible',
                      ].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setPreferredInterviewTiming(opt)}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                            preferredInterviewTiming === opt
                              ? 'bg-[#7B1131] text-white border-[#7B1131]'
                              : 'bg-[#FAF6EE]/50 text-[#3A1D1D] border-[#EAE1D5]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 7: CONSENT */}
              {activeStep === 7 && (
                <div className="space-y-5">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                    Consent
                  </h3>

                  <div className="space-y-3">
                    <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#EAE1D5] bg-[#FAF6EE]/50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={applicationAcknowledgement}
                        onChange={(e) => setApplicationAcknowledgement(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#7B1131]"
                      />
                      <span className="text-xs text-[#3A1D1D] leading-relaxed">
                        <strong>Application Acknowledgement *</strong> — I confirm that all information and credentials provided in this application are true and accurate.
                      </span>
                    </label>

                    <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#EAE1D5] bg-[#FAF6EE]/50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={trainingReviewAcknowledgement}
                        onChange={(e) => setTrainingReviewAcknowledgement(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#7B1131]"
                      />
                      <span className="text-xs text-[#3A1D1D] leading-relaxed">
                        <strong>Training &amp; Review Acknowledgement *</strong> — I understand that SEYOL will review my background and may recommend an interview, assessment, or training pathway.
                      </span>
                    </label>

                    <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#EAE1D5] bg-[#FAF6EE]/50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={privacyConsent}
                        onChange={(e) => setPrivacyConsent(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#7B1131]"
                      />
                      <span className="text-xs text-[#3A1D1D] leading-relaxed">
                        <strong>Privacy Consent *</strong> — I consent to SEYOL processing my application details in accordance with SEYOL&apos;s{' '}
                        <Link
                          href="/legal/privacy-policy"
                          className="text-[#7B1131] underline font-semibold"
                        >
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Navigation Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#EAE1D5]">
                {activeStep > 1 ? (
                  <button
                    type="button"
                    onClick={goPrevStep}
                    className="px-6 py-3 rounded-full border border-[#EAE1D5] text-xs font-bold text-[#3A1D1D] hover:bg-[#FAF6EE] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>
                ) : (
                  <div />
                )}

                {activeStep < 7 ? (
                  <button
                    type="button"
                    onClick={goNextStep}
                    className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="px-8 py-3.5 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-warm-md disabled:opacity-60 cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
