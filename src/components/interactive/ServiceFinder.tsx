'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { useAdminData } from '../../context/AdminDataContext';
import { useCmsContent } from '../../context/CmsDynamicContext';
import { servicesData } from '../../data/services';
import { ServiceCard } from '../shared/ServiceCard';
import { Service } from '../../types';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';

export const ServiceFinder: React.FC = () => {
  const { services, servicesSettings } = useAdminData();
  const { servicesPopularWaysData } = useCmsContent();
  const { openEnquiry } = useQuickEnquiry();
  const allServices: Service[] = (services && services.length > 0) ? services : servicesData;

  const POPULAR_SLUGS = [
    'infant-massage-and-bath',
    'postpartum-massage-and-wrap',
    'mother-and-baby-combo-packages',
    'stay-in-confinement-nanny-support',
  ];

  // Resolve popular services, overriding with CMS Popular Ways data if edited
  const popularServices = POPULAR_SLUGS.map((slug) => {
    const base = allServices.find((s) => s.slug === slug) || servicesData.find((s) => s.slug === slug);
    if (!base) return null;
    const cmsItem = servicesPopularWaysData?.services?.find((s) => s.slug === slug || s.id === base.id);
    if (cmsItem) {
      return {
        ...base,
        title: cmsItem.title || base.title,
        summary: cmsItem.summary || base.summary,
        benefit: cmsItem.benefit || base.benefit,
        heroImage: cmsItem.image || base.heroImage,
        pricingGuide: cmsItem.priceDisplay || base.pricingGuide,
      } as Service;
    }
    return base;
  }).filter((s): s is Service => Boolean(s));

  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredServices = popularServices.filter((service) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return true;
    return (
      service.title.toLowerCase().includes(query) ||
      service.summary.toLowerCase().includes(query) ||
      service.benefit.toLowerCase().includes(query)
    );
  });

  const renderTitle = () => {
    const title = servicesPopularWaysData?.sectionTitle || servicesSettings?.sectionTitle || 'Popular Ways Families Begin';
    if (title.includes('Begin')) {
      const parts = title.split('Begin');
      return (
        <>
          {parts[0]}
          <span
            className="italic font-serif"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Begin
          </span>
          {parts.slice(1).join('Begin')}
        </>
      );
    }
    return title;
  };

  const sectionSubtitle = servicesPopularWaysData?.sectionSubtitle || servicesSettings?.sectionSubtitle || "Choose what feels right for you. We'll help you find the right care.";
  const searchPlaceholder = servicesPopularWaysData?.searchPlaceholder || servicesSettings?.searchPlaceholder || 'Search by need: massage, belly binding, nanny, doula...';

  return (
    <div className="w-full space-y-8 font-sans">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2.5">
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-semibold text-[#651F32] tracking-tight leading-[1.25]">
          {renderTitle()}
        </h2>
        <p className="text-xs sm:text-sm text-[#6E5652] leading-relaxed">
          {sectionSubtitle}
        </p>
      </div>

      {/* Search Bar Only (Filtered categories and stage filters removed per request) */}
      <div className="w-full max-w-3xl mx-auto">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-brown-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-14 py-3.5 rounded-2xl bg-white border border-cream-border text-sm text-brown focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon placeholder-brown-muted/70 shadow-warm-xs transition-all font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-brown-muted hover:text-maroon font-semibold cursor-pointer px-2.5 py-1 rounded-lg bg-cream hover:bg-cream-dark transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Services Display */}
      {filteredServices.length === 0 ? (
        <div className="py-16 text-center bg-cream-light rounded-2xl border border-cream-border space-y-3">
          <p className="text-sm text-brown-muted">
            No services matched &ldquo;{searchQuery}&rdquo;. Try searching for a broader term.
          </p>
          <button
            onClick={() => setSearchQuery('')}
            className="px-4 py-2 rounded-xl bg-maroon text-cream-light text-xs font-bold cursor-pointer"
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
};
