'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface ApplyToJoinSeyolProps {
  initialPathwayId?: string;
}

export default function ApplyToJoinSeyol({ initialPathwayId }: ApplyToJoinSeyolProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentCityCountry: '',
    preferredCategory: '',
    caregivingExperience: '',
    preferredWorkLocation: '',
    availableFrom: '',
    languagesSpoken: '',
    workAuthorisation: '',
    message: '',
    consent: false,
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Auto-sync category when pathway changes
  useEffect(() => {
    if (initialPathwayId) {
      if (initialPathwayId === 'pathway-1-foundation') {
        setFormData((prev) => ({ ...prev, preferredCategory: 'Foundation Care Training Pathway' }));
      } else if (initialPathwayId === 'pathway-2-practical') {
        setFormData((prev) => ({ ...prev, preferredCategory: 'Practical Care Training Pathway' }));
      } else if (initialPathwayId === 'pathway-3-experienced') {
        setFormData((prev) => ({ ...prev, preferredCategory: 'Experienced Confinement Nanny' }));
      } else if (initialPathwayId === 'pathway-4-professional') {
        setFormData((prev) => ({ ...prev, preferredCategory: 'Professional Confinement Specialist' }));
      }
    }
  }, [initialPathwayId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.phone) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email and contact number.');
      return;
    }

    if (!formData.consent) {
      setStatus('error');
      setErrorMessage('Please accept the privacy consent checkbox to continue.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit application');
      }

      setStatus('success');
    } catch (err: any) {
      console.error('[ApplyToJoinSeyol submit error]:', err);
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section id="apply-to-join" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        
        {/* BOX 1 (LEFT BOX): Dark Announcement & Recruitment Guidance */}
        <div className="lg:col-span-4 bg-gradient-to-b from-[#2D0611] via-[#430B1A] to-[#25040D] text-white rounded-3xl p-8 sm:p-10 lg:p-11 shadow-warm-xl border border-white/10 flex flex-col justify-between relative overflow-hidden">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#7B1131]/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6 sm:space-y-8">
            {/* Eyebrow */}
            <span className="text-[11px] font-bold tracking-[0.22em] text-[#E8C574] uppercase block">
              YOUR APPLICATION
            </span>

            {/* Main Bold Display Heading */}
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-[1.12] tracking-tight">
              Show us the
              <br />
              care
              <br />
              you can
              <br />
              bring.
            </h2>

            {/* Bullet Points */}
            <ul className="space-y-4 pt-2 text-xs sm:text-sm text-[#F7EDE6]/90">
              <li>
                <span className="leading-relaxed block">Explain your experience and preferred category.</span>
              </li>
              <li>
                <span className="leading-relaxed block">Tell us the work location and when you can start.</span>
              </li>
              <li>
                <span className="leading-relaxed block">Attach an up-to-date CV and a clear photo.</span>
              </li>
            </ul>

            {/* Verification Note */}
            <p className="text-xs text-[#EAD0C7]/80 leading-relaxed font-light pt-2 border-t border-white/10">
              Clinical qualifications and caregiving credentials should be listed accurately. Staffing, relevant background checks and work authorisation are reviewed before any assignment.
            </p>
          </div>

          {/* Bottom Action Pill */}
          <div className="relative z-10 pt-8 mt-8 border-t border-white/10">
            <a
              href="https://wa.me/6588765432"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full bg-[#FAF0EB] hover:bg-white text-[#3D0A17] font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-105 cursor-pointer"
            >
              <span>Ask about applying</span>
              <ArrowUpRight className="w-4 h-4 text-[#3D0A17]" />
            </a>
          </div>

        </div>

        {/* BOX 2 (RIGHT BOX): Application Contact Form */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border-2 border-[#EAE1D5] shadow-warm-lg flex flex-col justify-between">
          
          <div className="space-y-6 sm:space-y-7">
            {/* Header */}
            <div className="space-y-2.5 pb-5 border-b border-[#EAE1D5]">
              <h3 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#3A1D1D] tracking-tight leading-tight">
                Apply to Join SEYOL
              </h3>
              <p className="text-xs sm:text-sm text-[#6E5652] leading-relaxed max-w-2xl">
                Ready to take the next step with SEYOL? Share about yourself with us. Our recruitment team will review your application and contact suitable candidates about the next stage of the selection process.
              </p>
              <p className="text-[11px] sm:text-xs text-[#9C827E] pt-1">
                Required fields are marked *. Your details and documents will be reviewed by the SEYOL recruitment contact.
              </p>
            </div>

            {status === 'success' ? (
              <div className="py-12 px-6 rounded-2xl bg-[#FAF6EE] border-2 border-[#7B1131] text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#7B1131] text-white flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-heading text-2xl font-bold text-[#3A1D1D]">
                  Application Received
                </h4>
                <p className="text-xs sm:text-sm text-[#5C4547] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.fullName}</strong>. Our admissions and recruitment team will review your background and reach out to you via WhatsApp or Email within 24–48 hours.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        currentCityCountry: '',
                        preferredCategory: '',
                        caregivingExperience: '',
                        preferredWorkLocation: '',
                        availableFrom: '',
                        languagesSpoken: '',
                        workAuthorisation: '',
                        message: '',
                        consent: false,
                      });
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#7B1131] text-white text-xs font-bold hover:bg-[#5A0C24] transition-all"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-7">
                
                {/* 01 · Your Contact Details */}
                <div className="space-y-4">
                  <div className="text-xs sm:text-sm font-bold text-[#7B1131] uppercase tracking-wider">
                    <span>01 · Your contact details</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Full name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Priyadharshini"
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      />
                    </div>

                    {/* Email address */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Email address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="name@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      />
                    </div>

                    {/* Phone / WhatsApp */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="+65 / +60 / +91 ..."
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      />
                    </div>

                    {/* Current city / country */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Current city / country *
                      </label>
                      <input
                        type="text"
                        name="currentCityCountry"
                        value={formData.currentCityCountry}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Singapore, Kuala Lumpur, Chennai"
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      />
                    </div>
                  </div>
                </div>

                {/* 02 · The Work You're Looking For */}
                <div className="space-y-4 pt-4 border-t border-[#EAE1D5]">
                  <div className="text-xs sm:text-sm font-bold text-[#7B1131] uppercase tracking-wider">
                    <span>02 · The work you&apos;re looking for</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    {/* Preferred category */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Preferred category *
                      </label>
                      <select
                        name="preferredCategory"
                        value={formData.preferredCategory}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      >
                        <option value="">Choose a category</option>
                        <option value="Stay-in Confinement Nanny">Stay-in Confinement Nanny</option>
                        <option value="Daytime Infant Care Specialist">Daytime Infant Care Specialist</option>
                        <option value="Postpartum Mother Care Specialist">Postpartum Mother Care Specialist</option>
                        <option value="Lactation & Feeding Support">Lactation &amp; Feeding Support</option>
                        <option value="Foundation Care Training Pathway">Foundation Care Training Pathway</option>
                        <option value="Practical Care Training Pathway">Practical Care Training Pathway</option>
                        <option value="Experienced Confinement Nanny">Experienced Confinement Nanny</option>
                        <option value="Professional Confinement Specialist">Professional Confinement Specialist</option>
                      </select>
                    </div>

                    {/* Caregiving experience */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Caregiving experience *
                      </label>
                      <select
                        name="caregivingExperience"
                        value={formData.caregivingExperience}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      >
                        <option value="">Choose experience</option>
                        <option value="No prior experience (Beginner / Learner)">No prior experience (Beginner / Learner)</option>
                        <option value="Less than 1 year">Less than 1 year</option>
                        <option value="1–3 years">1–3 years</option>
                        <option value="3–5 years">3–5 years</option>
                        <option value="More than 5 years">More than 5 years</option>
                      </select>
                    </div>

                    {/* Preferred work location */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Preferred work location *
                      </label>
                      <input
                        type="text"
                        name="preferredWorkLocation"
                        value={formData.preferredWorkLocation}
                        onChange={handleChange}
                        required
                        placeholder="Town, state or country"
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      />
                    </div>

                    {/* Available from */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Available from *
                      </label>
                      <input
                        type="date"
                        name="availableFrom"
                        value={formData.availableFrom}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      />
                    </div>

                    {/* Languages spoken */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Languages spoken *
                      </label>
                      <input
                        type="text"
                        name="languagesSpoken"
                        value={formData.languagesSpoken}
                        onChange={handleChange}
                        required
                        placeholder="e.g. English, Tamil, Malay, Mandarin"
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      />
                    </div>

                    {/* Work authorisation */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-[#3A1D1D]">
                        Work authorisation *
                      </label>
                      <select
                        name="workAuthorisation"
                        value={formData.workAuthorisation}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                      >
                        <option value="">Choose your current status</option>
                        <option value="Singapore Citizen / PR">Singapore Citizen / PR</option>
                        <option value="Malaysian Citizen">Malaysian Citizen</option>
                        <option value="Indian Citizen / Valid Passport">Indian Citizen / Valid Passport</option>
                        <option value="Existing Valid Work Permit">Existing Valid Work Permit</option>
                        <option value="Require SEYOL Work Permit Sponsorship">Require SEYOL Work Permit Sponsorship</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 03 · CV, Photo & Message */}
                <div className="space-y-4 pt-4 border-t border-[#EAE1D5]">
                  <div className="text-xs sm:text-sm font-bold text-[#7B1131] uppercase tracking-wider">
                    <span>03 · Additional details &amp; message</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#3A1D1D]">
                      Tell us about yourself &amp; your care experience (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your caregiving background, certifications, motivations, or any questions..."
                      className="w-full px-4 py-3 rounded-xl border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] bg-[#FFFCF8]"
                    />
                  </div>

                  {/* Privacy Consent Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleChange}
                        required
                        className="mt-1 w-4 h-4 rounded text-[#7B1131] focus:ring-[#7B1131] border-[#D5C7B8]"
                      />
                      <span className="text-xs text-[#5C4547] leading-relaxed">
                        I confirm that the information provided is accurate and agree that SEYOL may use my details to review my application and contact me regarding care assignments or training opportunities in accordance with its Privacy Policy.
                      </span>
                    </label>
                  </div>
                </div>

                {/* Error Banner */}
                {status === 'error' && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white font-bold text-xs sm:text-sm shadow-warm-md hover:scale-[1.02] transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-60"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <ArrowRight className="w-4 h-4 text-white" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
