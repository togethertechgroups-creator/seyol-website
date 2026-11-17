'use client';

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import "./SeyolFirstResource.css";

const journeyOptions = [
  "Planning for pregnancy",
  "Currently pregnant",
  "Preparing for birth",
  "Baby already born",
  "Supporting a parent or family",
];

const resourceIncludes = [
  "Hospital Bag Checklist",
  "Newborn Feeding & Sleep Log",
  "Bath Time Essentials Checklist",
  "Confinement Meal Planner Template",
  "Baby Cry & Soothing Quick Chart",
];

interface FormState {
  name: string;
  email: string;
  journey: string;
  updates: boolean;
}

export function SeyolFirstResource() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    journey: "",
    updates: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [journeyDropdownOpen, setJourneyDropdownOpen] = useState<boolean>(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setJourneyDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const updateField = (field: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.journey) {
      newErrors.journey = "Please select your journey.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    console.log("SEYOL Resource Registration:", form);
    setIsSubmitting(true);

    try {
      await fetch('/api/free-resource-signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          stage: form.journey,
          consent: form.updates,
          resource: 'Free New Parent Starter Pack',
        }),
      }).catch(() => {});
    } catch {
      // Graceful fallback
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <section className="seyol-resource-section" id="free-resource">
      <div className="seyol-resource-container">

        <div className="resource-content">

          {/* Left Content */}

          <div className="resource-info">
            <h2>
              Your First SEYOL{" "}
              <em>Resource</em>
            </h2>

            <h3>Free New Parent Starter Pack</h3>

            <p className="resource-description">
              A thoughtful collection of practical guides
              and helpful checklists to support you as you
              prepare for your baby's arrival and early
              days of parenthood.
            </p>

            <div className="resource-includes">
              <h4>Your free starter pack includes:</h4>

              {resourceIncludes.map((item) => (
                <div className="resource-item" key={item}>
                  <span className="resource-check">✓</span>
                  <p>{item}</p>
                </div>
              ))}
            </div>

          </div>

          {/* Right Form */}

          <div className="resource-form-card">

            {!submitted ? (
              <>
                <div className="resource-form-heading">
                  <span>YOUR FREE RESOURCE</span>
                  <h3>Get Your Free Starter Pack</h3>
                  <p>
                    Just a few details and we'll help you
                    get started.
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate>

                  <div className="resource-field">
                    <label>Name *</label>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={(e) =>
                        updateField("name", e.target.value)
                      }
                    />
                    {errors.name && (
                      <small>{errors.name}</small>
                    )}
                  </div>

                  <div className="resource-field">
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

                  {/* Custom Dropdown Card for Journey Selection */}
                  <div className="resource-field" ref={dropdownRef}>
                    <label id="journey-label">
                      Where are you in your journey? *
                    </label>

                    <div className="custom-dropdown-container">
                      <button
                        type="button"
                        aria-labelledby="journey-label"
                        aria-haspopup="listbox"
                        aria-expanded={journeyDropdownOpen}
                        className={`custom-dropdown-trigger ${
                          journeyDropdownOpen ? "active" : ""
                        } ${form.journey ? "has-value" : ""}`}
                        onClick={() =>
                          setJourneyDropdownOpen((prev) => !prev)
                        }
                      >
                        <span className="selected-value">
                          {form.journey || "Select your current stage"}
                        </span>
                        <ChevronDown
                          className={`dropdown-chevron ${
                            journeyDropdownOpen ? "rotated" : ""
                          }`}
                        />
                      </button>

                      {journeyDropdownOpen && (
                        <div
                          className="custom-dropdown-menu"
                          role="listbox"
                        >
                          {journeyOptions.map((journey) => {
                            const isSelected = form.journey === journey;
                            return (
                              <button
                                key={journey}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`custom-dropdown-item ${
                                  isSelected ? "selected" : ""
                                }`}
                                onClick={() => {
                                  updateField("journey", journey);
                                  setJourneyDropdownOpen(false);
                                }}
                              >
                                <span>{journey}</span>
                                {isSelected && (
                                  <span className="item-check">✓</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {errors.journey && (
                      <small>{errors.journey}</small>
                    )}
                  </div>

                  <label className="resource-consent">
                    <input
                      type="checkbox"
                      checked={form.updates}
                      onChange={(e) =>
                        updateField("updates", e.target.checked)
                      }
                    />

                    <span>
                      Keep me updated with SEYOL resources,
                      classes and occasional offers.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="resource-submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Get My Free Starter Pack"}
                    <span>→</span>
                  </button>

                  <p className="resource-privacy">
                    Your details will be handled with care.
                  </p>

                </form>
              </>
            ) : (
              <div className="resource-success">
                <div className="success-icon">✓</div>
                <h3>Thank You!</h3>
                <p>
                  Your Free New Parent Starter Pack
                  registration has been received.
                </p>
                <p className="success-email">
                  {form.email}
                </p>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}

export default SeyolFirstResource;
