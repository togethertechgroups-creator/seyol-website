'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  CANONICAL_RESOURCE_BUNDLES,
  INDIVIDUAL_DIGITAL_RESOURCES,
  formatSgdPrice,
} from '../../data/resourcesCatalog';
import { useCart } from '../../context/CartContext';

interface SearchResultCard {
  id: string;
  kind: 'Service' | 'Class' | 'Product' | 'Bundle' | 'Digital Resource';
  title: string;
  subtitle: string;
  topics: string;
  href?: string;
  priceLabel?: string;
  numericPrice?: number;
  image?: string;
}

const DIRECTORY_ITEMS: SearchResultCard[] = [
  // Services
  {
    id: 'dir-srv-preconception',
    kind: 'Service',
    title: 'Preconception Support',
    subtitle: 'Personalised guidance covering nutrition, lifestyle and readiness before conception.',
    topics: 'pregnancy preparation fertility preconception cycle',
    href: '/services/preconception-support',
  },
  {
    id: 'dir-srv-prenatal',
    kind: 'Service',
    title: 'Prenatal Massage',
    subtitle: 'Soothing pregnancy massage to ease tension and support everyday comfort.',
    topics: 'prenatal massage pregnancy comfort pain relief trimester',
    href: '/services/prenatal-massage-therapy',
  },
  {
    id: 'dir-srv-doula',
    kind: 'Service',
    title: 'Birth Doula Support',
    subtitle: 'Personalised support before, during and after birth including comfort measures.',
    topics: 'birth preparation labour doula hospital support partner',
    href: '/services/birth-doula-support',
  },
  {
    id: 'dir-srv-postpartum',
    kind: 'Service',
    title: 'Postpartum Massage & Wrap',
    subtitle: 'Traditional postpartum massage and abdominal wrapping adapted for modern mothers.',
    topics: 'postpartum confinement massage belly binding wrap recovery',
    href: '/services/postpartum-massage-and-wrap',
  },
  {
    id: 'dir-srv-infant',
    kind: 'Service',
    title: 'Signature Infant Massage & Bath',
    subtitle: 'Traditional Indian baby massage and warm bathing in the comfort of home.',
    topics: 'baby bath infant massage newborn care colic traditional',
    href: '/services/infant-massage-and-bath',
  },
  {
    id: 'dir-srv-combo',
    kind: 'Service',
    title: 'Mother & Baby Combo Packages',
    subtitle: 'Combined in-home postpartum massage and infant massage and bath sessions.',
    topics: 'mother baby combo postpartum recovery newborn care baby bath',
    href: '/services/mother-and-baby-combo-packages',
  },
  {
    id: 'dir-srv-nanny',
    kind: 'Service',
    title: 'Stay-In Confinement Nanny Support',
    subtitle: 'Experienced live-in caregiver support for mother, baby and confinement meals.',
    topics: 'confinement nanny live-in postpartum newborn feeding meals',
    href: '/services/stay-in-confinement-nanny-support',
  },
  {
    id: 'dir-srv-hourly',
    kind: 'Service',
    title: 'Hourly Newborn Support',
    subtitle: 'Flexible in-home baby care from birth up to 12 months.',
    topics: 'newborn care hourly support respite baby sleep soothing',
    href: '/services/hourly-newborn-support',
  },
  {
    id: 'dir-srv-lactation',
    kind: 'Service',
    title: 'Lactation & Feeding Support',
    subtitle: 'Certified breastfeeding and bottle-feeding guidance in person or virtually.',
    topics: 'breastfeeding lactation latch milk supply pumping bottle feeding',
    href: '/services/lactation-and-breastfeeding-support',
  },
  {
    id: 'dir-srv-consultation',
    kind: 'Service',
    title: 'General Consultation',
    subtitle: 'Dedicated one-to-one guidance across every stage of motherhood and baby care.',
    topics: 'consultation pregnancy birth preparation postpartum newborn care',
    href: '/services/holistic-care-guidance-consultation',
  },

  // Classes
  {
    id: 'dir-cls-prenatal-movement',
    kind: 'Class',
    title: 'Prenatal Movement & Comfort Class',
    subtitle: 'Prenatal yoga, safe exercises, breathing and birth-ball comfort techniques.',
    topics: 'prenatal massage pregnancy comfort exercise breathing pelvic floor',
    href: '/classes/prenatal-movement-and-pelvic-comfort',
  },
  {
    id: 'dir-cls-birth-prep',
    kind: 'Class',
    title: 'Birth Preparation Class',
    subtitle: 'Labour stages, comfort techniques, hospital prep and partner support.',
    topics: 'birth preparation labour delivery hospital bag partner',
    href: '/classes/preparing-for-birth-with-seyol',
  },
  {
    id: 'dir-cls-newborn-care',
    kind: 'Class',
    title: 'Newborn Care Class for New Parents',
    subtitle: 'Practical class covering soothing, swaddling, bathing and diapering routines.',
    topics: 'newborn care baby bath swaddling diapering soothing sleep',
    href: '/classes/newborn-care-essentials-for-modern-parents',
  },
  {
    id: 'dir-cls-baby-massage',
    kind: 'Class',
    title: 'Traditional Baby Massage & Bath Class',
    subtitle: 'Hands-on training covering baby massage and safe bathing techniques.',
    topics: 'baby bath baby massage traditional bathing oil leg bath',
    href: '/classes/traditional-baby-massage-and-bath-workshop',
  },
  {
    id: 'dir-cls-breastfeeding',
    kind: 'Class',
    title: 'Breastfeeding & Bottle Feeding Class',
    subtitle: 'Latching techniques, feeding positions, bottle types and sterilisation.',
    topics: 'breastfeeding bottle feeding lactation latch sterilisation pumping',
    href: '/classes/breastfeeding-and-bottle-feeding-basics',
  },
  {
    id: 'dir-cls-postpartum',
    kind: 'Class',
    title: 'Postpartum & Confinement Preparation Class',
    subtitle: 'Preparing for confinement routines, maternal recovery, nutrition and rest.',
    topics: 'postpartum confinement nutrition recovery mother care',
    href: '/classes/postpartum-and-confinement-preparation',
  },
  {
    id: 'dir-cls-nutrition',
    kind: 'Class',
    title: 'Pregnancy & Postpartum Nutrition Class',
    subtitle: 'Balanced meals, traditional ingredients and food planning for recovery.',
    topics: 'nutrition pregnancy postpartum confinement meals lactation diet',
    href: '/classes/pregnancy-to-postpartum-traditional-nourishment',
  },
  {
    id: 'dir-cls-family',
    kind: 'Class',
    title: 'Family & Helper Newborn Care Class',
    subtitle: 'Safe newborn handling, swaddling, burping and soothing for helpers & family.',
    topics: 'newborn care family helper swaddling burping soothing',
    href: '/classes/partner-and-family-preparation-for-baby',
  },

  // Products
  {
    id: 'dir-prd-soothing-oil',
    kind: 'Product',
    title: 'Soothing Baby Massage Oil',
    subtitle: 'Gentle coconut-based massage oil for everyday baby massage and skin nourishment.',
    topics: 'baby massage oil skin newborn care',
    href: '/products/soothing-baby-massage-oil',
  },
  {
    id: 'dir-prd-nourishing-oil',
    kind: 'Product',
    title: 'Nourishing Baby Massage Oil',
    subtitle: 'Almond-based massage oil for a richer everyday baby massage routine.',
    topics: 'baby massage oil almond newborn care',
    href: '/products/nourishing-baby-massage-oil-traditional-herbal',
  },
  {
    id: 'dir-prd-bath-powder',
    kind: 'Product',
    title: 'Gentle Baby Bath Powder',
    subtitle: 'Traditional herbal bath powder for gentle cleansing during baby bath time.',
    topics: 'baby bath nalangu maavu herbal bathing newborn care',
    href: '/products/gentle-baby-bath-powder-nalangu-maavu',
  },
  {
    id: 'dir-prd-tummy-rollon',
    kind: 'Product',
    title: 'Tummy Comfort Roll-On',
    subtitle: 'Easy-to-use tummy roll-on to support infant colic relief and digestion.',
    topics: 'colic tummy relief newborn care soothing digestion gas',
    href: '/products/colic-relief-tummy-roll-on',
  },
  {
    id: 'dir-prd-mother-oil',
    kind: 'Product',
    title: 'Restorative Mother Massage Oil',
    subtitle: 'Traditional postpartum massage oil for maternal recovery and comfort.',
    topics: 'postpartum massage mother care recovery confinement',
    href: '/products/restorative-mother-postpartum-massage-oil',
  },
  {
    id: 'dir-prd-bath-sachet',
    kind: 'Product',
    title: 'Rejuvenating Herbal Bath Sachet',
    subtitle: 'Warming herbal bath sachets for traditional postpartum bathing rituals.',
    topics: 'postpartum herbal bath confinement vethu kuli recovery',
    href: '/products/warming-mother-herbal-bath-sachet-vethu-kuli',
  },

  // Resource Bundles & Individual Digital Resources
  ...CANONICAL_RESOURCE_BUNDLES.map((bdl) => ({
    id: `dir-${bdl.id}`,
    kind: 'Bundle' as const,
    title: bdl.title,
    subtitle: bdl.description,
    topics: `${bdl.title} ${bdl.description} ${bdl.includedTitles.join(' ')}`,
    href: '#resource-bundles',
    priceLabel: formatSgdPrice(bdl.price),
    numericPrice: bdl.price,
    image: bdl.image,
  })),
  ...INDIVIDUAL_DIGITAL_RESOURCES.map((res) => ({
    id: `dir-${res.id}`,
    kind: 'Digital Resource' as const,
    title: res.title,
    subtitle: res.description,
    topics: `${res.title} ${res.description} ${res.stageIds.join(' ')}`,
    href: '#shop-digital-resources',
    priceLabel: formatSgdPrice(res.price),
    numericPrice: res.price,
    image: res.image,
  })),
];

