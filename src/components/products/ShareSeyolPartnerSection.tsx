'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight, ArrowUpRight, Check, Sparkles, Send } from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';

const PLATFORM_OPTIONS = [
  'Instagram',
  'TikTok',
  'YouTube',
  'Facebook',
  'Blog / Website',
  'WhatsApp / Community Groups',
  'Offline Community',
  'I don’t currently create content',
  'Other',
];

const AUDIENCE_SIZE_OPTIONS = [
  'Under 1,000',
  '1,000–5,000',
  '5,001–10,000',
  '10,001–25,000',
  '25,001–50,000',
  '50,000+',
];

const USED_PRODUCTS_OPTIONS = [
  'Yes',
  'Not yet',
  'I’m planning to purchase',
];

const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    title: 'Apply',
    description:
      'Fill out our simple affiliate application form with your details, channels and audience in less than 2 minutes. It is completely free to apply.',
  },
  {
    step: '2',
    title: 'Get Approved',
    description:
      'Our team reviews your application within 2–3 business days to ensure a mutual values alignment with traditional mother and baby care.',
  },
  {
    step: '3',
    title: 'Share SEY',
    description:
      'Once accepted, you’ll receive your own tracking links, high-res assets, product guides and gifting kits to start sharing with your community.',
  },
  {
    step: '4',
    title: 'Earn & Collaborate',
    description:
      'Earn competitive commissions on every SEY purchase made through your unique link, plus opportunities for special co-branded campaigns.',
  },
];

