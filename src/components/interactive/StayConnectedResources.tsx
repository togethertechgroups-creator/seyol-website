'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, Check } from 'lucide-react';

export default function StayConnectedResources() {
  const [email, setEmail] = useState('');
  const [receiveUpdates, setReceiveUpdates] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMessage('Please enter your email address.');
      setStatus('error');
      return;
    }

    if (!agreePrivacy) {
      setErrorMessage('Please agree to SEYOL’s Privacy Policy to join the mailing list.');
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
          consent: agreePrivacy,
          marketingUpdates: receiveUpdates,
          source: 'seyol-careers',
        }),
      });

      if (!res.ok) {
        throw new Error('Subscription failed. Please try again.');
      }

      setStatus('success');
      setEmail('');
      setReceiveUpdates(false);
      setAgreePrivacy(false);
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.',
      );
    }
  };

  return (
    <section
      id="stay-connected"
      style={{ backgroundColor: '#7B1131' }}
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#7B1131] text-[#FAF6EE] border-t border-[#5A0C24]"
    >
      <div className="max-w-4xl mx-auto space-y-6 font-sans">
        {/* Heading & Subtitle */}
        <div className="space-y-2 text-left">
          <h2 className="font-heading text-xl sm:text-2xl md:text-[28px] font-extrabold text-white tracking-tight">
            Stay Connected with SEYOL
          </h2>
          <p className="text-sm sm:text-base text-[#EAD9DC] leading-relaxed">
            Be the first to hear about new resources, class launches, practical tips and updates from SEYOL.
          </p>
        </div>

        {/* Success Message */}
        {status === 'success' && (
          <div className="p-4 rounded-xl bg-white/10 border border-[#E8C574]/50 text-[#FAF6EE] text-sm flex items-center space-x-2.5">
            <Check className="w-5 h-5 text-[#E8C574] shrink-0" />
            <span>
              Thank you for subscribing! You are now subscribed to receive SEYOL updates, guides, and upcoming launches.
            </span>
          </div>
        )}

        {/* Error Message */}
        {status === 'error' && (
          <div className="p-4 rounded-xl bg-[#4A091C] border border-[#F2B8C6]/40 text-[#FFE5EC] text-xs flex items-center space-x-2.5">
            <AlertCircle className="w-4 h-4 text-[#F2B8C6] shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form following reference layout on Maroon background */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address"
              className="flex-1 px-5 py-3.5 rounded-xl border border-white/25 focus:outline-none focus:border-[#E8C574] text-sm text-[#3A1D1D] placeholder:text-[#8C7672] bg-white transition-colors"
            />

            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-7 py-3.5 rounded-xl bg-[#FAF6EE] hover:bg-white text-[#7B1131] font-heading font-bold text-sm tracking-wide shrink-0 transition-all cursor-pointer shadow-xs disabled:opacity-50"
            >
              {status === 'loading' ? 'Joining...' : 'Join the Mailing List'}
            </button>
          </div>

          {/* Two Split Checkboxes */}
          <div className="space-y-2.5 pt-1">
            <div className="flex items-start space-x-2.5">
              <input
                type="checkbox"
                id="careers-newsletter-updates"
                checked={receiveUpdates}
                onChange={(e) => setReceiveUpdates(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-white/40 bg-white text-[#7B1131] focus:ring-[#E8C574] accent-[#E8C574] cursor-pointer shrink-0"
              />
              <label
                htmlFor="careers-newsletter-updates"
                className="text-xs sm:text-[13px] text-[#EAD9DC] leading-snug cursor-pointer select-none"
              >
                I’d like to receive SEYOL updates on resources, classes, services, products and upcoming launches by email.
              </label>
            </div>

            <div className="flex items-start space-x-2.5">
              <input
                type="checkbox"
                id="careers-newsletter-privacy"
                checked={agreePrivacy}
                onChange={(e) => setAgreePrivacy(e.target.checked)}
                required
                className="w-4 h-4 mt-0.5 rounded border-white/40 bg-white text-[#7B1131] focus:ring-[#E8C574] accent-[#E8C574] cursor-pointer shrink-0"
              />
              <label
                htmlFor="careers-newsletter-privacy"
                className="text-xs sm:text-[13px] text-[#EAD9DC] leading-snug cursor-pointer select-none"
              >
                I agree to SEYOL’s{' '}
                <Link
                  href="/legal/privacy-policy"
                  className="text-[#FAF6EE] underline hover:text-white font-semibold"
                >
                  Privacy Policy
                </Link>
                .
              </label>
            </div>
          </div>

          {/* reCAPTCHA / Legal Note */}
          <p className="text-[11px] text-[#D9C4C5] leading-normal pt-1">
            This site is protected by reCAPTCHA and the Google{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#D9C4C5] hover:text-white"
            >
              Privacy Policy
            </a>{' '}
            and{' '}
            <a
              href="https://policies.google.com/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-[#D9C4C5] hover:text-white"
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
