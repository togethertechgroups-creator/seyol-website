'use client';

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import "./SeyolEnquiryForm.css";

const categories: Record<string, string[]> = {
  "Services": [
    "Preconception Support",
    "Prenatal Massage",
    "Birth Doula Support",
    "Postpartum Massage & Wrap",
    "Signature Infant Massage & Bath",
    "Mother & Baby Combo Packages",
    "Stay-In Confinement Nanny Support",
    "Hourly Newborn Support",
    "Lactation & Feeding Support",
  ],

  "Classes": [
    "Traditional Baby Massage & Bath Class",
    "Newborn Care Class for New Parents",
    "Postpartum & Confinement Preparation Class",
    "Birth Preparation Class",
    "Breastfeeding & Bottle Feeding Class",
    "Prenatal Movement & Comfort Class",
    "Pregnancy & Postpartum Nutrition Class",
    "Family & Helper Newborn Care Class",
    "Birth, Newborn Care & Postpartum Preparation Package",
    "Premium Birth, Newborn Care & Postpartum Nutrition Package",
    "Newborn Care, Massage, Bath & Feeding Class Package",
  ],

  "SEY By SEYOL Products": [
    "Soothing Baby Massage Oil",
    "Nourishing Baby Massage Oil",
    "Tummy Comfort Roll-On",
    "Traditional Prasava Legiyam",
    "Ayurvedic Baby Kajal",
    "Rejuvenating Herbal Bath Sachet",
    "Restorative Mother Massage Oil",
    "Traditional Sambirani Care Set",
    "Baby Massage & Tummy Care Essentials Bundle",
    "Mother’s Postpartum Comfort Bundle",
    "Mother & Baby Complete Care Bundle",
  ],

  "Careers & Training": [
    "Foundation Care Training Pathway",
    "Practical Care Training Pathway",
    "Experienced Care Provider Pathway",
    "Professional Care Provider Pathway",
  ],

  "Resources": [
    "Free New Parent Starter Pack",
    "Newborn Care Starter Bundle",
    "Baby Massage & Bath Bundle",
    "Breastfeeding & Bottle Feeding Bundle",
    "Birth Preparation Toolkit",
    "Pregnancy Comfort & Movement Bundle",
    "Postpartum Recovery & Confinement Bundle",
    "SEYOL Complete Pregnancy to Newborn Resource Bundle",
  ],

  "Other Enquiries": [
    "Partnerships & Business Enquiries",
    "Something Else",
    "I'm Not Sure Yet",
  ],
};

const journeyOptions = [
  "Planning for pregnancy",
  "Currently pregnant",
  "Preparing for birth",
  "Baby already born",
  "Supporting a parent or family",
];

const countries = [
  "India",
  "Singapore",
  "Malaysia",
  "United Arab Emirates",
  "United Kingdom",
  "United States",
  "Australia",
  "Canada",
  "Other",
];

interface FormState {
  fullName: string;
  email: string;
  whatsapp: string;
  country: string;
  services: string[];
  journey: string;
  message: string;
}

export interface SeyolEnquiryFormProps {
  id?: string;
  badge?: string | null;
  title?: React.ReactNode;
  subtitle?: string;
}

