'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, AlertCircle } from 'lucide-react';

export default function StayConnectedNewsletter() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    if (!consent) {
      setErrorMessage('Please check the box to confirm your consent to receive updates.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          consent,
          source: 'resources-page-footer',
        }),
      });

      if (!res.ok) {
        throw new Error('Subscription failed. Please try again.');
      }

      setStatus('success');
      setEmail('');
      setConsent(false);
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section 
      id="stay-connected" 
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D]"
    >
      <div className="max-w-4xl mx-auto space-y-6 font-sans">
        
        {/* Heading & Subtitle exactly matching user prompt and reference image */}
        <div className="space-y-2 text-left">
          <h2 className="font-heading text-xl sm:text-2xl md:text-[28px] font-extrabold text-[#2C1810] tracking-tight">
            Stay Connected with SEYOL
          </h2>
          <p className="text-sm sm:text-base text-[#55403D] leading-relaxed">
            Be the first to hear about new resources, class launches, practical tips and updates from SEYOL.
          </p>
        </div>

        {/* Success Message Banner */}
        {status === 'success' && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center space-x-2.5">
            <Check className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              Thank you for subscribing! You are now subscribed to receive SEYOL updates, guides, and upcoming launches.
            </span>
          </div>
        )}

        {/* Error Message */}
        {status === 'error' && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center space-x-2.5">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form matching attached image format */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email input + Button row */}
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3.5 rounded-xl border border-[#C8B8AB] focus:outline-none focus:border-[#7B1131] text-sm text-[#3A1D1D] placeholder:text-[#8C7672] bg-white transition-colors"
            />

            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-7 py-3.5 rounded-xl bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-sm tracking-wide shrink-0 transition-all cursor-pointer shadow-xs disabled:opacity-50"
            >
              {status === 'loading' ? 'Joining...' : 'Join the Mailing List'}
            </button>
          </div>

          {/* Consent Checkbox */}
          <div className="flex items-start space-x-2.5 pt-1">
            <input
              type="checkbox"
              id="newsletter-consent"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-[#C8B8AB] text-[#7B1131] focus:ring-[#7B1131] accent-[#7B1131] cursor-pointer"
            />
            <label 
              htmlFor="newsletter-consent" 
              className="text-xs sm:text-[13px] text-[#55403D] leading-snug cursor-pointer select-none"
            >
              I’d like to receive SEYOL updates on resources, classes, services, products and upcoming launches by email. I agree to SEYOL’s{' '}
              <Link href="/privacy-policy" className="text-[#7B1131] underline hover:text-[#5A0C24]">
                Privacy Policy
              </Link>.
            </label>
          </div>

          {/* ReCAPTCHA / Legal Note matching attached image */}
          <p className="text-[11px] text-[#8C7672] leading-normal pt-1">
            This site is protected by reCAPTCHA and the Google{' '}
            <a 
              href="https://policies.google.com/privacy" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="underline text-[#8C7672] hover:text-[#3A1D1D]"
            >
              Privacy Policy
            </a>{' '}
            and{' '}
            <a 
              href="https://policies.google.com/terms" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="underline text-[#8C7672] hover:text-[#3A1D1D]"
            >
              Terms of Service
            </a>{' '}
            apply.
          </p>
        </form>

      </div>
    </section>
  );
}
