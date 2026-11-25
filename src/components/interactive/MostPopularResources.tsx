'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCmsContent } from '../../context/CmsDynamicContext';
import { 
  ArrowRight, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  ShieldCheck,
  Check,
  X
} from 'lucide-react';

export interface PopularResource {
  id: string;
  title: string;
  badge?: string;
  badgeType: 'maroon' | 'gold' | 'dark' | 'outline';
  category: string;
  description: string;
  price: string;
  originalPrice?: string;
  image: string;
  actionText: string;
  link: string;
  inclusions: string[];
  filterCategory: 'all' | 'most-downloaded' | 'parent-favourite' | 'bundles' | 'free';
}

const POPULAR_RESOURCES: PopularResource[] = [
  {
    id: 'free-new-parent-starter-pack',
    title: 'Free New Parent Starter Pack',
    badge: 'Most Downloaded',
    badgeType: 'maroon',
    category: 'Essential Free Toolkit',
    description: 'Essential printable checklists, logs, and meal guides to bring immediate clarity and calm to the early days with your baby.',
    price: 'FREE',
    originalPrice: '₹499',
    image: '/images/newborn-checklist.jpg',
    actionText: 'Download Free Pack',
    link: '#download-starter-pack',
    filterCategory: 'most-downloaded',
    inclusions: [
      'Hospital Bag & Ward Packing Checklist',
      'Newborn Feeding & Sleep Routine Log',
      'Bath Time Essentials Safety Checklist',
      'Confinement Meal Planner Template',
    ],
  },
  {
    id: 'newborn-care-starter-bundle',
    title: 'Newborn Care Starter Bundle',
    badge: 'Parent Favourite',
    badgeType: 'gold',
    category: 'Complete Care Handbook',
    description: 'A complete handbook and illustrated sheets covering gentle swaddling, cord care, diaper hygiene, and soothing techniques.',
    price: '₹399',
    originalPrice: '₹999',
    image: '/images/newborn-bundle.jpg',
    actionText: 'Explore Bundle',
    link: '/shop',
    filterCategory: 'parent-favourite',
    inclusions: [
      'Newborn Care Guide: The First 30 Days',
      'Diaper Changing & Cord Care Guide',
      'Safe Swaddling Step-by-Step Sheet',
      'Baby Cry & Soothing Techniques Chart',
    ],
  },
  {
    id: 'baby-massage-bath-bundle',
    title: 'Baby Massage & Bath Bundle',
    badge: 'Bestseller',
    badgeType: 'maroon',
    category: 'Traditional Touch Rituals',
    description: 'Step-by-step illustrated stroke sequences, safe oil formulations, temperature guides, and joyful bathing protocols passed down through generations.',
    price: '₹399',
    originalPrice: '₹999',
    image: '/images/baby-massage-bundle.jpg',
    actionText: 'Explore Bundle',
    link: '/shop',
    filterCategory: 'bundles',
    inclusions: [
      'Traditional Indian Baby Massage Guide',
      'Daily Baby Massage Routine Wall Chart',
      'Baby Massage Oils: What’s Safe Guide',
      'Safe Baby Bathing Step-by-Step Guide',
    ],
  },
  {
    id: 'birth-preparation-toolkit',
    title: 'Birth Preparation Toolkit',
    badge: 'Recommended',
    badgeType: 'dark',
    category: 'Labour Readiness & Partner Guide',
    description: 'Empower yourself and your birth partner. Demystify stages of labour, practice upright birthing positions, and master comforting acupressure points.',
    price: '₹449',
    originalPrice: '₹1,199',
    image: '/images/pregnancy-bundle.jpg',
    actionText: 'Explore Toolkit',
    link: '/shop',
    filterCategory: 'bundles',
    inclusions: [
      'Hospital Bag Checklist & Maternity Protocols',
      'Customizable Birth Plan Template',
      'Stages of Labour Explained Guide',
      'Birthing Positions Illustrated Sheet',
    ],
  },
  {
    id: 'postpartum-recovery-confinement-bundle',
    title: 'Postpartum Recovery & Confinement Bundle',
    badge: 'Comprehensive Guide',
    badgeType: 'maroon',
    category: 'Sacred 40-Day Restoration',
    description: 'The definitive handbook to maternal restoration. Week-by-week physiological recovery, traditional medicinal recipes, belly binding, and nourishing lactation diets.',
    price: '₹499',
    originalPrice: '₹1,299',
    image: '/images/preparing-postpartum.jpg',
    actionText: 'Explore Bundle',
    link: '/shop',
    filterCategory: 'bundles',
    inclusions: [
      'Day 1 to 40 Complete Physical Healing Timeline',
      '50 Traditional South Indian Pathiya Samayal Recipes',
      'Cotton Abdominal Belly Binding (Kattu) Guide',
      'Restorative Mother Postpartum eBook',
    ],
  },
  {
    id: 'baby-cry-soothing-techniques-chart',
    title: 'Baby Cry & Soothing Techniques Chart',
    badge: 'Quick Reference',
    badgeType: 'gold',
    category: 'Visual Cry Decoder',
    description: 'Instant visual reference identifying hunger, fatigue, and colic cues, along with gentle traditional swaddling, touch, and rocking routines.',
    price: 'FREE',
    originalPrice: '₹199',
    image: '/images/newborn-handling.jpg',
    actionText: 'Download Free Chart',
    link: '#download-cry-chart',
    filterCategory: 'free',
    inclusions: [
      'Hunger vs Fatigue vs Gas Visual Cue Matrix',
      'The 5S Infant Soothing Sequence',
      'South Indian Cloth Cradle Soothing Routine',
      'Gentle Burping & Rhythmic Touch Routine',
    ],
  },
];