export function SeyolEnquiryForm({
  id = "guidance-form",
  badge = null,
  title,
  subtitle,
}: SeyolEnquiryFormProps = {}) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    whatsapp: "",
    country: "",
    services: [],
    journey: "",
    message: "",
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const countryDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        countryDropdownRef.current &&
        !countryDropdownRef.current.contains(event.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleService = (service: string) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((item) => item !== service)
        : [...prev.services, service],
    }));
    if (errors.services) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.services;
        return next;
      });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!form.fullName.trim())
      newErrors.fullName = "Please enter your full name.";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Please enter a valid email address.";

    if (!form.whatsapp.trim())
      newErrors.whatsapp = "Please enter your WhatsApp number.";

    if (!form.country)
      newErrors.country = "Please select your country.";

    if (form.services.length === 0)
      newErrors.services = "Please select at least one option.";

    if (!form.journey)
      newErrors.journey = "Please select your current journey.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    console.log("SEYOL Enquiry:", form);
    setIsSubmitting(true);

    try {
      await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.fullName,
          email: form.email,
          phone: form.whatsapp,
          country: form.country,
          supportType: form.services.join(', '),
          stage: form.journey,
          notes: form.message,
        }),
      }).catch(() => {});
    } catch {
      // Graceful fallback
    } finally {
      setIsSubmitting(false);
      // Connect your backend API or enquiry submission service here.
      alert("Thank you! Your enquiry details are ready to submit.");
    }
  };

  return (
    <section className="seyol-enquiry" id={id}>
      <div className="seyol-enquiry-container">

        {/* Heading */}

        <div className="enquiry-heading">
          {badge ? (
            <span className="enquiry-eyebrow">
              {badge}
            </span>
          ) : null}

          {title ? (
            typeof title === 'string' ? (
              <h2>{title}</h2>
            ) : (
              title
            )
          ) : (
            <h2>
              Need Help Choosing?
              <br />
              <em style={{ fontFamily: "'Times New Roman', Times, serif" }}>SEYOL Will Guide You.</em>
            </h2>
          )}

          <p>
            {subtitle || "Tell us a little about yourself and what you need. Our team will help you find the right support for your motherhood journey."}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>

          {/* Personal Information */}

          <div className="enquiry-card">
            <div className="form-section-heading">
              <span>01</span>
              <div>
                <h3>Your Details</h3>
                <p>Let us know how we can reach you.</p>
              </div>
            </div>

            <div className="form-grid">

              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={form.fullName}
                  onChange={(e) =>
                    updateField("fullName", e.target.value)
                  }
                />
                {errors.fullName && (
                  <small>{errors.fullName}</small>
                )}
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={form.email}
                  onChange={(e) =>
                    updateField("email", e.target.value)
                  }
                />
                {errors.email && (
                  <small>{errors.email}</small>
                )}
              </div>

              <div className="form-group">
                <label>WhatsApp Number *</label>
                <input
                  type="tel"
                  placeholder="Include country code"
                  value={form.whatsapp}
                  onChange={(e) =>
                    updateField("whatsapp", e.target.value)
                  }
                />
                {errors.whatsapp && (
                  <small>{errors.whatsapp}</small>
                )}
              </div>

              <div className="form-group" ref={countryDropdownRef}>
                <label id="country-label">Country of Residence *</label>
                <div className="custom-dropdown-container">
                  <button
                    type="button"
                    aria-labelledby="country-label"
                    aria-haspopup="listbox"
                    aria-expanded={countryDropdownOpen}
                    className={`custom-dropdown-trigger ${
                      countryDropdownOpen ? "active" : ""
                    } ${form.country ? "has-value" : ""}`}
                    onClick={() =>
                      setCountryDropdownOpen((prev) => !prev)
                    }
                  >
                    <span className="selected-value">
                      {form.country || "Select your country"}
                    </span>
                    <ChevronDown
                      className={`dropdown-chevron ${
                        countryDropdownOpen ? "rotated" : ""
                      }`}
                    />
                  </button>

                  {countryDropdownOpen && (
                    <div
                      className="custom-dropdown-menu"
                      role="listbox"
                    >
                      {countries.map((country) => {
                        const isSelected = form.country === country;
                        return (
                          <button
                            key={country}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            className={`custom-dropdown-item ${
                              isSelected ? "selected" : ""
                            }`}
                            onClick={() => {
                              updateField("country", country);
                              setCountryDropdownOpen(false);
                            }}
                          >
                            <span>{country}</span>
                            {isSelected && (
                              <span className="item-check">✓</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
                {errors.country && (
                  <small>{errors.country}</small>
                )}
              </div>

            </div>
          </div>

          {/* Multiple Selection */}

          <div className="enquiry-card">
            <div className="form-section-heading">
              <span>02</span>
              <div>
                <h3>What Would You Like Help With?</h3>
                <p>
                  Select all the services, classes, products or
                  resources you are interested in.
                </p>
              </div>
            </div>

            <div className="multi-select-wrapper">

              <button
                type="button"
                className={`multi-select-trigger ${
                  dropdownOpen ? "active" : ""
                }`}
                onClick={() =>
                  setDropdownOpen(!dropdownOpen)
                }
                aria-expanded={dropdownOpen}
              >
                <span>
                  {form.services.length > 0
                    ? `${form.services.length} option(s) selected`
                    : "Choose your areas of interest"}
                </span>
                <span>{dropdownOpen ? "−" : "+"}</span>
              </button>

              {dropdownOpen && (
                <div className="multi-select-dropdown">
                  {Object.entries(categories).map(
                    ([category, options]) => (
                      <div
                        className="option-category"
                        key={category}
                      >
                        <h4>{category}</h4>

                        {options.map((option) => (
                          <label
                            className="option-row"
                            key={option}
                          >
                            <input
                              type="checkbox"
                              checked={form.services.includes(option)}
                              onChange={() =>
                                toggleService(option)
                              }
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    )
                  )}
                </div>
              )}

              {form.services.length > 0 && (
                <div className="selected-services">
                  {form.services.map((service) => (
                    <span className="selected-tag" key={service}>
                      {service}
                      <button
                        type="button"
                        onClick={() => toggleService(service)}
                        aria-label={`Remove ${service}`}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {errors.services && (
                <small>{errors.services}</small>
              )}

            </div>
          </div>

          {/* Journey Selection */}

          <div className="enquiry-card">
            <div className="form-section-heading">
              <span>03</span>
              <div>
                <h3>Where Are You in Your Journey?</h3>
                <p>
                  This helps us understand your current stage.
                </p>
              </div>
            </div>

            <div className="journey-grid">
              {journeyOptions.map((journey) => (
                <label
                  key={journey}
                  className={`journey-option ${
                    form.journey === journey ? "active" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="journey"
                    value={journey}
                    checked={form.journey === journey}
                    onChange={() =>
                      updateField("journey", journey)
                    }
                  />
                  <span className="journey-radio"></span>
                  {journey}
                </label>
              ))}
            </div>

            {errors.journey && (
              <small>{errors.journey}</small>
            )}
          </div>

          {/* Message */}

          <div className="enquiry-card">
            <div className="form-section-heading">
              <span>04</span>
              <div>
                <h3>How Can We Help?</h3>
                <p>
                  Share any additional details with us.
                  This field is optional.
                </p>
              </div>
            </div>

            <textarea
              rows={5}
              placeholder="Tell us more about what you're looking for..."
              value={form.message}
              onChange={(e) =>
                updateField("message", e.target.value)
              }
            />
          </div>

          {/* Submit */}

          <div className="enquiry-submit">
            <p>
              Your journey matters. We're here to help you
              find the support you need.
            </p>

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Connecting..." : "Connect Me With SEYOL"}
              <span>→</span>
            </button>
          </div>

        </form>
      </div>
    </section>
  );
}

export default SeyolEnquiryForm;
