'use client';

import React from 'react';
import Image from 'next/image';
import './WhatSEYOLLooksFor.css';

export default function WhatSEYOLLooksFor() {
  return (
    <section className="seyol-looks-for-section" id="what-seyol-looks-for">
      <div className="seyol-looks-for-container">
        <div className="seyol-looks-for-grid">
          
          {/* Left Column: Heading & Expectation-Setting Copy */}
          <div className="space-y-6">
            <h2 className="seyol-looks-for-heading font-heading">
              What SEYOL{' '}
              <span
                className="italic font-serif"
                style={{ fontFamily: "'Times New Roman', Times, serif" }}
              >
                Looks For
              </span>
            </h2>

            <div className="seyol-looks-for-text">
              <p>
                At SEYOL, we look beyond training and experience. We look for caregivers who are dependable, respectful and genuinely committed to supporting mothers, newborns and families during an important stage of their lives.
              </p>

              <p>
                Practical care skills matter, but so do attitude and professionalism. We value applicants who communicate clearly, respect family privacy and boundaries, take responsibility for their work and remain open to learning, guidance and feedback as they grow in their role.
              </p>
            </div>
          </div>

          {/* Right Column: Visual Photo Card with Twin Background Curved Arcs */}
          <div className="seyol-looks-for-visual">
            {/* Background Twin Concentric Graphic Arcs (Faithful to Reference Image) */}
            <svg
              className="seyol-arcs-svg"
              viewBox="0 0 700 550"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              {/* Outer Arc Band (starts further left, curves wider) */}
              <path
                d="M 300 -20 L 300 260 A 220 220 0 0 0 520 480 L 750 480"
                stroke="#E7D8C8"
                strokeWidth="28"
                strokeLinecap="square"
              />
              {/* Inner Arc Band (concentric) */}
              <path
                d="M 360 -20 L 360 260 A 160 160 0 0 0 520 420 L 750 420"
                stroke="#E7D8C8"
                strokeWidth="28"
                strokeLinecap="square"
              />
            </svg>

            {/* Photo Card */}
            <div className="seyol-photo-wrapper">
              <Image
                src="/images/seyol-join-team.jpg"
                alt="SEYOL Caregiver and Mother"
                fill
                sizes="(max-width: 768px) 100vw, 520px"
                className="object-cover"
                priority
              />
            </div>
          </div>

        </div>

        {/* Subtle Bottom Separation Line with Accent Circle */}
        <div className="seyol-looks-for-footer-divider">
          <span className="seyol-accent-circle" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