const FILTERS = [
  { id: 'all', label: 'All Resources' },
  { id: 'most-downloaded', label: 'Most Downloaded' },
  { id: 'parent-favourite', label: 'Parent Favourites' },
  { id: 'bundles', label: 'Bundles & Toolkits' },
  { id: 'free', label: 'Free Downloads' },
];

export default function MostPopularResources() {
  const { resourcesMostPopularData } = useCmsContent();
  const title = resourcesMostPopularData?.sectionTitle || 'Most Popular Resources';
  const subtitle = resourcesMostPopularData?.sectionSubtitle || 'Explore our most-requested guides, evidence-informed birth blueprints, and comprehensive postpartum toolkits.';
  const resourceList = (resourcesMostPopularData?.resources && resourcesMostPopularData.resources.length > 0)
    ? resourcesMostPopularData.resources
    : POPULAR_RESOURCES;

  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [downloadModalItem, setDownloadModalItem] = useState<PopularResource | null>(null);
  const [downloadEmail, setDownloadEmail] = useState('');
  const [isDownloaded, setIsDownloaded] = useState(false);

  const filteredResources = resourceList.filter((res) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'most-downloaded') return res.badge === 'Most Downloaded' || res.filterCategory === 'most-downloaded';
    if (activeFilter === 'parent-favourite') return res.badge === 'Parent Favourite' || res.filterCategory === 'parent-favourite';
    if (activeFilter === 'bundles') return res.filterCategory === 'bundles';
    if (activeFilter === 'free') return res.price === 'FREE';
    return true;
  });

  const handleAction = (res: any) => {
    if (res.price === 'FREE' || res.actionText?.includes('Download')) {
      setDownloadModalItem(res);
      setIsDownloaded(false);
      setDownloadEmail('');
    } else {
      window.location.href = res.link;
    }
  };

  const handleDownloadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!downloadEmail) return;
    setIsDownloaded(true);
  };

  return (
    <section 
      id="most-popular-resources"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5]"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {title.includes('Resources') ? (
              <>
                {title.replace('Resources', '')}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Resources
                </span>
              </>
            ) : (
              title
            )}
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#7B1131] text-white shadow-xs'
                    : 'bg-white text-[#5C4541] hover:text-[#7B1131] border border-[#E0D4C7] hover:border-[#7B1131]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* 6 Resources Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {filteredResources.map((res) => (
            <article
              key={res.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#EAE1D5] hover:border-[#7B1131]/40 shadow-[0_4px_24px_rgba(58,29,29,0.05)] hover:shadow-[0_16px_36px_rgba(123,17,49,0.12)] transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              {/* Card Image Container */}
              <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-[#FAF6EE]">
                <Image
                  src={res.image}
                  alt={res.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-106 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />

                {/* Left Badge */}
                {res.badge && (
                  <div className="absolute top-3.5 left-3.5 z-10">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[10px] font-heading font-extrabold tracking-wider shadow-xs ${
                        res.badgeType === 'gold'
                          ? 'bg-[#C8A45D] text-[#3A1D1D]'
                          : res.badgeType === 'dark'
                          ? 'bg-[#3A1D1D] text-white'
                          : 'bg-[#7B1131] text-white'
                      }`}
                    >
                      {res.badge}
                    </span>
                  </div>
                )}

                {/* Right Price Pill */}
                <div className="absolute top-3.5 right-3.5 z-10">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-heading font-extrabold bg-white/95 text-[#7B1131] shadow-xs backdrop-blur-xs">
                    {res.price}
                    {res.originalPrice && res.price !== 'FREE' && (
                      <span className="ml-1 text-[10px] text-[#8C7672] line-through font-normal">
                        {res.originalPrice}
                      </span>
                    )}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#C8A45D] block">
                    {res.category}
                  </span>

                  <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug min-h-[50px] flex items-center">
                    {res.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#6E5652] leading-relaxed line-clamp-2">
                    {res.description}
                  </p>

                  {/* Inclusions Highlights */}
                  <ul className="space-y-1.5 text-xs text-[#3A1D1D] border-t border-[#EAE1D5]/70 pt-3 mt-2">
                    {res.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C8A45D] shrink-0 mt-0.5" />
                        <span className="leading-snug text-[#4A2626]">{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => handleAction(res)}
                    className="w-full py-3 px-4 rounded-xl bg-[#FAF6EE] group-hover:bg-[#7B1131] text-[#7B1131] group-hover:text-white font-heading font-bold text-xs tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 border border-[#EAE1D5] group-hover:border-[#7B1131] shadow-2xs cursor-pointer hover:scale-[1.01]"
                  >
                    <span>{res.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Instant Free Download Modal */}
      {downloadModalItem && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 border border-[#EAE1D5] shadow-2xl text-[#3A1D1D]">
            <button
              type="button"
              onClick={() => setDownloadModalItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#FAF6EE] text-[#8C7672] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!isDownloaded ? (
              <form onSubmit={handleDownloadSubmit} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B1131]">
                    Instant Free Delivery
                  </span>
                  <h3 className="font-heading text-xl font-extrabold text-[#3A1D1D]">
                    {downloadModalItem.title}
                  </h3>
                  <p className="text-xs text-[#6E5652] leading-relaxed">
                    Enter your email below to instantly receive the high-resolution printable guide and companion worksheets.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="text-xs font-semibold text-[#3A1D1D] block">
                    Email address
                  </label>
                  <input
                    type="email"
                    required
                    value={downloadEmail}
                    onChange={(e) => setDownloadEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full px-4 py-3 rounded-xl border border-[#E0D4C7] focus:outline-none focus:border-[#7B1131] text-xs text-[#3A1D1D] bg-[#FAF6EE]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-[#7B1131] hover:bg-[#5A0C24] text-white font-bold text-xs tracking-wider shadow-md hover:scale-[1.01] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-[#C8A45D]" />
                  <span>Send Me the Free Guide</span>
                </button>

                <p className="text-[10px] text-[#8C7672] text-center">
                  100% spam-free. We respect family privacy and confidentiality.
                </p>
              </form>
            ) : (
              <div className="text-center py-4 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#FAF0EB] text-[#7B1131] flex items-center justify-center mx-auto border border-[#EAC8D2]">
                  <Check className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-heading text-lg font-extrabold text-[#3A1D1D]">
                    Your Guide is on the Way!
                  </h4>
                  <p className="text-xs text-[#6E5652]">
                    We’ve sent <strong>{downloadModalItem.title}</strong> directly to{' '}
                    <span className="text-[#7B1131] font-semibold">{downloadEmail}</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDownloadModalItem(null)}
                  className="px-6 py-2.5 rounded-full bg-[#7B1131] text-white font-bold text-xs tracking-wider hover:bg-[#5A0C24] transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
