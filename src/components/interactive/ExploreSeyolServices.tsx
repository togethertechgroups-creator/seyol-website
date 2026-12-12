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
  imgSrc: StaticImageData | string;
}

const services: SeyolServiceItem[] = [
  {
    id: "preconception-support",
    title: "Preconception Support",
    description: "Personalised support to help you prepare for pregnancy through cycle awareness, lifestyle guidance and traditional women’s wellness practices.",
    bestFor: "Individuals and couples looking to improve their overall well-being and prepare for pregnancy.",
    link: "/services/preconception-support",
    imgSrc: preconceptionImg,
  },
  {
    id: "prenatal-massage",
    title: "Prenatal Massage",
    description: "Gentle massage for the second and third trimester to help ease pregnancy-related tension and support everyday comfort.",
    bestFor: "Expecting mothers seeking relief from muscle tension, physical discomfort and pregnancy-related fatigue.",
    link: "/services/prenatal-massage-therapy",
    imgSrc: prenatalImg,
  },
  {
    id: "birth-doula-support",
    title: "Birth Doula Support",
    description: "Personalised support before, during and after birth, including comfort measures, partner support and continuous labour presence.",
    bestFor: "Expecting parents seeking greater confidence, comfort and continuous support throughout labour and birth.",
    link: "/services/birth-doula-support",
    imgSrc: birthDoulaImg,
  },
  {
    id: "postpartum-massage-wrap",
    title: "Postpartum Massage & Wrap",
    description: "Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.",
    bestFor: "Mothers recovering from vaginal or caesarean birth during the first 40 days",
    link: "/services/postpartum-massage-and-wrap",
    imgSrc: postpartumImg,
  },
  {
    id: "signature-infant-massage-bath",
    title: "Signature Infant Massage & Bath",
    description: "Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.",
    bestFor: "Parents looking to support better sleep, promote relaxation and establish a consistent daily routine for their newborn.",
    link: "/services/infant-massage-and-bath",
    imgSrc: infantBathImg,
  },
  {
    id: "mother-baby-combo-packages",
    title: "Mother & Baby Combo Packages",
    description: "In-home postpartum massage and wrap for the mother, paired with traditional baby massage and bathing for the newborn.",
    bestFor: "Families seeking convenient, comprehensive care that supports both postpartum recovery and newborn care.",
    link: "/services/mother-and-baby-combo-packages",
    imgSrc: motherBabyImg,
  },
  {
    id: "stay-in-confinement-nanny",
    title: "Stay-In Confinement Nanny Support",
    description: "Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.",
    bestFor: "Families seeking daily newborn care, confinement guidance and more time for rest and recovery.",
    link: "/services/stay-in-confinement-nanny-support",
    imgSrc: stayInNannyImg,
  },
  {
    id: "hourly-newborn-support",
    title: "Hourly Newborn Support",
    description: "Flexible newborn care by the hour to support recovering parents.",
    bestFor: "Parents needing additional help with newborn care, time to rest or occasional caregiving support.",
    link: "/services/hourly-newborn-support",
    imgSrc: hourlyNewbornImg,
  },
  {
    id: "lactation-feeding-support",
    title: "Lactation & Feeding Support",
    description: "Personalised breastfeeding support covering latch, feeding positions, pumping, milk storage and common feeding concerns.",
    bestFor: "Parents seeking personalised feeding routine, better latch techniques and greater confidence in feeding their baby.",
    link: "/services/lactation-and-breastfeeding-support",
    imgSrc: lactationImg,
  },
  {
    id: "general-consultation",
    title: "General Consultation",
    description: "Personalised guidance from preconception through pregnancy, birth, postpartum recovery, newborn care and general mother-and-baby care concerns.",
    bestFor: "Individuals and families seeking clarity through professional guidance to make informed decisions.",
    link: "/services/holistic-care-guidance-consultation",
    imgSrc: "/assets4/care-guidance-consultation.jpg",
  },
];

export const ExploreSeyolServices: React.FC = () => {
  const { servicesExploreData } = useCmsContent();
  const title = servicesExploreData?.sectionTitle || 'Explore SEYOL Services';
  const rawSubtitle = servicesExploreData?.sectionSubtitle?.trim() || '';
  const subtitle =
    !rawSubtitle ||
    rawSubtitle.includes('Traditional South Indian postpartum wisdom')
      ? 'Discover our range of personalised care services, combining traditional Indian practices with modern knowledge to support you and your family at every stage.'
      : rawSubtitle;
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
                <strong>Services</strong>
              </>
            ) : (
              <strong>{title}</strong>
            )}
          </h2>

          <p>
            {subtitle}
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="seyol-services-grid">
          {serviceList.map((service: any) => (
            <Link
              href={service.link}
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

                <div className="seyol-service-button">
                  <span>Explore Service</span>
                  <span className="btn-arrow">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ExploreSeyolServices;
