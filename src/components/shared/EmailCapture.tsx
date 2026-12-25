'use client';

import React, { useState } from 'react';
import {
  Download,
  CheckCircle2,
  FileText,
  Loader2,
  AlertCircle,
  Utensils,
  Moon,
  Bath,
  Baby,
  Sparkles,
} from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import { downloadGuideFile } from '../../utils/guidePdfGenerator';

const LOCAL_LEADS_KEY = 'seyol_starter_pack_leads_v1';
const STARTER_CHANNEL = 'seyol_starter_pack_channel';

const STARTER_PACK_RESOURCES = [
  {
    number: '01',
    title: 'Hospital Packing Guide',
    desc: 'Checklist for what to pack for labour, birth and your hospital stay.',
    icon: FileText,
  },
  {
    number: '02',
    title: 'Baby Tracker',
    desc: 'Daily tracker for recording your newborn’s feeds, sleep and routine.',
    icon: Moon,
  },
  {
    number: '03',
    title: 'Baby Bath Preparation',
    desc: 'Checklist of items to prepare for your baby’s bath routine.',
    icon: Bath,
  },
  {
    number: '04',
    title: 'Postpartum Meal Planner',
    desc: 'Planner to organise meals during the confinement period.',
    icon: Utensils,
  },
  {
    number: '05',
    title: 'Newborn Cues Guide',
    desc: 'Chart covering common baby cues and soothing techniques.',
    icon: Baby,
  },
];

const JOURNEY_STAGES = [
  'Planning for pregnancy',
  'Currently pregnant',
  'Preparing for birth',
  'Baby already born',
  'Supporting a parent or family',
] as const;

export interface EmailCaptureProps {
  bundleTitle?: string;
  bundleDescription?: string;
  formTitle?: string;
}

