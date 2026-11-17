'use client';

import React from 'react';
import { TestimonialCarousel } from '../shared/TestimonialCarousel';

export const WhyFamiliesTrustSeyol: React.FC = () => {
  return (
    <TestimonialCarousel
      id="why-families-trust-seyol"
      heading={
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
          Why Families Trust{' '}
          <span
            className="italic font-serif text-[#7B1131]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            with SEYOL
          </span>
        </h2>
      }
      subtitle="Real experiences from families who have welcomed SEYOL into their motherhood and parenting journey."
    />
  );
};

export default WhyFamiliesTrustSeyol;
