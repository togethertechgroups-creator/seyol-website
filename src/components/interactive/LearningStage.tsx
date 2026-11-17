'use client';

import React, { useState } from "react";
import Link from "next/link";
import "./LearningStage.css";

interface StageItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  classes: string[];
}

const CLASS_SLUGS: Record<string, string> = {
  "Birth Preparation Class": "/classes/preparing-for-birth-with-seyol",
  "Prenatal Movement & Comfort Class": "/classes/prenatal-movement-and-pelvic-comfort",
  "Pregnancy & Postpartum Nutrition Class": "/classes/pregnancy-to-postpartum-traditional-nourishment",
  "Breastfeeding & Bottle Feeding Class": "/classes/breastfeeding-and-bottle-feeding-basics",
  "Newborn Care Class for New Parents": "/classes/newborn-care-essentials-for-modern-parents",
  "Traditional Baby Massage & Bath Class": "/classes/traditional-baby-massage-and-bath-workshop",
  "Postpartum & Confinement Preparation Class": "/classes/postpartum-and-confinement-preparation",
  "Family & Helper Newborn Care Class": "/classes/partner-and-family-preparation-for-baby",
};

const learningStages: StageItem[] = [
  {
    id: 1,
    title: "During Pregnancy",
    subtitle: "Prepare for a confident pregnancy and birth",
    image: "/images/during-pregnancy.jpg",
    classes: [
      "Birth Preparation Class",
      "Prenatal Movement & Comfort Class",
      "Pregnancy & Postpartum Nutrition Class",
      "Breastfeeding & Bottle Feeding Class",
    ],
  },
  {
    id: 2,
    title: "Preparing for Baby",
    subtitle: "Learn everything you need before baby arrives",
    image: "/images/preparing-for-baby.jpg",
    classes: [
      "Newborn Care Class for New Parents",
      "Traditional Baby Massage & Bath Class",
      "Breastfeeding & Bottle Feeding Class",
      "Postpartum & Confinement Preparation Class",
      "Family & Helper Newborn Care Class",
    ],
  },
  {
    id: 3,
    title: "Preparing for Postpartum",
    subtitle: "Get ready for recovery and motherhood",
    image: "/images/preparing-postpartum.jpg",
    classes: [
      "Postpartum & Confinement Preparation Class",
      "Pregnancy & Postpartum Nutrition Class",
      "Family & Helper Newborn Care Class",
    ],
  },
  {
    id: 4,
    title: "Baby Has Arrived",
    subtitle: "Build confidence in caring for your newborn",
    image: "/images/baby-arrived.jpg",
    classes: [
      "Traditional Baby Massage & Bath Class",
      "Newborn Care Class for New Parents",
      "Breastfeeding & Bottle Feeding Class",
      "Family & Helper Newborn Care Class",
    ],
  },
  {
    id: 5,
    title: "Learning as a Family",
    subtitle: "Learn and grow together as a family",
    image: "/images/learning-family.jpg",
    classes: [
      "Family & Helper Newborn Care Class",
      "Newborn Care Class for New Parents",
      "Traditional Baby Massage & Bath Class",
    ],
  },
];

export default function LearningStage() {
  const [selectedStage, setSelectedStage] = useState<StageItem | null>(null);

  const handleStageClick = (stage: StageItem) => {
    setSelectedStage(
      selectedStage?.id === stage.id ? null : stage
    );
  };

  return (
    <section className="learning-section" id="choose-by-stage">
      <div className="learning-container">

        <div className="learning-heading">
          <span>Choose by</span>
          <h2>
            <em>Learning Stage</em>
          </h2>
          <p>
            Explore classes designed to support you
            through every stage of your parenthood journey.
          </p>
        </div>

        <div className="learning-grid">
          {learningStages.map((stage) => (
            <button
              type="button"
              className={`learning-card ${
                selectedStage?.id === stage.id
                  ? "active"
                  : ""
              }`}
              key={stage.id}
              onClick={() => handleStageClick(stage)}
              style={{
                backgroundImage: `url(${stage.image})`,
              }}
              aria-pressed={selectedStage?.id === stage.id}
            >
              <span className="learning-card-overlay"></span>

              <span className="learning-card-content">
                <span className="learning-card-title">
                  {stage.title}
                </span>

                <span className="learning-card-subtitle">
                  {stage.subtitle}
                </span>
              </span>

              <span className="learning-card-arrow">
                ↗
              </span>
            </button>
          ))}
        </div>

        {selectedStage && (
          <div className="learning-results">
            <div className="learning-results-heading">
              <div>
                <span>Explore classes</span>
                <h3>{selectedStage.title}</h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedStage(null)}
                className="learning-close"
                aria-label="Close selected stage"
              >
                ×
              </button>
            </div>

            <div className="learning-class-list">
              {selectedStage.classes.map((item, index) => {
                const href = CLASS_SLUGS[item] || "#directory";
                return (
                  <Link href={href} className="learning-class-item" key={index}>
                    <span>{item}</span>
                    <span className="class-arrow">↗</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export { LearningStage };