export default function FindWhatYouNeed() {
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart } = useCart();

  const matchingCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      // Show compact curated sample across categories before filtering, or all? Keep manageable 12 cards by default, full matches on search!
      return DIRECTORY_ITEMS.slice(0, 12);
    }
    const terms = q.split(/\s+/).filter(Boolean);
    return DIRECTORY_ITEMS.filter((item) => {
      const haystack = `${item.title} ${item.subtitle} ${item.topics} ${item.kind}`.toLowerCase();
      return terms.every((t) => haystack.includes(t));
    });
  }, [searchQuery]);

  const handleCardAction = (item: SearchResultCard) => {
    if (item.kind === 'Digital Resource' || item.kind === 'Bundle') {
      const cleanId = item.id.replace(/^dir-/, '');
      addToCart({
        id: cleanId,
        title: item.title,
        price: item.numericPrice ?? 0,
        currency: 'SGD',
        volumeOrType: item.kind === 'Bundle' ? 'Digital Bundle' : 'Digital PDF Resource',
        image: item.image || '/images/newborn-checklist.jpg',
        isDigital: true,
      });
    }
  };

  return (
    <section
      id="find-what-you-need"
      style={{ backgroundColor: '#EEDDE2' }}
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#EEDDE2] border-y border-[#E2CCD3] scroll-mt-20"
    >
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
          <p className="font-sans text-xs sm:text-sm md:text-base text-[#55403D] max-w-2xl mx-auto leading-relaxed">
            Explore any topic and discover relevant services, classes, products and learning resources to support you and your baby.
          </p>
        </div>

        {/* Search Input */}
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <Search className="w-5 h-5 text-[#8C7672] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, e.g. prenatal massage, birth preparation, breastfeeding, baby bath…"
              className="w-full pl-11 pr-10 py-3.5 rounded-full bg-white border border-[#D5C7B8] focus:border-[#7B1131] focus:ring-2 focus:ring-[#7B1131]/20 outline-none text-xs sm:text-sm text-[#3A1D1D] shadow-xs placeholder-[#9C8A87]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C7672] hover:text-[#3A1D1D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Result Cards Grid (No topic headings, no descriptions above, no "All 6 Topics" pill) */}
        {matchingCards.length === 0 ? (
          <div className="max-w-xl mx-auto bg-white rounded-3xl p-8 text-center border border-[#EAE1D5] space-y-2">
            <p className="font-heading font-bold text-base text-[#3A1D1D]">
              No matching results found
            </p>
            <p className="text-xs text-[#6E5652]">
              Try searching for terms such as prenatal massage, birth preparation, breastfeeding, baby bath, or postpartum.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {matchingCards.map((item) => {
              const isResourceOrBundle =
                item.kind === 'Digital Resource' || item.kind === 'Bundle';

              if (isResourceOrBundle) {
                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-[#EAE1D5] hover:border-[#7B1131]/50 p-5 shadow-warm-sm hover:shadow-warm-md transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B1131]">
                        {item.kind}
                      </span>
                      <h3 className="font-heading font-bold text-base text-[#3A1D1D] leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#6E5652] leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#EAE1D5]/70 flex items-center justify-between gap-2">
                      <span className="font-heading font-extrabold text-sm text-[#7B1131]">
                        {item.priceLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCardAction(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7B1131] hover:text-[#5A0C24] cursor-pointer"
                      >
                        <span>Add to Cart</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href || '/resources'}
                  className="group bg-white rounded-2xl border border-[#EAE1D5] hover:border-[#7B1131]/50 p-5 shadow-warm-sm hover:shadow-warm-md transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B1131]">
                      {item.kind}
                    </span>
                    <h3 className="font-heading font-bold text-base text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#6E5652] leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EAE1D5]/70 flex items-center justify-between text-xs font-bold text-[#7B1131]">
                    <span>Explore {item.kind}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
