'use client';

import React, { useState } from "react";
import "./TellUsWhatYouNeedHelpWith.css";

interface CareCardData {
  id: string;
  icon: string;
  title: string;
  services: string[];
}

const careCards: CareCardData[] = [
  {
    id: "postpartum-recovery",
    icon: "🌸",
    title: "Postpartum Recovery & Herbal Bodywork",
    services: [
      "Postpartum Herbal Massage & Organic Cotton Belly Binding (Kattu)",
      "Traditional Herbal Poultice (Kizhi) & Restorative Confinement Care",
      "Pelvic Floor Healing, Uterine Involution & Muscle Restoration",
    ],
  },
  {
    id: "birth-doula",
    icon: "🌿",
    title: "Labour Support & Birth Doula Advocacy",
    services: [
      "Continuous One-on-One Physical & Emotional Labour Presence",
      "Evidence-Based Pain Management, Breathwork & Comfort Measures",
      "Partner Coaching, Birth Plan Advocacy & Early Postpartum Latch",
    ],
  },
  {
    id: "infant-care",
    icon: "🤱",
    title: "Signature Infant Care, Massage & Bathing",
    services: [
      "SEYOL Signature Warm Herbal Infant Bath & Traditional Oil Massage",
      "Gentle Soothing Techniques for Colic, Reflux & Restful Sleep",
      "Certified Lactation Supervision, Feeding Comfort & Routine Setting",
    ],
  },
  {
    id: "confinement-nanny",
    icon: "🏡",
    title: "Confinement Nanny & In-Home Family Support",
    services: [
      "24/7 Stay-In Confinement Nanny or Daytime Postnatal Matron Care",
      "Nutrient-Dense Confinement Nourishment & Herbal Broth Preparation",
      "Hourly Newborn Respite & Mother-and-Baby Coordinated Packages",
    ],
  },
];

export function TellUsWhatYouNeedHelpWith() {
  const [selectedCards, setSelectedCards] = useState<string[]>([]);

  const toggleCard = (id: string) => {
    setSelectedCards((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    const target = document.getElementById("explore-seyol-services");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="tell-us-section" id="tell-us-what-you-need">
      <div className="tell-us-container">
        {/* Heading */}
        <div className="tell-us-heading">
          <h2>
            Tell Us What You <em>Need Help With</em>
          </h2>
          <p>
            Select the support areas that fit your family’s current journey.
            Our care team will recommend the right services, doulas, and care specialists.
          </p>
        </div>

        {/* 2-Column Care Cards Grid */}
        <div className="care-grid">
          {careCards.map((card) => {
            const isSelected = selectedCards.includes(card.id);
            return (
              <div
                key={card.id}
                className={`care-card ${isSelected ? "selected" : ""}`}
                onClick={() => toggleCard(card.id)}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCard(card.id);
                  }
                }}
              >
                <div className="care-card-top">
                  <span className="care-icon">{card.icon}</span>
                  <div className="selection-indicator">
                    {isSelected ? "✓" : ""}
                  </div>
                </div>

                <h3>{card.title}</h3>

                <div className="care-divider" />

                <div className="service-list">
                  {card.services.map((service, idx) => (
                    <div key={idx} className="service-item">
                      <span>✦</span>
                      <p>{service}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer with selection state & Continue button */}
        <div className="care-footer">
          <p>
            {selectedCards.length === 0
              ? "Select one or more care options above to get started."
              : `${selectedCards.length} care ${
                  selectedCards.length === 1 ? "option" : "options"
                } selected`}
          </p>

          <button
            type="button"
            className="continue-btn"
            disabled={selectedCards.length === 0}
            onClick={handleContinue}
          >
            Continue
            <span>→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default TellUsWhatYouNeedHelpWith;
