'use client';

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFifteenMinuteCall } from "../../context/FifteenMinuteCallContext";
import "./SeyolFooter.css";

interface FooterLinkItem {
  label: string;
  url?: string;
  action?: "book-call";
  badge?: string;
}

interface FooterColumn {
  title: string;
  links: FooterLinkItem[];
}

const footerColumns: FooterColumn[] = [
  {
    title: "Explore SEYOL",
    links: [
      { label: "About Us", url: "/our-story" },
      { label: "Our Story", url: "/our-story#meet-jemma" },
      { label: "Our Approach", url: "/our-story#method" },
      { label: "Contact Us", action: "book-call" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Pregnancy Care", url: "/services/prenatal-massage-therapy" },
      { label: "Birth Support", url: "/services/birth-doula-support" },
      { label: "Postpartum Care", url: "/services/postpartum-massage-and-wrap" },
      { label: "Newborn & Baby Care", url: "/services/infant-massage-and-bath" },
    ],
  },
  {
    title: "Shop & Learn",
    links: [
      { label: "Classes", url: "/classes" },
      { label: "SEY Products", url: "/products" },
      { label: "Digital Resources", url: "/resources#shop-digital-resources" },
      { label: "Video Library", url: "/resources#video-library" },
    ],
  },
  {
    title: "Careers & Training",
    links: [
      { label: "Caregiver Training", url: "/careers#training-courses" },
      { label: "Join SEYOL", url: "/careers#apply-to-join", badge: "HIRING" },
      { label: "Affiliate Programme", url: "/products#share-sey-section" },
      { label: "FAQs", url: "/careers#caregiver-faq" },
    ],
  },
];

const legalLinks = [
  { label: "Privacy Policy", url: "/legal/privacy-policy" },
  { label: "Cookie Policy", url: "/legal/cookie-policy" },
  { label: "Product Disclaimer", url: "/legal/product-disclaimer" },
  { label: "Service Booking Terms", url: "/legal/service-booking-terms" },
  { label: "Class Terms", url: "/legal/class-terms" },
  { label: "Digital Resource Terms", url: "/legal/digital-resource-terms" },
  { label: "Employment Agency Terms", url: "/legal/employment-agency-terms" },
  { label: "Careers & Training Disclaimer", url: "/legal/careers-and-training-disclaimer" },
  { label: "Admin Portal", url: "/admin" },
];

const SeyolFooter: React.FC = () => {
  const pathname = usePathname();
  const { openCallBooking } = useFifteenMinuteCall();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  if (pathname?.startsWith('/admin') || pathname?.startsWith('/portal')) {
    return null;
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error("Subscription failed");
      }

      setStatus("success");
      setEmail("");
    } catch (error) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="seyol-footer-wrapper">
      <div className="seyol-footer-island">
        {/* Top Grid: Navigation Columns (Left) + Newsletter & Reviews (Right) */}
        <div className="seyol-footer-top-grid">
          
          {/* Left: 4 Navigation Columns */}
          <div className="seyol-nav-columns">
            {footerColumns.map((col) => (
              <div className="seyol-nav-col" key={col.title}>
                <h3 className="seyol-col-title">{col.title}</h3>
                <ul className="seyol-col-list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.action === "book-call" ? (
                        <button
                          type="button"
                          onClick={() => openCallBooking()}
                          className="seyol-col-link seyol-col-btn"
                        >
                          <span>{link.label}</span>
                          {link.badge && (
                            <span className="seyol-badge-hiring">{link.badge}</span>
                          )}
                        </button>
                      ) : (
                        <Link href={link.url || "/"} className="seyol-col-link">
                          <span>{link.label}</span>
                          {link.badge && (
                            <span className="seyol-badge-hiring">{link.badge}</span>
                          )}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Newsletter Card, Reviews, Socials & Certifications */}
          <div className="seyol-right-panel">
            {/* Newsletter Card */}
            <div className="seyol-newsletter-card">
              <h4 className="seyol-newsletter-heading">Stay in the loop</h4>
              <form onSubmit={handleSubscribe} className="seyol-newsletter-form">
                <div className="seyol-newsletter-row">
                  <input
                    type="email"
                    placeholder="Enter your email*"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Email address"
                    className="seyol-newsletter-input-field"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="seyol-newsletter-submit-btn"
                  >
                    {loading ? "Subscribing..." : "Subscribe"}
                  </button>
                </div>
                <div className="seyol-newsletter-divider" />
                <p className="seyol-newsletter-disclaimer">
                  By signing up, I agree with the{" "}
                  <Link href="/legal/privacy-policy" className="seyol-disclaimer-link">
                    data protection policy of SEYOL
                  </Link>
                  .
                </p>
              </form>

              {status === "success" && (
                <p className="seyol-feedback-success" role="status">
                  Thank you for subscribing!
                </p>
              )}

              {status === "error" && (
                <p className="seyol-feedback-error" role="alert">
                  Subscription failed. Please try again.
                </p>
              )}
            </div>

          </div>

        </div>

        {/* Lower Section: Brand Logo */}
        <div className="seyol-brand-section">
          <Link href="/" className="seyol-brand-link" aria-label="SEYOL Home">
            {/* SEYOL Typography */}
            <span className="seyol-brand-text">SEYOL</span>
          </Link>
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="seyol-bottom-bar">
          <div className="seyol-legal-links">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.url}
                className={link.label === "Admin Portal" ? "seyol-legal-link seyol-admin-link" : "seyol-legal-link"}
              >
                {link.label}
              </Link>
            ))}


          </div>

          <div className="seyol-copyright">
            © {new Date().getFullYear()} SEYOL. All rights reserved.
          </div>
        </div>

      </div>

      {/* Floating Accessibility Widget (matches the circular badge on bottom left) */}
      <button
        type="button"
        aria-label="Accessibility options"
        className="seyol-accessibility-pill"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="seyol-acc-icon"
        >
          <circle cx="12" cy="4" r="2" fill="currentColor" stroke="none" />
          <path d="M4 7h16M12 7v7m-3.5 5L12 14l3.5 5" />
        </svg>
      </button>
    </footer>
  );
};

export { SeyolFooter };
export default SeyolFooter;
