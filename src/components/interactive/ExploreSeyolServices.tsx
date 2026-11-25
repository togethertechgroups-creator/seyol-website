'use client';

import React from "react";
import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import "./ExploreSeyolServices.css";
import { useCmsContent } from "../../context/CmsDynamicContext";

import preconceptionImg from '../../assets4/Preconception Support.jpeg';
import prenatalImg from '../../assets4/Prenatal Massage.jpg';
import birthDoulaImg from '../../assets4/Birth Doula Support.JPG';
import postpartumImg from '../../assets4/Postpartum Massage & Wrap.JPG';
import infantBathImg from '../../assets4/baby bath.jpg';
import motherBabyImg from '../../assets4/mother and baby.jpg';
import stayInNannyImg from '../../assets4/Stay-In Confinement Nanny.JPG';
import hourlyNewbornImg from '../../assets4/hourly new born.JPG';
import lactationImg from '../../assets4/lactation-care.jpg';

interface SeyolServiceItem {
  id: string;
  title: string;
  description: string;
  bestFor: string;
  link: string;
  imgSrc: StaticImageData;
}

const services: SeyolServiceItem[] = [
  {
    id: "preconception-support",
    title: "Preconception Support",
    description: "Holistic wellness rituals, herbal nourishment, and expert guidance for couples preparing to conceive.",
    bestFor: "Couples & individuals planning ahead for a conscious pregnancy",
    link: "/services/preconception-support",
    imgSrc: preconceptionImg,
  },
  {
    id: "prenatal-massage",
    title: "Prenatal Massage",
    description: "Therapeutic Ayurvedic bodywork to alleviate lower back pain, reduce water retention, and ease prenatal fatigue.",
    bestFor: "Expecting mothers in their second and third trimesters",
    link: "/services/prenatal-massage-therapy",
    imgSrc: prenatalImg,
  },
  {
    id: "birth-doula-support",
    title: "Birth Doula Support",
    description: "Continuous one-on-one physical comfort, breathwork, and emotional advocacy throughout labour and birth.",
    bestFor: "Parents seeking an empowered, calm, and guided childbirth experience",
    link: "/services/birth-doula-support",
    imgSrc: birthDoulaImg,
  },
  {
    id: "postpartum-massage-wrap",
    title: "Postpartum Massage & Wrap",
    description: "Sacred postpartum herbal massage, warm herbal poultice (Kizhi), and traditional organic cotton belly binding (Kattu).",
    bestFor: "Mothers recovering from vaginal or caesarean birth during the first 40 days",
    link: "/services/postpartum-massage-and-wrap",
    imgSrc: postpartumImg,
  },
  {
    id: "signature-infant-massage-bath",
    title: "Signature Infant Massage & Bath",
    description: "Authentic warm botanical oil massage and soothing herbal bath rituals to relieve colic, gas, and promote sound sleep.",
    bestFor: "Newborns and infants from 2 weeks through 12 months",
    link: "/services/infant-massage-and-bath",
    imgSrc: infantBathImg,
  },
  {
    id: "mother-baby-combo-packages",
    title: "Mother & Baby Combo Packages",
    description: "Synchronized dual-care sessions combining restorative postpartum bodywork for mother and gentle bathing for baby.",
    bestFor: "Mother and newborn dyads desiring seamless, concurrent recovery care",
    link: "/services/mother-and-baby-combo-packages",
    imgSrc: motherBabyImg,
  },
  {
    id: "stay-in-confinement-nanny",
    title: "Stay-In Confinement Nanny Support",
    description: "24/7 dedicated in-home traditional care covering round-the-clock newborn care, confinement herbal nutrition, and maternal rest.",
    bestFor: "Families seeking comprehensive, around-the-clock home support for 28+ days",
    link: "/services/stay-in-confinement-nanny-support",
    imgSrc: stayInNannyImg,
  },
  {
    id: "hourly-newborn-support",
    title: "Hourly Newborn Support",
    description: "Flexible day or night respite care by certified newborn specialists and experienced traditional confinement matrons.",
    bestFor: "Parents needing short-term daytime respite, night feeds, or gentle routine guidance",
    link: "/services/hourly-newborn-support",
    imgSrc: hourlyNewbornImg,
  },
  {
    id: "lactation-feeding-support",
    title: "Lactation & Feeding Support",
    description: "Gentle latch assessment, engorgement relief, milk supply optimization, and compassionate feeding coaching.",
    bestFor: "Nursing mothers seeking pain-free feeding, optimal latch, and latch confidence",
    link: "/services/lactation-and-breastfeeding-support",
    imgSrc: lactationImg,
  },
];

export const ExploreSeyolServices: React.FC = () => {
  const { servicesExploreData } = useCmsContent();
  const title = servicesExploreData?.sectionTitle || 'Explore SEYOL Services';
  const subtitle = servicesExploreData?.sectionSubtitle || 'Discover thoughtful care, practical guidance and personalised support for you and your growing family.';
  const serviceList = (servicesExploreData?.services && servicesExploreData.services.length > 0)
    ? servicesExploreData.services
    : services;

  return (
    <section className="seyol-services-section" id="explore-seyol-services">
      <div className="seyol-services-container">

        {/* Heading */}
        <div className="seyol-services-heading">
          <h2>
            {title.includes('Services') ? (
              <>
                {title.replace('Services', '')}
                <em>Services</em>
              </>
            ) : (
              title
            )}
          </h2>

          <p>
            {subtitle}
          </p>
        </div>

        {/* 9 Service Cards Grid */}
        <div className="seyol-services-grid">
          {serviceList.map((service: any) => (
            <article
              className="seyol-service-card"
              key={service.id}
            >
              <div className="seyol-service-image-wrap">
                {typeof service.imgSrc === 'string' ? (
                  <img
                    src={service.imgSrc}
                    alt={service.title}
                    className="seyol-service-image absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src={service.imgSrc}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 992px) 50vw, 33vw"
                    className="seyol-service-image"
                  />
                )}
              </div>

              <div className="seyol-service-body">
                <div className="seyol-service-content">
                  <h3 className="seyol-service-title">{service.title}</h3>
                  <p className="seyol-service-desc">{service.description}</p>
                </div>

                <div className="seyol-service-best">
                  <span className="best-for-label">BEST FOR</span>
                  <strong className="best-for-text">{service.bestFor}</strong>
                </div>

                <Link
                  href={service.link}
                  className="seyol-service-button"
                >
                  <span>Explore Service</span>
                  <span className="btn-arrow">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ExploreSeyolServices;
