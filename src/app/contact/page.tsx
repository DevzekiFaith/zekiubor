"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiArrowRight, HiCheckCircle, HiMail } from "react-icons/hi";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {
  HeroEntrance,
  Reveal,
  StaggerGrid,
  StaggerCard,
  EASE_EDITORIAL,
} from "@/components/Motion/MotionPrimitives";
import { Toaster, toast } from "react-hot-toast";
import { SITE_CONFIG } from "@/lib/site-config";

const challengeOptions = [
  "Enterprise Strategy & Growth Planning",
  "Organisational Structure & Alignment",
  "Financial Modelling & Commercial Feasibility",
  "Operating Systems & Performance Improvement",
  "Workforce & Institutional Capacity Building",
  "Executive Advisory & Turnaround Support",
];

const supportOptions = [
  "Business Assessment & Diagnosis",
  "Strategic Advisory Retainer",
  "Organisational Transformation Engagement (Alisa Consulting)",
  "Financial Model & Business Development Package",
  "Leadership & Workforce Capacity Building",
  "Executive Briefing / Speaking",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    organisation: "",
    email: "",
    challengeNature: challengeOptions[0],
    supportType: supportOptions[0],
    projectDescription: "",
    website: "",
  });
  const [formStartedAt] = useState(() => Date.now());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const challengeParam = params.get("challenge");
    const supportParam = params.get("support");
    const topicParam = params.get("topic");

    if (challengeParam) {
      setFormData((prev) => ({ ...prev, challengeNature: challengeParam }));
    } else if (topicParam === "transformation") {
      setFormData((prev) => ({
        ...prev,
        challengeNature: "Organisational Structure & Alignment",
      }));
    }

    if (supportParam) {
      const matched = supportOptions.find((opt) =>
        opt.toLowerCase().includes(supportParam.toLowerCase())
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, supportType: matched }));
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.organisation.trim() ||
      !formData.email.trim() ||
      !formData.projectDescription.trim()
    ) {
      toast.error("Please complete all required fields before submitting.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          submittedAfterMs: Date.now() - formStartedAt,
        }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitted(true);
        toast.success("Consultation request received.");
        setFormData({
          name: "",
          organisation: "",
          email: "",
          challengeNature: challengeOptions[0],
          supportType: supportOptions[0],
          projectDescription: "",
          website: "",
        });
      } else {
        toast.error(
          data.error ||
            `Unable to submit automatically. Please email ${SITE_CONFIG.email} directly.`
        );
      }
    } catch {
      toast.error(`Connection error. Please email ${SITE_CONFIG.email} directly.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#0F172A",
            color: "#FFFFFF",
            fontSize: "14px",
            borderRadius: "2px",
          },
        }}
      />
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="contact-heading"
          style={{
            background: "var(--bg-alt)",
            borderBottom: "1px solid var(--border)",
            paddingTop: "clamp(3rem, 7vh, 5rem)",
            paddingBottom: "clamp(2.5rem, 6vh, 4rem)",
          }}
        >
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "center" }}>
              <div>
                <HeroEntrance delay={0.04}>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
                    Consultation &amp; Advisory Desk
                  </p>
                </HeroEntrance>
                <HeroEntrance delay={0.1}>
                  <h1 id="contact-heading" className="ed-h1" style={{ marginBottom: "1rem" }}>
                    Let&apos;s Discuss Your Next Move.
                  </h1>
                </HeroEntrance>
                <HeroEntrance delay={0.16}>
                  <p className="ed-body" style={{ maxWidth: "48ch" }}>
                    Submit a quick consultation brief for Zeki Ubor and Alisa Consulting, or reach
                    out via email, LinkedIn, or WhatsApp.
                  </p>
                </HeroEntrance>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.14, ease: EASE_EDITORIAL }}
                className="ed-photo-zoom"
                style={{
                  position: "relative",
                  aspectRatio: "16 / 10",
                  borderRadius: "3px",
                  overflow: "hidden",
                  border: "1px solid var(--border-strong)",
                }}
              >
                <Image
                  src="/images/tedx-speaking.jpg"
                  alt="Zeki Ubor speaking on stage"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 540px"
                  style={{ objectFit: "cover", objectPosition: "center 20%" }}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── FORM & DIRECT CHANNELS ──────────────────────────────────────── */}
        <section aria-label="Consultation form and contact details" className="ed-section">
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "start" }}>
              <Reveal>
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                    role="status"
                    aria-live="polite"
                    className="ed-panel-accent"
                    style={{ padding: "2.5rem", textAlign: "left" }}
                  >
                    <HiCheckCircle
                      aria-hidden="true"
                      style={{ width: 42, height: 42, color: "#15803D", marginBottom: "1rem" }}
                    />
                    <h2 className="ed-h2" style={{ marginBottom: "0.85rem" }}>
                      Consultation Request Received
                    </h2>
                    <p className="ed-body" style={{ marginBottom: "1.75rem" }}>
                      Thank you for reaching out. Your enquiry has been routed to Zeki Ubor and the
                      Alisa Consulting advisory team. We review all submissions confidentially and
                      typically respond within one to two business days.
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="ed-btn ed-btn--fill"
                      >
                        Submit Another Enquiry
                      </button>
                      <Link href="/alisa-consulting" className="ed-btn">
                        Explore Alisa Consulting
                      </Link>
                    </div>
                  </motion.div>
                ) : (
                  <div
                    style={{
                      border: "1px solid var(--border-strong)",
                      background: "#FFFFFF",
                      padding: "clamp(1.5rem, 4vw, 2.5rem)",
                      borderRadius: "2px",
                    }}
                  >
                    <h2 className="ed-h3" style={{ marginBottom: "0.5rem" }}>
                      Consultation Enquiry Form
                    </h2>
                    <p className="ed-body" style={{ fontSize: "0.9rem", marginBottom: "1.75rem" }}>
                      Fields marked with * are required.
                    </p>

                    <form
                      onSubmit={handleSubmit}
                      noValidate
                      style={{ display: "flex", flexDirection: "column", gap: "1.35rem" }}
                    >
                      <div
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          left: "-9999px",
                          width: 1,
                          height: 1,
                          overflow: "hidden",
                        }}
                      >
                        <label htmlFor="contact-website">Leave this field blank</label>
                        <input
                          id="contact-website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={formData.website}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, website: e.target.value }))
                          }
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-name" className="ed-label-field">
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, name: e.target.value }))
                          }
                          className="ed-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-organisation" className="ed-label-field">
                          Organisation *
                        </label>
                        <input
                          id="contact-organisation"
                          name="organisation"
                          type="text"
                          required
                          autoComplete="organization"
                          placeholder="Company or institution name"
                          value={formData.organisation}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, organisation: e.target.value }))
                          }
                          className="ed-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="ed-label-field">
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="name@organisation.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          className="ed-input"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-challenge" className="ed-label-field">
                          Nature of Business Challenge *
                        </label>
                        <select
                          id="contact-challenge"
                          name="challengeNature"
                          value={formData.challengeNature}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, challengeNature: e.target.value }))
                          }
                          className="ed-select"
                        >
                          {challengeOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-support" className="ed-label-field">
                          Type of Support Required *
                        </label>
                        <select
                          id="contact-support"
                          name="supportType"
                          value={formData.supportType}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, supportType: e.target.value }))
                          }
                          className="ed-select"
                        >
                          {supportOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="contact-description" className="ed-label-field">
                          Brief Project Description *
                        </label>
                        <textarea
                          id="contact-description"
                          name="projectDescription"
                          rows={5}
                          required
                          placeholder="Outline your business context, key challenges, timeline, or desired outcomes..."
                          value={formData.projectDescription}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              projectDescription: e.target.value,
                            }))
                          }
                          className="ed-textarea"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="ed-btn ed-btn--fill"
                        style={{
                          width: "100%",
                          opacity: isSubmitting ? 0.65 : 1,
                        }}
                      >
                        <span>
                          {isSubmitting ? "Submitting Consultation Request..." : "Request Consultation"}
                        </span>
                        <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                      </button>
                    </form>
                  </div>
                )}
              </Reveal>

              <StaggerGrid style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <StaggerCard>
                  <div className="ed-card">
                    <span className="ed-label" style={{ color: "var(--gold)", display: "block", marginBottom: "0.5rem" }}>
                      Professional Email
                    </span>
                    <h2 className="ed-h3" style={{ marginBottom: "0.5rem" }}>
                      Direct Advisory Correspondence
                    </h2>
                    <p className="ed-body" style={{ fontSize: "0.9375rem", marginBottom: "1rem" }}>
                      For executive advisory mandates, board briefings, or institutional proposals:
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="ed-btn"
                      style={{ width: "100%", justifyContent: "space-between" }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                        <HiMail aria-hidden="true" style={{ width: 16, height: 16 }} />
                        <span>{SITE_CONFIG.email}</span>
                      </span>
                      <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                    </a>
                  </div>
                </StaggerCard>

                <StaggerCard>
                  <div className="ed-card">
                    <span className="ed-label" style={{ color: "var(--gold)", display: "block", marginBottom: "0.5rem" }}>
                      Executive Network
                    </span>
                    <h2 className="ed-h3" style={{ marginBottom: "0.5rem" }}>
                      Connect on LinkedIn
                    </h2>
                    <p className="ed-body" style={{ fontSize: "0.9375rem", marginBottom: "1rem" }}>
                      Follow Zeki Ubor&apos;s ongoing commentary on enterprise strategy, governance,
                      and organisational systems.
                    </p>
                    <a
                      href={SITE_CONFIG.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ed-btn ed-btn--gold"
                      style={{ width: "100%", justifyContent: "space-between" }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                        <FaLinkedinIn aria-hidden="true" style={{ width: 15, height: 15 }} />
                        <span>Connect on LinkedIn</span>
                      </span>
                      <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                    </a>
                  </div>
                </StaggerCard>

                <StaggerCard>
                  <div className="ed-card">
                    <span className="ed-label" style={{ color: "var(--gold)", display: "block", marginBottom: "0.5rem" }}>
                      Mobile-Friendly Direct Line
                    </span>
                    <h2 className="ed-h3" style={{ marginBottom: "0.5rem" }}>
                      WhatsApp Advisory Desk
                    </h2>
                    <p className="ed-body" style={{ fontSize: "0.9375rem", marginBottom: "1rem" }}>
                      Reach out directly on mobile to coordinate an introductory call or clarify
                      consulting scope.
                    </p>
                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                        "Hello Zeki, I would like to discuss a business challenge and explore working with Alisa Consulting."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ed-btn"
                      style={{ width: "100%", justifyContent: "space-between" }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                        <FaWhatsapp aria-hidden="true" style={{ width: 16, height: 16, color: "#15803D" }} />
                        <span>WhatsApp ({SITE_CONFIG.phoneDisplay})</span>
                      </span>
                      <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                    </a>
                  </div>
                </StaggerCard>

                <StaggerCard hoverLift={false}>
                  <div className="ed-surface-alt" style={{ padding: "1.5rem" }}>
                    <div className="ed-grid-2" style={{ gap: "1.25rem" }}>
                      <div>
                        <span className="ed-label" style={{ display: "block", marginBottom: "0.25rem" }}>
                          Operating Base
                        </span>
                        <span style={{ fontWeight: 600, fontSize: "0.95rem" }}>Lagos, Nigeria</span>
                        <span style={{ display: "block", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
                          Advisory across Africa &amp; international markets
                        </span>
                      </div>
                      <div>
                        <span className="ed-label" style={{ display: "block", marginBottom: "0.25rem" }}>
                          Consulting Practice
                        </span>
                        <Link
                          href="/alisa-consulting"
                          style={{ fontWeight: 600, fontSize: "0.95rem", color: "var(--navy)", textDecoration: "underline" }}
                        >
                          Alisa Consulting
                        </Link>
                        <span style={{ display: "block", fontSize: "0.8125rem", color: "var(--text-muted)" }}>
                          Confidential client handling
                        </span>
                      </div>
                    </div>
                  </div>
                </StaggerCard>
              </StaggerGrid>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
