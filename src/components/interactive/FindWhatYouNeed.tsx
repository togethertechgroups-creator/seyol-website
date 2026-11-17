'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Search, 
  ExternalLink
} from 'lucide-react';

interface TopicDirectoryItem {
  id: string;
  name: string;
  shortDesc: string;
  services: { name: string; href: string }[];
  classes: { name: string; href: string }[];
  products?: { name: string; href: string }[];
  resources: { name: string; type?: string }[];
}

const TOPICS_DIRECTORY: TopicDirectoryItem[] = [
  {
    id: 'pregnancy-comfort',
    name: 'Pregnancy Comfort & Preparation',
    shortDesc: 'Ache relief, pelvic stability, partner touch and trimester wellness.',
    services: [
      { name: 'Prenatal Massage', href: '/services/prenatal-massage-therapy' },
      { name: 'Birth Doula Support', href: '/services/birth-doula-support' },
      { name: 'General Consultation', href: '/services/general-consultation' },
    ],
    classes: [
      { name: 'Prenatal Movement & Comfort Class', href: '/classes/prenatal-movement-and-pelvic-comfort' },
      { name: 'Pregnancy & Postpartum Nutrition Class', href: '/classes/pregnancy-to-postpartum-traditional-nourishment' },
    ],
    resources: [
      { name: 'Pregnancy Comfort & Movement Bundle' },
      { name: 'Prenatal Massage Safety Guide' },
      { name: 'Partner Massage Techniques for Pregnancy Discomfort' },
      { name: 'Pressure Points to Avoid During Pregnancy Chart' },
      { name: 'Pregnancy-Safe Exercise Guide by Trimester' },
      { name: 'Breathing & Relaxation Techniques for Birth' },
      { name: 'Birth Ball Exercises Guide' },
      { name: 'Pelvic Floor Exercise Routine' },
    ],
  },
  {
    id: 'birth-preparation',
    name: 'Birth Preparation',
    shortDesc: 'Labour mechanics, hospital packing, comfort measures and birth partner roles.',
    services: [
      { name: 'Birth Doula Support', href: '/services/birth-doula-support' },
      { name: 'General Consultation', href: '/services/general-consultation' },
    ],
    classes: [
      { name: 'Birth Preparation Class', href: '/classes/preparing-for-birth-with-seyol' },
    ],
    resources: [
      { name: 'Birth Preparation Toolkit' },
      { name: 'Hospital Bag Checklist' },
      { name: 'Birth Plan Template' },
      { name: 'Stages of Labour Explained Guide' },
      { name: 'Birthing Positions Illustrated Sheet' },
      { name: 'Partner’s Guide to Labour Support' },
      { name: 'Acupressure Points for Labour Comfort Chart' },
    ],
  },
  {
    id: 'newborn-care',
    name: 'Newborn Care',
    shortDesc: 'Infant handling, cord healing, soothing, sleep logs and nursery safety.',
    services: [
      { name: 'SEYOL Signature Infant Massage & Bath', href: '/services/infant-massage-and-bath' },
      { name: 'Hourly Newborn Support', href: '/services/hourly-newborn-support' },
      { name: 'Stay-In Confinement Nanny Support', href: '/services/stay-in-confinement-nanny' },
      { name: 'Mother & Baby Combo Packages', href: '/services/mother-and-baby-combo-packages' },
    ],
    classes: [
      { name: 'Newborn Care Class for New Parents', href: '/classes/newborn-care-essentials-for-modern-parents' },
      { name: 'Family & Helper Newborn Care Class', href: '/classes/partner-and-family-preparation-for-baby' },
    ],
    products: [
      { name: 'Tummy Comfort Roll-On', href: '/shop/tummy-comfort' },
      { name: 'Traditional Sambirani Care Set', href: '/shop/sambirani-set' },
      { name: 'Ayurvedic Baby Kajal', href: '/shop/baby-kajal' },
    ],
    resources: [
      { name: 'Newborn Care Starter Bundle' },
      { name: 'Newborn Care Guide: The First 30 Days' },
      { name: 'Diaper Changing & Umbilical Cord Care Guide' },
      { name: 'Safe Swaddling Step-by-Step Sheet' },
      { name: 'Baby Cry & Soothing Techniques Chart' },
      { name: 'Newborn Feeding & Sleep Log' },
    ],
  },
  {
    id: 'breastfeeding-feeding',
    name: 'Breastfeeding & Feeding',
    shortDesc: 'Deep latch techniques, milk supply, sterilisation protocols and pumping care.',
    services: [
      { name: 'Lactation & Feeding Support', href: '/services/lactation-and-feeding-support' },
      { name: 'Hourly Newborn Support', href: '/services/hourly-newborn-support' },
      { name: 'Stay-In Confinement Nanny Support', href: '/services/stay-in-confinement-nanny' },
    ],
    classes: [
      { name: 'Breastfeeding & Bottle Feeding Class', href: '/classes/breastfeeding-and-bottle-feeding-basics' },
    ],
    resources: [
      { name: 'Breastfeeding & Bottle Feeding Bundle' },
      { name: 'Latching Techniques Illustrated Guide' },
      { name: 'Breastfeeding Positions Poster' },
      { name: 'Bottle Feeding & Sterilisation Checklist' },
      { name: 'Pumping & Milk Storage Guide' },
      { name: 'Breastfeeding Troubleshooting Guide' },
    ],
  },
  {
    id: 'baby-massage-bath',
    name: 'Baby Massage & Bath',
    shortDesc: 'Traditional leg-stretching bath, herbal oils, colic comfort and dry warming.',
    services: [
      { name: 'SEYOL Signature Infant Massage & Bath', href: '/services/infant-massage-and-bath' },
      { name: 'Mother & Baby Combo Packages', href: '/services/mother-and-baby-combo-packages' },
    ],
    classes: [
      { name: 'Traditional Baby Massage & Bath Class', href: '/classes/traditional-baby-massage-and-bath-workshop' },
      { name: 'Family & Helper Newborn Care Class', href: '/classes/partner-and-family-preparation-for-baby' },
    ],
    products: [
      { name: 'Soothing Baby Massage Oil', href: '/shop/baby-massage' },
      { name: 'Nourishing Baby Massage Oil', href: '/shop/baby-massage' },
      { name: 'Gentle Baby Bath Powder', href: '/shop/bath-time' },
      { name: 'Tummy Comfort Roll-On', href: '/shop/tummy-comfort' },
      { name: 'Traditional Sambirani Care Set', href: '/shop/sambirani-set' },
      { name: 'Baby Massage & Tummy Care Essentials Bundle', href: '/shop/baby-bundles' },
    ],
    resources: [
      { name: 'Baby Massage & Bath Bundle' },
      { name: 'Traditional Indian Baby Massage Step-by-Step Guide' },
      { name: 'Daily Baby Massage Routine Chart' },
      { name: 'Baby Massage Oils: What’s Safe for Baby Guide' },
      { name: 'Safe Baby Bathing Step-by-Step Guide' },
      { name: 'Water Temperature & Bath Safety Quick Reference' },
      { name: 'Bath Time Essentials Checklist' },
    ],
  },
  {
    id: 'postpartum-confinement',
    name: 'Postpartum & Confinement',
    shortDesc: 'Siddha belly binding, herbal kizhi, prasava legiyam and traditional healing menus.',
    services: [
      { name: 'Postpartum Massage & Wrap', href: '/services/postpartum-massage-and-wrap' },
      { name: 'Stay-In Confinement Nanny Support', href: '/services/stay-in-confinement-nanny' },
      { name: 'Mother & Baby Combo Packages', href: '/services/mother-and-baby-combo-packages' },
      { name: 'Lactation & Feeding Support', href: '/services/lactation-and-feeding-support' },
      { name: 'Confinement Food', href: '/services/confinement-food' },
      { name: 'General Consultation', href: '/services/general-consultation' },
    ],
    classes: [
      { name: 'Postpartum & Confinement Preparation Class', href: '/classes/postpartum-and-confinement-preparation' },
      { name: 'Pregnancy & Postpartum Nutrition Class', href: '/classes/pregnancy-to-postpartum-traditional-nourishment' },
    ],
    products: [
      { name: 'Traditional Prasava Legiyam', href: '/shop/mom-self-care' },
      { name: 'Restorative Mother Massage Oil', href: '/shop/mom-self-care' },
      { name: 'Rejuvenating Herbal Bath Sachet', href: '/shop/bath-time' },
      { name: 'Traditional Sambirani Care Set', href: '/shop/sambirani-set' },
      { name: 'Mother’s Postpartum Comfort Bundle', href: '/shop/postpartum-care' },
      { name: 'Mother & Baby Complete Care Bundle', href: '/shop/care-bundles' },
    ],
    resources: [
      { name: 'Postpartum Recovery & Confinement Bundle' },
      { name: 'Postpartum Recovery Timeline' },
      { name: 'Benefits of Postpartum Massage e-Booklet' },
      { name: 'Self-Massage Techniques for Back, Neck & Shoulders' },
      { name: 'Abdominal Binding Guide' },
      { name: 'Confinement Meal Planner' },
      { name: 'Traditional Confinement Recipes e-Book' },
      { name: 'Foods to Eat & Avoid During Confinement Chart' },
      { name: 'Nutrition Guide for Breastfeeding Mothers' },
    ],
  },
];

