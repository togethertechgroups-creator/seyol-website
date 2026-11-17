'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import './FindProductsForYourStage.css';

interface StageItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  objectPosition?: string;
  products: string[];
  categoryTarget?: string;
}

const stages: StageItem[] = [
  {
    id: 'pregnancy-prep',
    number: '01',
    title: 'Pregnancy & Preparing for Baby',
    subtitle: 'Nurture your body through pregnancy and thoughtfully prepare your home and nursery.',
    image: '/assets4/stage-pregnancy.jpg',
    objectPosition: 'center 20%',
    products: [
      'Mother & Baby Complete Care Bundle',
      'Baby Massage & Tummy Care Essentials Bundle',
      'Mother’s Postpartum Comfort Bundle',
    ],
    categoryTarget: 'bundles',
  },
  {
    id: 'newborn-baby-care',
    number: '02',
    title: 'Newborn & Baby Care',
    subtitle: 'Pure, edible-grade botanicals and traditional bath rituals for your baby’s delicate care.',
    image: '/assets4/stage-baby-care.png',
    objectPosition: 'center 40%',
    products: [
      'Soothing Baby Massage Oil',
      'Nourishing Baby Massage Oil',
      'Gentle Baby Bath Powder',
      'Tummy Comfort Roll-On',
      'Ayurvedic Baby Kajal',
      'Traditional Sambirani Care Set',
      'Baby Massage & Tummy Care Essentials Bundle',
    ],
    categoryTarget: 'baby-massage',
  },
  {
    id: 'postpartum-recovery',
    number: '03',
    title: 'Postpartum Recovery',
    subtitle: 'Sacred confinement healing therapies, warming baths, and restorative tonics for new mothers.',
    image: '/assets4/stage-postpartum.jpg',
    objectPosition: 'center 35%',
    products: [
      'Traditional Prasava Legiyam',
      'Restorative Mother Massage Oil',
      'Rejuvenating Herbal Bath Sachet',
      'Traditional Sambirani Care Set',
      'Mother’s Postpartum Comfort Bundle',
    ],
    categoryTarget: 'mother-postpartum',
  },
];

const productLinkMap: Record<string, string> = {
  'Soothing Baby Massage Oil': '/products/soothing-baby-massage-oil',
  'Nourishing Baby Massage Oil': '/products/nourishing-baby-massage-oil-traditional-herbal',
  'Gentle Baby Bath Powder': '/products/gentle-baby-bath-powder-nalangu-maavu',
  'Tummy Comfort Roll-On': '/products/colic-relief-tummy-roll-on',
  'Restorative Mother Massage Oil': '/products/restorative-mother-postpartum-massage-oil',
  'Rejuvenating Herbal Bath Sachet': '/products/warming-mother-herbal-bath-sachet-vethu-kuli',
};

interface FindProductsForYourStageProps {
  onSelectCategory?: (category: string) => void;
}

export default function FindProductsForYourStage({ onSelectCategory }: FindProductsForYourStageProps) {
  const [activeStage, setActiveStage] = useState('all');

  const visibleStages =
    activeStage === 'all'
      ? stages
      : stages.filter((stage) => stage.id === activeStage);

  const handleStageExplore = (stage: StageItem) => {
    if (onSelectCategory && stage.categoryTarget) {
      onSelectCategory(stage.categoryTarget);
      const catalogEl = document.getElementById('products-catalog');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    const catalogEl = document.getElementById('products-catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = `/products#products-catalog`;
    }
  };

  return (
    <section className="stage-section" aria-label="Find Products for Your Stage">
      <div className="stage-container">
        <div className="stage-heading">
          <h2>
            Find Products for Your{' '}
            <span
              className="italic font-serif text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Stage
            </span>
          </h2>

          <p>
            Every journey is different. Find thoughtful essentials
            for the stage of life you are in right now.
          </p>
        </div>

        <div className="stage-filters" aria-label="Filter by life stage">
          <button
            type="button"
            className={activeStage === 'all' ? 'active' : ''}
            onClick={() => setActiveStage('all')}
          >
            All Stages
          </button>

          {stages.map((stage) => (
            <button
              type="button"
              key={stage.id}
              className={activeStage === stage.id ? 'active' : ''}
              onClick={() => setActiveStage(stage.id)}
            >
              {stage.title}
            </button>
          ))}
        </div>

        <div className="stage-grid">
          {visibleStages.map((stage) => (
            <article className="stage-card" key={stage.id}>
              <div className="stage-image-wrap">
                <img
                  src={stage.image}
                  alt={`${stage.title} care`}
                  loading="lazy"
                  style={{ objectPosition: stage.objectPosition || 'center' }}
                />
                <span className="stage-number">{stage.number}</span>
              </div>

              <div className="stage-card-content">
                <div>
                  <h3>{stage.title}</h3>
                  <p>{stage.subtitle}</p>
                </div>

                <div className="stage-tags">
                  {stage.products.map((product) => {
                    const directLink = productLinkMap[product];
                    if (directLink) {
                      return (
                        <Link key={product} href={directLink} className="stage-tag-link">
                          {product}
                        </Link>
                      );
                    }
                    return (
                      <span
                        key={product}
                        onClick={() => handleStageExplore(stage)}
                        className="cursor-pointer"
                        title={`Browse ${product}`}
                      >
                        {product}
                      </span>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="stage-link"
                  onClick={() => handleStageExplore(stage)}
                  aria-label={`Explore products for ${stage.title}`}
                >
                  Explore Products <span>↗</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="stage-footer">
          <span>Not sure where to begin?</span>
          <Link href="/book">Let us help you find your routine ↗</Link>
        </div>
      </div>
    </section>
  );
}

export { FindProductsForYourStage };