export const ShareSeyolPartnerSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form Fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [country, setCountry] = useState('Singapore');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [socialProfile, setSocialProfile] = useState('');
  const [audienceSize, setAudienceSize] = useState('1,000–5,000');
  const [usedProducts, setUsedProducts] = useState('Yes');
  const [whyPartner, setWhyPartner] = useState('');
  const [anythingElse, setAnythingElse] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { addGuideLead } = useAdminData();

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setIsSuccess(false);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platform) ? prev.filter((p) => p !== platform) : [...prev, platform]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      const applicationData = {
        fullName: fullName.trim(),
        email: email.trim(),
        whatsappNumber: whatsappNumber.trim(),
        country: country.trim(),
        platforms: selectedPlatforms,
        socialProfile: socialProfile.trim(),
        audienceSize,
        usedProducts,
        whyPartner: whyPartner.trim(),
        anythingElse: anythingElse.trim(),
        submittedAt: new Date().toISOString(),
      };

      // 1. Save to LocalStorage for persistence
      try {
        const existing = JSON.parse(localStorage.getItem('seyol_affiliate_applications') || '[]');
        localStorage.setItem(
          'seyol_affiliate_applications',
          JSON.stringify([applicationData, ...existing])
        );
      } catch (err) {
        console.warn('Could not store affiliate application in localStorage:', err);
      }

      // 2. Register into Admin Lead Tracking
      try {
        if (addGuideLead) {
          addGuideLead({
            fullName: fullName.trim(),
            email: email.trim(),
            stage: 'partner-collaboration',
            guideTitle: `Affiliate Application: ${fullName.trim()} (${country}) • Audience: ${audienceSize}`,
          });
        }
      } catch (err) {
        console.warn('Could not register guide lead:', err);
      }

      // 3. Also send to Care Enquiries API so it appears in Admin Care Enquiries
      try {
        fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: fullName.trim(),
            email: email.trim(),
            whatsappCountryCode: '',
            whatsappNumber: whatsappNumber.trim() || '000000',
            country: country.trim() || 'Singapore',
            journeyStage: 'Partner / Affiliate Collaboration',
            selectedHelpOptions: [
              {
                category: 'SEY By SEYOL Products',
                option: `Share SEYOL Partner (${selectedPlatforms.join(', ') || 'Creator'})`,
              },
            ],
            message: [
              socialProfile ? `Social: ${socialProfile}` : '',
              `Audience: ${audienceSize}`,
              `Used Products: ${usedProducts}`,
              whyPartner ? `Why Partner: ${whyPartner}` : '',
              anythingElse ? `Notes: ${anythingElse}` : '',
            ]
              .filter(Boolean)
              .join(' | '),
          }),
        }).catch(() => {});
      } catch {}

      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  return (
    <>
      {/* ========================================================================= */}
      {/* SHARE SEY BY SEYOL (Affiliate, Creators & Brand Ambassadors)               */}
      {/* ========================================================================= */}
      <section id="share-sey-section" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] font-sans border-b border-[#EAE1D5]/60">
        <div className="max-w-[1360px] mx-auto space-y-12 sm:space-y-16">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
              Share{' '}
              <span
                className="italic font-serif text-[#7B1131]"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                SEY
              </span>{' '}
              by SEYOL
            </h2>
            <p className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest text-[#7B1131]">
              Section for product affiliates, content creators and brand ambassadors
            </p>
            <p className="font-sans text-sm sm:text-base md:text-lg text-[#55403D] max-w-2xl mx-auto leading-relaxed">
              Join the SEY by SEYOL Affiliate Programme and share products you genuinely connect with through your community, content or everyday recommendations.
            </p>
          </div>

          {/* ===================================================================== */}
          {/* HOW TO GET STARTED (4-Step Cards matching Reference Image Format)     */}
          {/* ===================================================================== */}
          <div className="space-y-8 sm:space-y-10">
            <div className="text-center">
              <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#3A1D1D] tracking-tight">
                How To Get Started
              </h3>
            </div>

            {/* 4 Cards Grid: Apply → Get Approved → Share SEY → Earn & Collaborate */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="rounded-3xl p-6 sm:p-7 text-center transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 border border-[#E4D8CD] shadow-sm hover:shadow-md"
                  style={{ backgroundColor: '#EAE2D7' }}
                >
                  <div className="space-y-4">
                    {/* Centered Number Badge */}
                    <div className="w-11 h-11 rounded-full bg-white text-[#7B1131] shadow-xs flex items-center justify-center font-heading font-extrabold text-base sm:text-lg mx-auto group-hover:scale-110 transition-transform">
                      {step.step}
                    </div>

                    {/* Step Title */}
                    <h4 className="font-heading text-xl sm:text-[22px] font-bold text-[#3A1D1D] tracking-tight">
                      {step.title}
                    </h4>

                    {/* Step Description */}
                    <p className="font-sans text-xs sm:text-[13.5px] text-[#55403D] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Centered 'Apply Now' CTA */}
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={handleOpenModal}
                className="px-9 py-4 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-bold text-sm sm:text-base transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-2.5 cursor-pointer group"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* ‘APPLY NOW’ APPLICATION MODAL                                             */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 font-sans overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-black/65 backdrop-blur-xs transition-opacity"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-3xl lg:max-w-4xl bg-[#FAF6EE] rounded-[28px] sm:rounded-[36px] border border-[#EAE1D5] shadow-2xl p-6 sm:p-8 md:p-10 z-10 max-h-[90vh] overflow-y-auto my-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={handleCloseModal}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#FAF0EB] text-[#7B1131] hover:bg-[#EAC8D2] flex items-center justify-center transition-colors cursor-pointer z-20"
                aria-label="Close modal"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>

              {/* Modal Header */}
              <div className="mb-6 pr-10 space-y-1">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#7B1131] bg-[#FAF0EB] border border-[#EAC8D2] px-3 py-1 rounded-full inline-block">
                  Affiliate &amp; Creator Partnership
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#3A1D1D] tracking-tight">
                  Join SEY by SEYOL Partner Network
                </h3>
                <p className="text-xs sm:text-sm text-[#6E5652]">
                  Fill out this application to collaborate, share genuine recommendations, and earn with SEYOL.
                </p>
              </div>

              {isSuccess ? (
                <div className="bg-white rounded-3xl p-8 sm:p-10 text-center space-y-5 border border-[#ECE5DD] shadow-sm">
                  <div className="w-14 h-14 rounded-full bg-[#FAF0EB] text-[#7B1131] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8 stroke-[2.2]" />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h4 className="font-heading text-2xl font-bold text-[#3A1D1D]">
                      Application Submitted!
                    </h4>
                    <p className="text-xs sm:text-sm text-[#6E5652] leading-relaxed">
                      Thank you, <strong>{fullName}</strong>. Our partnership team will review your application and contact you at <strong>{email}</strong> or WhatsApp (<strong>{whatsappNumber}</strong>) within 2–3 business days.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-8 py-3 rounded-full bg-[#7B1131] text-white text-xs sm:text-sm font-bold hover:bg-[#5A0C24] transition-colors cursor-pointer shadow-md"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-[#ECE5DD] shadow-sm space-y-6">
                  
                  {/* SECTION 1: Personal Details */}
                  <div className="space-y-4">
                    <h4 className="font-heading text-base font-bold text-[#3A1D1D] border-b border-[#ECE5DD] pb-2">
                      1. Personal Information
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Full Name <span className="text-[#7B1131]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Your full name"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#ECE5DD] bg-white text-xs sm:text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131] transition-all"
                        />
                      </div>

                      {/* Email Address */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Email Address <span className="text-[#7B1131]">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#ECE5DD] bg-white text-xs sm:text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131] transition-all"
                        />
                      </div>

                      {/* WhatsApp Number */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          WhatsApp Number <span className="text-[#7B1131]">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={whatsappNumber}
                          onChange={(e) => setWhatsappNumber(e.target.value)}
                          placeholder="+65 9123 4567"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#ECE5DD] bg-white text-xs sm:text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131] transition-all"
                        />
                      </div>

                      {/* Country */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Country <span className="text-[#7B1131]">*</span>
                        </label>
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#ECE5DD] bg-white text-xs sm:text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131] transition-all cursor-pointer"
                        >
                          <option value="Singapore">Singapore</option>
                          <option value="Malaysia">Malaysia</option>
                          <option value="India">India</option>
                          <option value="United Arab Emirates">United Arab Emirates</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="United States">United States</option>
                          <option value="Australia">Australia</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* SECTION 2: Channels & Audience */}
                  <div className="space-y-4 pt-2">
                    <h4 className="font-heading text-base font-bold text-[#3A1D1D] border-b border-[#ECE5DD] pb-2">
                      2. Content &amp; Channels
                    </h4>

                    {/* Where do you currently share content or recommendations? */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Where do you currently share content or recommendations? (Select all that apply)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {PLATFORM_OPTIONS.map((platform) => {
                          const isSelected = selectedPlatforms.includes(platform);
                          return (
                            <button
                              key={platform}
                              type="button"
                              onClick={() => togglePlatform(platform)}
                              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer flex items-center gap-1.5 ${
                                isSelected
                                  ? 'bg-[#7B1131] border-[#7B1131] text-white shadow-xs'
                                  : 'bg-[#FAF6EE] border-[#ECE5DD] text-[#55403D] hover:bg-[#FAF0EB]'
                              }`}
                            >
                              {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                              <span>{platform}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                      {/* Your main social media profile or website */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Your main social media profile or website <span className="text-[#7B1131]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={socialProfile}
                          onChange={(e) => setSocialProfile(e.target.value)}
                          placeholder="@username, instagram.com/... or website"
                          className="w-full px-4 py-2.5 rounded-xl border border-[#ECE5DD] bg-white text-xs sm:text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131] transition-all"
                        />
                      </div>

                      {/* Approximate audience size */}
                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-[#3A1D1D]">
                          Approximate audience size <span className="text-[#7B1131]">*</span>
                        </label>
                        <select
                          value={audienceSize}
                          onChange={(e) => setAudienceSize(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-[#ECE5DD] bg-white text-xs sm:text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131] transition-all cursor-pointer"
                        >
                          {AUDIENCE_SIZE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* SECTION 3: Product Experience & Collaboration */}
                  <div className="space-y-4 pt-2">
                    <h4 className="font-heading text-base font-bold text-[#3A1D1D] border-b border-[#ECE5DD] pb-2">
                      3. Collaboration Details
                    </h4>

                    {/* Have you used SEY by SEYOL products before? */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Have you used SEY by SEYOL products before?
                      </label>
                      <div className="flex flex-wrap gap-2.5">
                        {USED_PRODUCTS_OPTIONS.map((opt) => (
                          <label
                            key={opt}
                            className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl border text-xs cursor-pointer transition-all select-none ${
                              usedProducts === opt
                                ? 'bg-[#FAF0EB] border-[#7B1131] text-[#7B1131] font-bold shadow-xs'
                                : 'border-[#ECE5DD] text-[#55403D] hover:bg-[#FAF6EE]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="usedProducts"
                              value={opt}
                              checked={usedProducts === opt}
                              onChange={() => setUsedProducts(opt)}
                              className="w-3.5 h-3.5 text-[#7B1131] focus:ring-[#7B1131] accent-[#7B1131] cursor-pointer"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Why would you like to partner with SEY by SEYOL? */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Why would you like to partner with SEY by SEYOL? <span className="text-[#7B1131]">*</span>
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={whyPartner}
                        onChange={(e) => setWhyPartner(e.target.value)}
                        placeholder="Tell us about your community, why you connect with our care values, or your collaboration ideas..."
                        className="w-full px-4 py-2.5 rounded-xl border border-[#ECE5DD] bg-white text-xs sm:text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131] transition-all resize-none"
                      />
                    </div>

                    {/* Anything Else? */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Anything Else?
                      </label>
                      <textarea
                        rows={2}
                        value={anythingElse}
                        onChange={(e) => setAnythingElse(e.target.value)}
                        placeholder="Any additional links, upcoming campaigns, or questions for our team..."
                        className="w-full px-4 py-2.5 rounded-xl border border-[#ECE5DD] bg-white text-xs sm:text-sm text-[#3A1D1D] focus:outline-none focus:ring-2 focus:ring-[#7B1131]/20 focus:border-[#7B1131] transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 sm:py-4 px-6 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-bold text-sm sm:text-base transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Submitting Application...' : 'Submit Partner Application'}</span>
                    </button>
                    <p className="text-[11px] text-[#8A7D78] leading-tight text-center pt-2">
                      By applying, you agree to represent SEY with authentic care practices and transparent recommendations.
                    </p>
                  </div>

                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ShareSeyolPartnerSection;