interface FindWhatYouNeedProps {
  onSelectResource?: (title: string) => void;
}

export default function FindWhatYouNeed({ onSelectResource }: FindWhatYouNeedProps) {
  const [activeTopicId, setActiveTopicId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredTopics = TOPICS_DIRECTORY.filter((topic) => {
    if (activeTopicId !== 'all' && topic.id !== activeTopicId) {
      return false;
    }
    if (!searchQuery.trim()) return true;

    const query = searchQuery.toLowerCase();
    const matchName = topic.name.toLowerCase().includes(query);
    const matchDesc = topic.shortDesc.toLowerCase().includes(query);
    const matchServices = topic.services.some((s) => s.name.toLowerCase().includes(query));
    const matchClasses = topic.classes.some((c) => c.name.toLowerCase().includes(query));
    const matchProducts = topic.products?.some((p) => p.name.toLowerCase().includes(query));
    const matchResources = topic.resources.some((r) => r.name.toLowerCase().includes(query));

    return matchName || matchDesc || matchServices || matchClasses || matchProducts || matchResources;
  });

  return (
    <section id="find-what-you-need" className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-cream border-b border-[#EAE1D5]">
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            Find What You{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Need
            </span>
          </h2>
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
            Search or explore our connected maternal care directory across Services, Hands-On Classes, Herbal Products and Downloadable Learning Resources.
          </p>
        </div>

        {/* Real-time Search Input */}
        <div className="max-w-xl mx-auto">
          <div className="relative">
            <Search className="w-5 h-5 text-[#8C7672] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, e.g. birth plan, leg bath, confinement meals, swaddling..."
              className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] shadow-xs placeholder-[#9C8A87]"
            />
          </div>
        </div>

        {/* Category Tabs (Chips) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTopicId('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeTopicId === 'all'
                ? 'bg-[#7B1131] text-white shadow-xs scale-105'
                : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
            }`}
          >
            All 6 Topics
          </button>

          {TOPICS_DIRECTORY.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setActiveTopicId(topic.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                activeTopicId === topic.id
                  ? 'bg-[#7B1131] text-white shadow-xs scale-105'
                  : 'bg-white text-[#3A1D1D] border border-[#EAE1D5] hover:border-[#7B1131]/50'
              }`}
            >
              {topic.name}
            </button>
          ))}
        </div>

        {/* Topic Directory Cards Grid */}
        <div className="space-y-6 sm:space-y-8">
          {filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border-2 border-[#EAE1D5] shadow-warm-sm space-y-6"
            >
              {/* Topic Header */}
              <div className="pb-4 border-b border-[#EAE1D5]">
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#3A1D1D]">
                  {topic.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#6E5652] mt-0.5">
                  {topic.shortDesc}
                </p>
              </div>

              {/* 4 Pillars Breakdown (Services, Classes, Products, Resources) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                
                {/* 1. Services */}
                <div className="flex flex-col justify-start space-y-3.5 bg-[#FAF6EE] p-5 sm:p-6 pb-7 rounded-2xl border border-[#EAE1D5] shadow-xs">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#7B1131] pb-1 border-b border-[#EAE1D5]/70">
                    Services
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#3A1D1D]">
                    {topic.services.map((srv, i) => (
                      <li key={i}>
                        <Link
                          href={srv.href}
                          className="hover:text-[#7B1131] hover:underline flex items-start space-x-1.5 transition-colors group"
                        >
                          <span className="text-[#C8A45D] font-bold">•</span>
                          <span className="leading-snug">{srv.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 2. Classes */}
                <div className="flex flex-col justify-start space-y-3.5 bg-[#FAF6EE] p-5 sm:p-6 pb-7 rounded-2xl border border-[#EAE1D5] shadow-xs">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#7B1131] pb-1 border-b border-[#EAE1D5]/70">
                    Classes
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#3A1D1D]">
                    {topic.classes.map((cls, i) => (
                      <li key={i}>
                        <Link
                          href={cls.href}
                          className="hover:text-[#7B1131] hover:underline flex items-start space-x-1.5 transition-colors group"
                        >
                          <span className="text-[#C8A45D] font-bold">•</span>
                          <span className="leading-snug">{cls.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 3. Products */}
                <div className="flex flex-col justify-start space-y-3.5 bg-[#FAF6EE] p-5 sm:p-6 pb-7 rounded-2xl border border-[#EAE1D5] shadow-xs">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#7B1131] pb-1 border-b border-[#EAE1D5]/70">
                    Products
                  </div>
                  {topic.products && topic.products.length > 0 ? (
                    <ul className="space-y-2.5 text-xs text-[#3A1D1D]">
                      {topic.products.map((prd, i) => (
                        <li key={i}>
                          <Link
                            href={prd.href}
                            className="hover:text-[#7B1131] hover:underline flex items-start space-x-1.5 transition-colors group"
                          >
                            <span className="text-[#C8A45D] font-bold">•</span>
                            <span className="leading-snug">{prd.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[11px] text-[#8C7672] italic leading-snug">
                      Focuses on direct bedside support and movement instruction.
                    </p>
                  )}
                </div>

                {/* 4. Resources */}
                <div className="flex flex-col justify-start space-y-3.5 bg-[#FAF6EE] p-5 sm:p-6 pb-7 rounded-2xl border border-[#EAE1D5] shadow-xs">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#7B1131] pb-1 border-b border-[#EAE1D5]/70">
                    Resources
                  </div>
                  <ul className="space-y-2.5 text-xs text-[#3A1D1D]">
                    {topic.resources.map((res, i) => (
                      <li key={i}>
                        <button
                          type="button"
                          onClick={() => onSelectResource?.(res.name)}
                          className="hover:text-[#7B1131] text-left flex items-start space-x-1.5 transition-colors cursor-pointer group"
                        >
                          <span className="text-[#C8A45D] font-bold">•</span>
                          <span className="leading-snug">{res.name}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
