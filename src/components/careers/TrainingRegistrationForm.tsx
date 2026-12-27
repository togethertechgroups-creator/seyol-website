'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { StripePaymentModal } from '../payment/StripePaymentModal';
import { ALL_COUNTRY_CODES, getCountryByIso, getCountryByName } from '../../data/countries';

const COURSE_TITLE = 'Indian Caregiver (Confinement Nanny) Course';
const COURSE_PRICE = 680;

const TIMING_OPTIONS = ['Morning', 'Afternoon', 'Evening', 'Flexible'] as const;
const PACE_OPTIONS = ['One class per week', 'Two classes per week', 'Flexible'] as const;

export function TrainingRegistrationForm() {
  const { user, isAuthenticated, login } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [errorMessage, setErrorMessage] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [paymentRefId, setPaymentRefId] = useState('');

  // Step 1: About You
  const [fullName, setFullName] = useState(user?.name || '');
  const [countryIso, setCountryIso] = useState('SG');
  const [whatsappNumber, setWhatsappNumber] = useState(user?.phone || '');
  const [emailAddress, setEmailAddress] = useState(user?.email || '');
  const [country, setCountry] = useState('Singapore');

  // Step 2: Class Preference
  const [preferredTiming, setPreferredTiming] = useState<string>('Morning');
  const [preferredPace, setPreferredPace] = useState<string>('One class per week');

  // Step 3: My SEYOL Care Journey
  const [createPortalAccount, setCreatePortalAccount] = useState<boolean>(true);
  const [portalPassword, setPortalPassword] = useState<string>('Seyol@2026');

  // Step 4: Consents
  const [consentDisclaimer, setConsentDisclaimer] = useState(false);
  const [consentPrivacyBooking, setConsentPrivacyBooking] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);

  const validateAndProceed = (targetNext: 2 | 3 | 4 | 5) => {
    setErrorMessage('');

    if (step === 1) {
      if (!fullName.trim() || fullName.trim().length < 2) {
        setErrorMessage('Please enter your full name.');
        return;
      }
      if (!whatsappNumber.trim() || whatsappNumber.replace(/\D/g, '').length < 6) {
        setErrorMessage('Please enter a valid WhatsApp number.');
        return;
      }
      if (!emailAddress.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress.trim())) {
        setErrorMessage('Please enter a valid email address.');
        return;
      }
      if (!country.trim()) {
        setErrorMessage('Please enter your country.');
        return;
      }
    }

    if (step === 3 && createPortalAccount) {
      if (!portalPassword.trim() || portalPassword.trim().length < 6) {
        setErrorMessage('Please enter a Care Portal password (at least 6 characters).');
        return;
      }
    }

    if (step === 4) {
      if (!consentDisclaimer) {
        setErrorMessage('Please accept the Class Disclaimer to proceed.');
        return;
      }
      if (!consentPrivacyBooking) {
        setErrorMessage('Please accept the Privacy & Booking Consent to proceed.');
        return;
      }
    }

    setStep(targetNext);
  };

  const provisionPortalAccountIfRequested = () => {
    if (!createPortalAccount || typeof window === 'undefined') return;
    try {
      const clientId = `usr_training_${Date.now()}`;
      const cleanEmail = emailAddress.trim().toLowerCase();
      const rawCreds = localStorage.getItem('seyol_portal_credentials_v1');
      const existingCreds = rawCreds ? JSON.parse(rawCreds) : {};
      existingCreds[clientId] = {
        username: cleanEmail,
        password: portalPassword.trim() || 'Seyol@2026',
        customerName: fullName.trim(),
      };
      localStorage.setItem('seyol_portal_credentials_v1', JSON.stringify(existingCreds));

      const rawData = localStorage.getItem('seyol_portal_client_data_v1');
      const existingData = rawData ? JSON.parse(rawData) : {};
      existingData[clientId] = {
        clientName: fullName.trim(),
        clientEmail: cleanEmail,
        clientPhone: whatsappNumber.trim(),
        location: country.trim(),
        enrolledCourse: COURSE_TITLE,
      };
      localStorage.setItem('seyol_portal_client_data_v1', JSON.stringify(existingData));

      login(cleanEmail, portalPassword.trim() || 'Seyol@2026');
    } catch {
      // Ignore portal storage limitations gracefully
    }
  };

  const handlePaymentSuccess = async (result: { id: string }) => {
    setPaymentModalOpen(false);
    setPaymentRefId(result.id);
    provisionPortalAccountIfRequested();

    try {
      await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: emailAddress.trim(),
          whatsappCountryCode: getCountryByIso(countryIso).code,
          whatsappNumber: whatsappNumber.trim(),
          country: country.trim(),
          selectedHelpOptions: [
            {
              category: 'In-House Training Registration',
              option: COURSE_TITLE,
            },
          ],
          journeyStage: `Course Registration ($${COURSE_PRICE}) • ${preferredTiming} • ${preferredPace}`,
          message: `Enrolled in ${COURSE_TITLE} ($${COURSE_PRICE}). Portal Created: ${
            createPortalAccount ? 'Yes' : 'No'
          }. Marketing Opt-in: ${consentMarketing ? 'Yes' : 'No'}. Payment Ref: ${result.id}`,
        }),
      });
    } catch {
      // Registration confirmation already active
    }

    setIsCompleted(true);
  };

  if (isCompleted) {
    return (
      <section
        id="training-registration"
        className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-t border-[#EAE1D5]"
      >
        <div className="max-w-3xl mx-auto bg-white rounded-3xl border-2 border-[#7B1131] p-8 sm:p-12 text-center space-y-5 shadow-warm-lg">
          <div className="w-16 h-16 rounded-full bg-[#7B1131] text-white flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3A1D1D]">
            Course Registration Confirmed
          </h3>
          <p className="text-xs sm:text-sm text-[#55403D] max-w-lg mx-auto leading-relaxed">
            Thank you, <strong>{fullName}</strong>. Your registration for the{' '}
            <strong>{COURSE_TITLE}</strong> (${COURSE_PRICE}) is complete.
            {paymentRefId && (
              <>
                {' '}
                Payment reference: <span className="font-mono font-bold">{paymentRefId}</span>.
              </>
            )}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/portal"
              className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span>Open My SEYOL Care Portal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setIsCompleted(false);
                setStep(1);
              }}
              className="px-6 py-3 rounded-full border border-[#EAE1D5] text-[#3A1D1D] font-semibold text-xs sm:text-sm hover:bg-[#FAF6EE] cursor-pointer"
            >
              Register Another Participant
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="training-registration"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] border-t border-[#EAE1D5]"
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2.5">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#3A1D1D] tracking-tight">
            Course{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Registration Form
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-[#55403D]">
            {COURSE_TITLE} — Course Fee: <strong className="text-[#7B1131]">${COURSE_PRICE}</strong>
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-[#EAE1D5] shadow-warm-md p-6 sm:p-10 space-y-6">
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* STEP 1: ABOUT YOU */}
          {step === 1 && (
            <div className="space-y-5">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                Step 1: About You
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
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
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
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
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#3A1D1D]">
                    Country <span className="text-[#7B1131]">*</span>
                  </label>
                  <select
                    value={country}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCountry(val);
                      const match = getCountryByName(val);
                      if (match) setCountryIso(match.iso);
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE1D5] bg-[#FAF6EE]/40 text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                  >
                    {ALL_COUNTRY_CODES.map((c) => (
                      <option key={c.iso} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => validateAndProceed(2)}
                  className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue to Class Preference</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: CLASS PREFERENCE */}
          {step === 2 && (
            <div className="space-y-6">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                Step 2: Class Preference
              </h3>

              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7B1131]">
                  Preferred Timing
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {TIMING_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPreferredTiming(opt)}
                      className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        preferredTiming === opt
                          ? 'bg-[#7B1131] text-white border-[#7B1131]'
                          : 'bg-[#FAF6EE] text-[#3A1D1D] border-[#EAE1D5] hover:border-[#7B1131]/40'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#7B1131]">
                  Preferred Pace
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {PACE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setPreferredPace(opt)}
                      className={`py-3 px-4 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                        preferredPace === opt
                          ? 'bg-[#7B1131] text-white border-[#7B1131]'
                          : 'bg-[#FAF6EE] text-[#3A1D1D] border-[#EAE1D5] hover:border-[#7B1131]/40'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-full border border-[#EAE1D5] text-xs font-bold text-[#3A1D1D] hover:bg-[#FAF6EE] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => validateAndProceed(3)}
                  className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue to My SEYOL Care Journey</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: MY SEYOL CARE JOURNEY */}
          {step === 3 && (
            <div className="space-y-5">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                Step 3: My SEYOL Care Journey
              </h3>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EAE1D5] space-y-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={createPortalAccount}
                    onChange={(e) => setCreatePortalAccount(e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#7B1131] cursor-pointer"
                  />
                  <div>
                    <div className="font-heading font-bold text-sm text-[#3A1D1D] flex items-center gap-1.5">
                      <UserCheck className="w-4 h-4 text-[#7B1131]" />
                      <span>Create My SEYOL Care Portal</span>
                    </div>
                    <p className="text-xs text-[#55403D] mt-1 leading-relaxed">
                      Access your course schedules, learning guides, physical class venue instructions, and completion certificate inside your SEYOL Care Portal.
                      {isAuthenticated && user?.email
                        ? ` (Currently signed in as ${user.email})`
                        : ''}
                    </p>
                  </div>
                </label>

                {createPortalAccount && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#EAE1D5]">
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-[#3A1D1D]">
                        Portal Login Email
                      </label>
                      <input
                        type="text"
                        readOnly
                        value={emailAddress}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE1D5] bg-white text-xs text-[#55403D]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[11px] font-bold text-[#3A1D1D]">
                        Create Portal Password
                      </label>
                      <input
                        type="password"
                        value={portalPassword}
                        onChange={(e) => setPortalPassword(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE1D5] bg-white text-xs text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-full border border-[#EAE1D5] text-xs font-bold text-[#3A1D1D] hover:bg-[#FAF6EE] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => validateAndProceed(4)}
                  className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Continue to Consent</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CONSENT */}
          {step === 4 && (
            <div className="space-y-5">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                Step 4: Consent
              </h3>

              <div className="space-y-3.5">
                <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#EAE1D5] bg-[#FAF6EE]/50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentDisclaimer}
                    onChange={(e) => setConsentDisclaimer(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#7B1131] cursor-pointer"
                  />
                  <div className="text-xs text-[#3A1D1D] leading-relaxed">
                    <span className="font-bold">Class Disclaimer *</span> — I understand that the{' '}
                    {COURSE_TITLE} provides educational and practical caregiving skills for mother and newborn care, and certificate issuance requires successful attendance.
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#EAE1D5] bg-[#FAF6EE]/50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentPrivacyBooking}
                    onChange={(e) => setConsentPrivacyBooking(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#7B1131] cursor-pointer"
                  />
                  <div className="text-xs text-[#3A1D1D] leading-relaxed">
                    <span className="font-bold">Privacy &amp; Booking Consent *</span> — I agree to SEYOL&apos;s{' '}
                    <Link
                      href="/legal/privacy-policy"
                      className="text-[#7B1131] underline font-semibold"
                    >
                      Privacy Policy
                    </Link>{' '}
                    and training booking terms.
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 rounded-2xl border border-[#EAE1D5] bg-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentMarketing}
                    onChange={(e) => setConsentMarketing(e.target.checked)}
                    className="mt-0.5 w-4 h-4 accent-[#7B1131] cursor-pointer"
                  />
                  <div className="text-xs text-[#55403D] leading-relaxed">
                    <span className="font-bold text-[#3A1D1D]">Marketing Updates</span> — I&apos;d like to receive SEYOL updates on upcoming training intakes, classes, resources and caregiver opportunities.
                  </div>
                </label>
              </div>

              <div className="flex justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-full border border-[#EAE1D5] text-xs font-bold text-[#3A1D1D] hover:bg-[#FAF6EE] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => validateAndProceed(5)}
                  className="px-7 py-3 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>Review &amp; Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: REVIEW & CHECKOUT */}
          {step === 5 && (
            <div className="space-y-6">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3A1D1D]">
                Step 5: Review &amp; Checkout
              </h3>

              <div className="rounded-2xl bg-[#FAF6EE] border border-[#EAE1D5] p-5 space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between gap-2 pb-2 border-b border-[#EAE1D5]">
                  <span className="text-[#6E5652]">Course</span>
                  <span className="font-bold text-[#3A1D1D] text-right">{COURSE_TITLE}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6E5652]">Applicant</span>
                  <span className="font-semibold text-[#3A1D1D]">{fullName}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6E5652]">WhatsApp &amp; Email</span>
                  <span className="font-semibold text-[#3A1D1D] text-right">
                    {whatsappNumber} · {emailAddress}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6E5652]">Country</span>
                  <span className="font-semibold text-[#3A1D1D]">{country}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6E5652]">Schedule Preference</span>
                  <span className="font-semibold text-[#3A1D1D]">
                    {preferredTiming} · {preferredPace}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#6E5652]">Care Portal Account</span>
                  <span className="font-semibold text-[#3A1D1D]">
                    {createPortalAccount ? 'Create My SEYOL Care Portal' : 'Skip for now'}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-[#EAE1D5]">
                  <span className="font-heading font-bold text-base text-[#3A1D1D]">
                    Course Price
                  </span>
                  <span className="font-heading font-extrabold text-2xl text-[#7B1131]">
                    ${COURSE_PRICE}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-6 py-3 rounded-full border border-[#EAE1D5] text-xs font-bold text-[#3A1D1D] hover:bg-[#FAF6EE] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentModalOpen(true)}
                  className="px-8 py-3.5 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-warm-md cursor-pointer"
                >
                  <CreditCard className="w-4 h-4 text-[#C8A45D]" />
                  <span>Complete Registration (${COURSE_PRICE})</span>
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-[#6E5652]">
                <Lock className="w-3.5 h-3.5 text-[#7B1131]" />
                <span>Secured by SEYOL Stripe Checkout</span>
                <ShieldCheck className="w-3.5 h-3.5 text-[#7B1131]" />
              </div>
            </div>
          )}
        </div>
      </div>

      <StripePaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        amount={COURSE_PRICE}
        currency="sgd"
        orderType="service"
        title={COURSE_TITLE}
        subtitle={`Preferred: ${preferredTiming} (${preferredPace})`}
        customerName={fullName}
        customerEmail={emailAddress}
        customerPhone={whatsappNumber}
        serviceDetails={{
          serviceTitle: COURSE_TITLE,
          packageName: 'Indian Caregiver Course ($680)',
          timing: preferredTiming,
          pace: preferredPace,
          country,
        }}
        onSuccess={handlePaymentSuccess}
      />
    </section>
  );
}