export const EmailCapture: React.FC<EmailCaptureProps> = ({
  bundleTitle = 'Free New Parent Starter Pack',
  bundleDescription = 'Start with a free pack of practical checklists and guides for pregnancy, postpartum and newborn care.',
  formTitle = 'Get Your Free Starter Pack',
}) => {
  const { addGuideLead } = useAdminData();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [journeyStage, setJourneyStage] = useState('');
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isDuplicateWarning, setIsDuplicateWarning] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [emailDispatchedLive, setEmailDispatchedLive] = useState(false);

  const handleDownloadPack = (overrideEmail?: string) => {
    downloadGuideFile({
      title: 'Free New Parent Starter Pack',
      subtitle:
        '5-in-1 Complete Care Bundle: Hospital Bag, Feeding & Sleep Log, Bath Checklist, Confinement Meal Planner & Soothing Chart',
      stageLabel: journeyStage || 'New Parent',
      badge: 'Free Starter Pack',
      fileName: 'SEYOL-Free-New-Parent-Starter-Pack.pdf',
      userName: name.trim() || 'Parent',
      userEmail: overrideEmail || submittedEmail || email.trim(),
      highlights: [
        'Hospital Packing Guide',
        'Baby Tracker',
        'Baby Bath Preparation',
        'Postpartum Meal Planner',
        'Newborn Cues Guide',
      ],
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMessage(null);
    setIsDuplicateWarning(false);

    // 1. Bot honeypot trap
    if (honeypot) {
      setIsSuccess(true);
      return;
    }

    // 2. Client-side field validation across all 4 fields
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || cleanName.length < 2) {
      setErrorMessage('Please enter your name (at least 2 characters).');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!journeyStage) {
      setErrorMessage('Please select where you are in your journey.');
      return;
    }

    if (!marketingConsent) {
      setErrorMessage(
        'Please confirm your consent to receive SEYOL resources and communications.',
      );
      return;
    }

    // 3. Client-side duplicate check
    try {
      const rawLocal = localStorage.getItem(LOCAL_LEADS_KEY);
      const localList = rawLocal ? (JSON.parse(rawLocal) as Array<{ email?: string }>) : [];
      if (localList.some((item) => item.email?.toLowerCase() === cleanEmail)) {
        setIsDuplicateWarning(true);
        setErrorMessage(
          'This email address has already requested the Free New Parent Starter Pack.',
        );
        return;
      }
    } catch {
      // Continue cleanly to server check
    }

    setIsSubmitting(true);

    try {
      // 4. Post to API backend
      const res = await fetch('/api/free-resource-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          journeyStage,
          resource: 'Free New Parent Starter Pack',
          marketingConsent,
        }),
      });

      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
        duplicate?: boolean;
        data?: {
          id: string;
          name: string;
          email: string;
          journeyStage: string;
          resource: string;
          marketingConsent: boolean;
          status: string;
          emailDispatched: boolean;
          emailProviderNote?: string;
          submittedAt: string;
        };
      };

      if (res.status === 409 || data.duplicate) {
        setIsDuplicateWarning(true);
        setErrorMessage(
          data.error ||
            'This email address has already requested the Free New Parent Starter Pack.',
        );
        return;
      }

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.');
      }

      const savedRecord = data.data || {
        id: `lead-${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        journeyStage,
        resource: 'Free New Parent Starter Pack',
        marketingConsent: true,
        status: 'Pending Email',
        emailDispatched: false,
        submittedAt: new Date().toISOString(),
      };

      // 5. Sync lead to Admin Panel store (localStorage + BroadcastChannel + AdminDataContext)
      try {
        const rawExisting = localStorage.getItem(LOCAL_LEADS_KEY);
        const existing = rawExisting ? (JSON.parse(rawExisting) as unknown[]) : [];
        localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify([savedRecord, ...existing]));
        if (typeof BroadcastChannel !== 'undefined') {
          const ch = new BroadcastChannel(STARTER_CHANNEL);
          ch.postMessage({ type: 'STARTER_LEAD_SYNC' });
          ch.close();
        }
      } catch {
        // Ignore storage errors
      }

      if (addGuideLead) {
        addGuideLead({
          fullName: cleanName,
          email: cleanEmail,
          stage: journeyStage,
          guideTitle: 'Free New Parent Starter Pack',
          marketingConsent: true,
        });
      }

      setSubmittedEmail(cleanEmail);
      setEmailDispatchedLive(Boolean(savedRecord.emailDispatched));
      setIsSuccess(true);

      // 6. Trigger instant PDF download
      setTimeout(() => {
        handleDownloadPack(cleanEmail);
      }, 500);
    } catch (err: unknown) {
      console.error('Registration failed:', err);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to submit your registration. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full font-sans">
      {/* Main Two-Column Cream Card */}
      <div className="relative rounded-3xl sm:rounded-[36px] bg-[#FAF6EE] border border-[#EAE1D5] shadow-warm-xl overflow-hidden p-6 sm:p-10 lg:p-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch relative z-10">
          {/* ================================================================= */}
          {/* LEFT COLUMN: FREE NEW PARENT STARTER PACK & MAROON BUNDLE BOX     */}
          {/* ================================================================= */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
                {bundleTitle}
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#55403D] leading-relaxed">
                {bundleDescription}
              </p>
            </div>

            {/* Prominent Maroon Digital Bundle Box */}
            <div className="rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#7B1131] via-[#660D28] to-[#4B081C] p-5 sm:p-6 shadow-lg border border-[#8E2242]/50 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-heading font-extrabold uppercase tracking-wider text-[#F2D59B]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Digital Starter Bundle • 5 Printable Guides</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white text-[10px] font-bold uppercase tracking-wider">
                  100% Free PDF
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {STARTER_PACK_RESOURCES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.number}
                      className="bg-[#FAF6EE] border border-[#EAE1D5] rounded-xl p-3 shadow-2xs hover:bg-white transition-all flex items-start gap-3 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#EEDDE2] text-[#7B1131] flex items-center justify-center shrink-0 border border-[#DFC7CE] group-hover:bg-[#7B1131] group-hover:text-white transition-all">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-heading font-bold text-[#3A1D1D] leading-snug truncate">
                            {item.title}
                          </span>
                          <span className="text-[10px] font-heading font-bold text-[#7B1131] shrink-0">
                            FREE
                          </span>
                        </div>
                        <p className="text-[11px] text-[#55403D] leading-snug mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ================================================================= */}
          {/* RIGHT COLUMN: GET YOUR FREE STARTER PACK FORM                     */}
          {/* ================================================================= */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="bg-white rounded-3xl p-6 sm:p-8 lg:p-9 border border-[#EAE1D5] shadow-warm-md flex flex-col justify-between h-full">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5" noValidate>
                  <div className="space-y-1">
                    <h4 className="font-heading font-extrabold text-xl sm:text-2xl text-[#3A1D1D] tracking-tight">
                      {formTitle}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-[#55403D]">
                      Fill in your details below and we&apos;ll immediately send your downloadable pack.
                    </p>
                  </div>

                  {/* Error / Duplicate Alert */}
                  {errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs space-y-2 animate-fadeIn"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{errorMessage}</span>
                      </div>
                      {isDuplicateWarning && (
                        <button
                          type="button"
                          onClick={() => handleDownloadPack(email.trim())}
                          className="ml-6 inline-flex items-center gap-1.5 font-bold text-[#7B1131] underline cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download Starter Pack PDF Again</span>
                        </button>
                      )}
                    </div>
                  )}

                  {/* Honeypot field */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="hp_website">Leave this empty</label>
                    <input
                      id="hp_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  {/* Field 1: Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="starter_pack_name"
                      className="block text-xs font-heading font-bold text-[#3A1D1D]"
                    >
                      Name <span className="text-[#7B1131]">*</span>
                    </label>
                    <input
                      id="starter_pack_name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE]/50 border border-[#EAE1D5] text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131] focus:bg-white transition-all"
                    />
                  </div>

                  {/* Field 2: Email Address */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="starter_pack_email"
                      className="block text-xs font-heading font-bold text-[#3A1D1D]"
                    >
                      Email Address <span className="text-[#7B1131]">*</span>
                    </label>
                    <input
                      id="starter_pack_email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE]/50 border border-[#EAE1D5] text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131] focus:bg-white transition-all"
                    />
                  </div>

                  {/* Field 3: Where are you in your journey? */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="starter_pack_stage"
                      className="block text-xs font-heading font-bold text-[#3A1D1D]"
                    >
                      Where are you in your journey? <span className="text-[#7B1131]">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="starter_pack_stage"
                        required
                        value={journeyStage}
                        onChange={(e) => setJourneyStage(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF6EE]/50 border border-[#EAE1D5] text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131] focus:bg-white transition-all appearance-none cursor-pointer"
                      >
                        <option value="" disabled>
                          Select your stage...
                        </option>
                        {JOURNEY_STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#7B1131]">
                        <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                          <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Field 4: Consent Checkbox */}
                  <div className="pt-1">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        required
                        checked={marketingConsent}
                        onChange={(e) => setMarketingConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-[#EAE1D5] text-[#7B1131] focus:ring-[#7B1131] cursor-pointer"
                      />
                      <span className="text-xs text-[#55403D] leading-relaxed">
                        I consent to receiving SEYOL resources and communications. <span className="text-[#7B1131]">*</span>
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Sending Your Pack...</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 text-[#E8C574]" />
                        <span>Receive Your Free Starter Pack</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Success Confirmation State */
                <div className="space-y-6 text-center py-4 my-auto animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-[#FAF0EB] text-[#7B1131] border border-[#EAC8D2] flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8 text-[#7B1131]" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[11px] font-heading font-extrabold uppercase tracking-widest text-[#7B1131] bg-[#FAF0EB] border border-[#EAC8D2] px-3.5 py-1 rounded-full inline-block">
                      Registration Successful
                    </span>
                    <h4 className="font-heading font-extrabold text-2xl text-[#3A1D1D] tracking-tight">
                      Your Starter Pack is Ready!
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-[#55403D] leading-relaxed max-w-sm mx-auto">
                      {emailDispatchedLive ? (
                        <>
                          We have emailed your Free New Parent Starter Pack to{' '}
                          <strong className="text-[#7B1131]">{submittedEmail}</strong>, and your instant PDF download has started.
                        </>
                      ) : (
                        <>
                          Thank you! Your request for{' '}
                          <strong className="text-[#7B1131]">{submittedEmail}</strong> has been saved, and your Free New Parent Starter Pack PDF download has started.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="pt-2 space-y-3">
                    <button
                      type="button"
                      onClick={() => handleDownloadPack()}
                      className="w-full py-3.5 px-6 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-md hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#E8C574]" />
                      <span>Download Starter Pack Now (PDF)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsSuccess(false);
                        setName('');
                        setEmail('');
                        setJourneyStage('');
                        setMarketingConsent(false);
                        setIsDuplicateWarning(false);
                        setErrorMessage(null);
                      }}
                      className="text-xs font-sans text-[#7B1131] hover:underline cursor-pointer block mx-auto"
                    >
                      Register with another email
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailCapture;
