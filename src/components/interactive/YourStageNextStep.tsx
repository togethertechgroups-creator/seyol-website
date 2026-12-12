'use client';

import React, { useMemo, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Check } from "lucide-react";
import "./YourStageNextStep.css";

interface StageDropdownOption {
  value: string;
  label: string;
}

interface StageDropdownSelectProps {
  id: string;
  labelledBy: string;
  options: StageDropdownOption[];
  value: string;
  onChange: (value: string) => void;
}

function StageDropdownSelect({
  id,
  labelledBy,
  options,
  value,
  onChange,
}: StageDropdownSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (isOpen && listRef.current) {
      const selectedEl = listRef.current.querySelector<HTMLElement>('[aria-selected="true"]');
      selectedEl?.scrollIntoView({ block: "nearest" });
    }
  }, [isOpen]);

  return (
    <div className="stage-dropdown" ref={containerRef}>
      <button
        type="button"
        id={id}
        aria-labelledby={labelledBy}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`stage-dropdown-trigger ${isOpen ? "open" : ""}`}
      >
        <span className="stage-dropdown-value">{selectedOption?.label}</span>
        <ChevronDown
          className={`stage-dropdown-chevron ${isOpen ? "rotated" : ""}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className="stage-dropdown-menu"
          role="listbox"
          aria-labelledby={labelledBy}
          ref={listRef}
        >
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`stage-dropdown-option ${isSelected ? "selected" : ""}`}
              >
                <span>{option.label}</span>
                {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface RecommendationItem {
  type: string;
  title: string;
  description: string;
  icon: string;
  link: string;
}

const recommendations: Record<string, RecommendationItem[]> = {
  early_pregnancy: [
    {
      type: "service",
      title: "Prenatal Massage Therapy",
      description:
        "Specialized side-lying clinical massage to relieve early pregnancy fatigue, lumbar tension, and pelvic ache.",
      icon: "♡",
      link: "/services/prenatal-massage-therapy",
    },
    {
      type: "class",
      title: "Prenatal Movement & Pelvic Comfort",
      description:
        "Gentle movement masterclass teaching maternal pelvic alignment, breathing techniques, and posture support.",
      icon: "✿",
      link: "/classes/prenatal-movement-and-pelvic-comfort",
    },
    {
      type: "resource",
      title: "Pregnancy to Postpartum Nourishment Guide",
      description:
        "Traditional Ayurvedic & Siddha nutritional wisdom for vitality across your second and third trimesters.",
      icon: "▤",
      link: "/classes/pregnancy-to-postpartum-traditional-nourishment",
    },
    {
      type: "product",
      title: "Maternal Body Comfort & Belly Oil",
      description:
        "Hydrating herbal belly oil formulated to nourish stretching skin and improve dermal elasticity.",
      icon: "◇",
      link: "/products",
    },
  ],

  birth_prep: [
    {
      type: "service",
      title: "Birth Doula Support",
      description:
        "Dedicated birth companion providing continuous labour advocacy, partner coaching, and physiological birth positions.",
      icon: "♡",
      link: "/services/birth-doula-support",
    },
    {
      type: "class",
      title: "Preparing for Birth with SEYOL",
      description:
        "Comprehensive childbirth workshop covering labor breathing rhythms, birth comfort, and hospital sanctuary prep.",
      icon: "✿",
      link: "/classes/preparing-for-birth-with-seyol",
    },
    {
      type: "service",
      title: "Stay-In Confinement Nanny Consultation",
      description:
        "Advance reservation and matching with vetted, experienced confinement nannies for 24/7 post-birth home care.",
      icon: "♡",
      link: "/services/stay-in-confinement-nanny-support",
    },
    {
      type: "resource",
      title: "Hospital Bag & Birth Sanctuary Checklist",
      description:
        "A practical, clinician-vetted checklist for labour comfort, hospital documentation, and home arrival.",
      icon: "▤",
      link: "/resources",
    },
  ],

  imminent_arrival: [
    {
      type: "service",
      title: "Postpartum & Confinement Advance Reservation",
      description:
        "Lock in your sacred 40-day postpartum confinement dates, herbal wrap package, and doula care schedule.",
      icon: "♡",
      link: "/services/postpartum-massage-and-wrap",
    },
    {
      type: "class",
      title: "Breastfeeding & Bottle Feeding Basics",
      description:
        "Master pain-free latching, colostrum harvesting, milk supply establishment, and feeding setup.",
      icon: "✿",
      link: "/classes/breastfeeding-and-bottle-feeding-basics",
    },
    {
      type: "resource",
      title: "The Sacred 40-Day Confinement Guide",
      description:
        "South Indian postpartum recovery handbook covering Pathiya Samayal healing foods and herbal bathing rituals.",
      icon: "▤",
      link: "/resources",
    },
    {
      type: "product",
      title: "SEY Baby Care Essentials",
      description:
        "Pure cold-pressed virgin coconut massage oil and traditional herbal bath powder for newborn arrival.",
      icon: "◇",
      link: "/products",
    },
  ],

  newborn_early_postpartum: [
    {
      type: "service",
      title: "Mother & Baby Combo Packages",
      description:
        "In-home postpartum massage and wrap for the mother, paired with traditional baby massage and bathing for the newborn.",
      icon: "♡",
      link: "/services/mother-and-baby-combo-packages",
    },
    {
      type: "service",
      title: "Signature Infant Massage & Bath",
      description:
        "Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.",
      icon: "♡",
      link: "/services/infant-massage-and-bath",
    },
    {
      type: "service",
      title: "Stay-In Confinement Nanny Support",
      description:
        "Live-in support for mother and baby covering newborn care, feeding support, light household care and daily confinement meals.",
      icon: "♡",
      link: "/services/stay-in-confinement-nanny-support",
    },
    {
      type: "service",
      title: "Lactation & Feeding Support",
      description:
        "Personalised breastfeeding support covering latch, feeding positions, pumping, milk storage and common feeding concerns.",
      icon: "♡",
      link: "/services/lactation-and-breastfeeding-support",
    },
    {
      type: "service",
      title: "Postpartum Massage & Wrap",
      description:
        "Traditional postpartum massage and tummy wrapping adapted for modern mothers to support recovery and comfort.",
      icon: "♡",
      link: "/services/postpartum-massage-and-wrap",
    },
    {
      type: "class",
      title: "Traditional Baby Massage & Bath Class",
      description:
        "Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.",
      icon: "✿",
      link: "/classes/traditional-baby-massage-and-bath-workshop",
    },
    {
      type: "product",
      title: "Baby Care Essentials Bundle",
      description:
        "A complete baby-care bundle featuring massage oils, bath powder, sambirani care, tummy roll-on and traditional baby kajal for everyday routines.",
      icon: "◇",
      link: "/products",
    },
  ],

  early_baby_care: [
    {
      type: "service",
      title: "Signature Infant Massage & Bath",
      description:
        "Traditional Indian baby massage and bathing adapted for modern families, with gentle massage and safe bathing methods.",
      icon: "♡",
      link: "/services/infant-massage-and-bath",
    },
    {
      type: "class",
      title: "Traditional Baby Massage & Bath Class",
      description:
        "Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.",
      icon: "✿",
      link: "/classes/traditional-baby-massage-and-bath-workshop",
    },
    {
      type: "product",
      title: "Baby Care Essentials Bundle",
      description:
        "A complete baby-care bundle featuring massage oils, bath powder, sambirani care, tummy roll-on and traditional baby kajal for everyday routines.",
      icon: "◇",
      link: "/products",
    },
    {
      type: "resource",
      title: "Baby Massage & Bath Bundle",
      description:
        "A collection of guides covering traditional Indian baby massage, daily massage routines, baby-safe oils, bathing techniques, bath safety and preparation.",
      icon: "▤",
      link: "/resources/baby-massage-and-bath-bundle",
    },
    {
      type: "service",
      title: "General Consultation",
      description:
        "Personalised guidance from preconception through pregnancy, birth, postpartum recovery, newborn care, feeding and general mother-and-baby care concerns.",
      icon: "♡",
      link: "/services/holistic-care-guidance-consultation",
    },
  ],

  older_baby_care: [
    {
      type: "class",
      title: "Traditional Baby Massage & Bath Class",
      description:
        "Hands-on training for parents covering massage and bath preparation, traditional baby massage and safe bathing techniques.",
      icon: "✿",
      link: "/classes/traditional-baby-massage-and-bath-workshop",
    },
    {
      type: "product",
      title: "Baby Care Essentials Bundle",
      description:
        "A complete baby-care bundle featuring massage oils, bath powder, sambirani care, tummy roll-on and traditional baby kajal for everyday routines.",
      icon: "◇",
      link: "/products",
    },
    {
      type: "resource",
      title: "Baby Massage & Bath Bundle",
      description:
        "A collection of guides covering traditional Indian baby massage, daily massage routines, baby-safe oils, bathing techniques, bath safety and preparation.",
      icon: "▤",
      link: "/resources/baby-massage-and-bath-bundle",
    },
    {
      type: "service",
      title: "General Consultation",
      description:
        "Personalised guidance from preconception through pregnancy, birth, postpartum recovery, newborn care, feeding and general mother-and-baby care concerns.",
      icon: "♡",
      link: "/services/holistic-care-guidance-consultation",
    },
  ],
};

function formatLocalDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getPregnancyWeek(edd: string): number {
  if (!edd) return 28;

  const dueDate = new Date(`${edd}T12:00:00`);
  if (isNaN(dueDate.getTime())) return 28;

  const today = new Date();
  today.setHours(12, 0, 0, 0);

  const daysUntilDue = Math.ceil(
    (dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );

  const pregnancyDays = 280 - daysUntilDue;

  if (pregnancyDays <= 0) {
    return 1;
  }

  return Math.max(1, Math.min(42, Math.floor(pregnancyDays / 7)));
}

function getBabyStageFromMonths(months: number) {
  const safeMonths = Number.isFinite(months)
    ? Math.max(0, Math.min(12, Math.floor(months)))
    : 0;

  const subtitle =
    safeMonths === 0
      ? "Newborn (0 months)"
      : safeMonths === 1
        ? "1 month old"
        : `${safeMonths} months old`;

  if (safeMonths <= 3) {
    return {
      title: "Newborn & Early Postpartum",
      subtitle,
      items: recommendations.newborn_early_postpartum,
    };
  }

  if (safeMonths <= 6) {
    return {
      title: "Early Baby Care",
      subtitle,
      items: recommendations.early_baby_care,
    };
  }

  return {
    title: "Older Baby Care",
    subtitle,
    items: recommendations.older_baby_care,
  };
}

function getPregnancyStageFromWeek(week: number, isApproximate: boolean) {
  const prefix = isApproximate ? `Approximately week ${week} of pregnancy` : `Week ${week} of pregnancy`;

  if (week <= 12) {
    return {
      title: "Early Pregnancy",
      subtitle: prefix,
      items: recommendations.early_pregnancy,
    };
  }
  if (week <= 27) {
    return {
      title: "Mid Pregnancy",
      subtitle: prefix,
      items: recommendations.early_pregnancy,
    };
  }
  if (week <= 35) {
    return {
      title: "Later Pregnancy",
      subtitle: prefix,
      items: recommendations.birth_prep,
    };
  }
  return {
    title: "Preparing for Birth",
    subtitle: prefix,
    items: recommendations.imminent_arrival,
  };
}

function getStage(
  type: string,
  values: { edd: string; week: string; babyAgeMonths: string }
) {
  if (type === "edd") {
    return getPregnancyStageFromWeek(getPregnancyWeek(values.edd), true);
  }

  if (type === "week") {
    const week = Number(values.week) || 28;
    return getPregnancyStageFromWeek(week, false);
  }

  return getBabyStageFromMonths(Number(values.babyAgeMonths));
}

export function YourStageNextStep() {
  const { minEdd, maxEdd, defaultEdd } = useMemo(() => {
    const today = new Date();
    today.setHours(12, 0, 0, 0);

    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 42 * 7); // 42 weeks (294 days) limit

    const defDate = new Date(today);
    defDate.setDate(defDate.getDate() + 84); // 12 weeks in the future

    return {
      minEdd: formatLocalDateInput(today),
      maxEdd: formatLocalDateInput(maxDate),
      defaultEdd: formatLocalDateInput(defDate),
    };
  }, []);

  const [mode, setMode] = useState<string>("edd");
  const [edd, setEdd] = useState<string>(() => defaultEdd);
  const [week, setWeek] = useState<string>("28");
  const [babyAgeMonths, setBabyAgeMonths] = useState<string>("0");
  const [filter, setFilter] = useState<string>("all");
  const [showResults, setShowResults] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const resultsRef = useRef<HTMLDivElement>(null);

  const stage = useMemo(() => {
    if (!showResults) return null;

    return getStage(mode, { edd, week, babyAgeMonths });
  }, [showResults, mode, edd, week, babyAgeMonths]);

  const visibleItems = stage?.items.filter(
    (item) => filter === "all" || item.type === filter
  );

  const handleModeChange = (value: string) => {
    setMode(value);
    setShowResults(false);
    setError("");
    setFilter("all");
  };

  const scrollToResults = () => {
    setTimeout(() => {
      const targetElement = resultsRef.current || document.getElementById("stage-recommendations");
      if (targetElement) {
        const yOffset = -90;
        const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (mode === "edd") {
      if (!edd) {
        setEdd(defaultEdd);
      } else if (edd < minEdd || edd > maxEdd) {
        setShowResults(false);
        setError(`Please select a date between today and 42 weeks from now (${maxEdd}).`);
        return;
      }
    }

    setFilter("all");
    setShowResults(true);
    scrollToResults();
  };

  // Scroll down when results first open so live age/week adjustments do not jump the viewport
  useEffect(() => {
    if (showResults) {
      scrollToResults();
    }
  }, [showResults]);

  return (
    <section className="stage-section" id="your-stage-next-step">
      <div className="stage-container">

        {/* Header - No full stop */}
        <div className="stage-heading">
          <h2>
            Your Stage,{' '}
            <span
              className="font-serif italic font-bold text-[#7B1131]"
              style={{ fontFamily: "'Times New Roman', Times, serif" }}
            >
              Your Next Stage
            </span>
          </h2>

          <p>
            Tell us where you are in your journey and
            discover the SEYOL support that suits you.
          </p>
        </div>

        {/* Main Tool */}
        <div className="stage-tool">

          <div className="stage-visual">
            <div className="stage-visual-content">
              <h3>
                Growing together,
                <br />
                every step of the way.
              </h3>

              <p>
                From pregnancy to your baby&apos;s early years,
                discover thoughtful support for your family.
              </p>
            </div>
          </div>

          <div className="stage-form-area">
            {/* Selection Tabs */}
            <div className="stage-tabs">
              <button
                type="button"
                className={mode === "edd" ? "active" : ""}
                onClick={() => handleModeChange("edd")}
              >
                Estimated Due Date
              </button>

              <button
                type="button"
                className={mode === "week" ? "active" : ""}
                onClick={() => handleModeChange("week")}
              >
                Pregnancy Week
              </button>

              <button
                type="button"
                className={mode === "baby" ? "active" : ""}
                onClick={() => handleModeChange("baby")}
              >
                Baby&apos;s Age
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              {mode === "edd" && (
                <div className="stage-field">
                  <label htmlFor="stage-edd-input">What is your estimated due date?</label>

                  <input
                    id="stage-edd-input"
                    type="date"
                    min={minEdd}
                    max={maxEdd}
                    value={edd}
                    onChange={(e) => {
                      setEdd(e.target.value);
                      setError("");
                      setShowResults(false);
                    }}
                    required
                  />
                </div>
              )}

              {mode === "week" && (
                <div className="stage-field">
                  <label id="stage-week-label" htmlFor="stage-week-select">
                    How many weeks pregnant are you?
                  </label>

                  <StageDropdownSelect
                    id="stage-week-select"
                    labelledBy="stage-week-label"
                    value={week}
                    onChange={(val) => {
                      setWeek(val);
                      setShowResults(false);
                    }}
                    options={Array.from({ length: 42 }, (_, i) => ({
                      value: String(i + 1),
                      label: `Week ${i + 1}`,
                    }))}
                  />
                </div>
              )}

              {mode === "baby" && (
                <div className="stage-field">
                  <label id="stage-age-label" htmlFor="stage-age-select">
                    How old is your baby (in months)?
                  </label>

                  <StageDropdownSelect
                    id="stage-age-select"
                    labelledBy="stage-age-label"
                    value={babyAgeMonths}
                    onChange={(val) => {
                      setBabyAgeMonths(val);
                      setError("");
                      setShowResults(true);
                    }}
                    options={[
                      { value: "0", label: "0 months (Newborn)" },
                      ...Array.from({ length: 12 }, (_, i) => {
                        const month = i + 1;
                        return {
                          value: String(month),
                          label: `${month} ${month === 1 ? "month" : "months"}`,
                        };
                      }),
                    ]}
                  />
                </div>
              )}

              {error && (
                <p className="stage-error" role="alert">
                  {error}
                </p>
              )}

              <button className="stage-submit cursor-pointer" type="submit">
                Find My Next Step <span>→</span>
              </button>
            </form>
          </div>
        </div>

        {/* Recommendations Section (Auto-scrolled on submit) */}
        {showResults && stage && (
          <div
            ref={resultsRef}
            id="stage-recommendations"
            className="stage-results scroll-mt-24"
            aria-live="polite"
          >
            <div className="stage-results-heading">
              <div>
                <h3>{stage.title}</h3>
                <p>{stage.subtitle}</p>
              </div>

              <button
                className="stage-reset cursor-pointer"
                onClick={() => setShowResults(false)}
              >
                ↻ Change details
              </button>
            </div>

            {/* Filters */}
            <div className="stage-filters">
              {[
                ["all", "All"],
                ["service", "Services"],
                ["class", "Classes"],
                ["resource", "Resources"],
                ["product", "Products"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={filter === value ? "selected" : ""}
                  onClick={() => setFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Cards */}
            <div className="stage-cards">
              {visibleItems && visibleItems.map((item) => (
                <article className="stage-card" key={item.title}>
                  <h4>{item.title}</h4>

                  {mode === "baby" && <p>{item.description}</p>}

                  <Link href={item.link}>
                    Explore More <span>↗</span>
                  </Link>
                </article>
              ))}

              {visibleItems && visibleItems.length === 0 && (
                <p className="stage-empty">
                  No recommendations in this category yet.
                </p>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

export default YourStageNextStep;
