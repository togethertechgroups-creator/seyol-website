'use client';

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useRequestPricing } from '../../context/RequestPricingContext';

const DIAL_CODES = [
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+60', label: 'Malaysia (+60)' },
  { code: '+91', label: 'India (+91)' },
  { code: '+61', label: 'Australia (+61)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+1', label: 'US / Canada (+1)' },
];

export function RequestPricingModal() {
  const { isOpen, serviceTitle, closePricingModal, submitPricingRequest } =
    useRequestPricing();

  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+65');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRequestName, setSubmittedRequestName] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    setSubmittedRequestName('');
  }, [isOpen, serviceTitle]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePricingModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closePricingModal]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanPhone = whatsappNumber.replace(/[^\d\s-]/g, '').trim();
    const cleanEmail = email.trim();

    if (!cleanName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 6) {
      setErrorMsg('Please enter a valid WhatsApp number.');
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitPricingRequest({
        fullName: cleanName,
        whatsapp: `${countryCode} ${cleanPhone}`,
        email: cleanEmail,
        serviceTitle,
      });
      setSubmittedRequestName(cleanName);
      setFullName('');
      setWhatsappNumber('');
      setEmail('');
    } catch {
      setErrorMsg('Something went wrong submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="request-pricing-modal-title"
      onClick={closePricingModal}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-[#FAF6EE] border border-[#E6DACB] shadow-2xl overflow-hidden text-[#3E2723]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Header */}
        <div className="bg-gradient-to-br from-[#7B1131] via-[#650D28] to-[#4A081C] px-6 py-5 text-white relative">
          <button
            type="button"
            onClick={closePricingModal}
            aria-label="Close pricing request form"
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F2D59B] mb-1.5">
            <FileText className="w-3.5 h-3.5" />
            <span>Price List Request</span>
          </div>
          <h2
            id="request-pricing-modal-title"
            className="font-heading text-xl sm:text-2xl font-bold leading-snug pr-8"
          >
            Request Pricing
          </h2>
          <p className="text-xs sm:text-sm text-white/85 mt-1 leading-relaxed">
            {serviceTitle}
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {submittedRequestName ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-heading text-lg font-bold text-[#3E2723]">
                  Pricing Request Received
                </h3>
                <p className="text-xs sm:text-sm text-[#5C4033] leading-relaxed">
                  Thank you, <span className="font-semibold">{submittedRequestName}</span>. Our team will approve your request and send the SEYOL PDF Price List to your WhatsApp shortly.
                </p>
              </div>
              <button
                type="button"
                onClick={closePricingModal}
                className="w-full py-3 rounded-full bg-[#7B1131] hover:bg-[#5E0C24] text-white font-bold text-sm transition-colors cursor-pointer shadow-sm"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-[#6B4F43] leading-relaxed flex items-start gap-2 bg-white/70 border border-[#EAE0D0] rounded-xl px-3.5 py-2.5">
                <Sparkles className="w-4 h-4 text-[#7B1131] shrink-0 mt-0.5" />
                <span>
                  Share your details below and we will send our detailed PDF Price List directly to your WhatsApp.
                </span>
              </p>

              {/* Name */}
              <div>
                <label
                  htmlFor="pricing-req-name"
                  className="block text-xs font-bold text-[#3E2723] mb-1.5"
                >
                  Name <span className="text-[#7B1131]">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="pricing-req-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[#DCCFBE] text-sm text-[#3E2723] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/25 focus:border-[#7B1131]"
                  />
                </div>
              </div>

              {/* WhatsApp Number */}
              <div>
                <label
                  htmlFor="pricing-req-whatsapp"
                  className="block text-xs font-bold text-[#3E2723] mb-1.5"
                >
                  WhatsApp Number <span className="text-[#7B1131]">*</span>
                </label>
                <div className="flex gap-2">
                  <select
                    aria-label="WhatsApp country code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-32 shrink-0 px-2.5 py-2.5 rounded-xl bg-white border border-[#DCCFBE] text-xs font-semibold text-[#3E2723] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/25 focus:border-[#7B1131]"
                  >
                    {DIAL_CODES.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                  <div className="relative flex-1">
                    <MessageCircle className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="pricing-req-whatsapp"
                      type="tel"
                      required
                      autoComplete="tel-national"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[#DCCFBE] text-sm text-[#3E2723] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/25 focus:border-[#7B1131]"
                    />
                  </div>
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="pricing-req-email"
                  className="block text-xs font-bold text-[#3E2723] mb-1.5"
                >
                  Email Address <span className="text-[#7B1131]">*</span>
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8D6E63] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="pricing-req-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[#DCCFBE] text-sm text-[#3E2723] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/25 focus:border-[#7B1131]"
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full bg-[#7B1131] hover:bg-[#5E0C24] disabled:opacity-60 text-white font-bold text-sm shadow-warm-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit Request'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
