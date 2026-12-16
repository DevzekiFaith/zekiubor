"use client";

import Link from "next/link";
import Image from "next/image";
import { HiArrowRight, HiCheck } from "react-icons/hi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { ALISA_DIVISIONS } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site-config";

export default function AlisaConsultingPage() {
  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        {/* ── VISUAL HERO ─────────────────────────────────────────────────── */}
        <section
          aria-labelledby="alisa-hero-heading"
          style={{
            background: "var(--bg-dark)",
            color: "#FFFFFF",
            paddingTop: "clamp(3rem, 7vh, 5rem)",
            paddingBottom: "clamp(3rem, 7vh, 5rem)",
          }}
        >
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "center" }}>
              <div>
                <p
                  className="ed-label"
                  style={{ color: "var(--gold-light)", marginBottom: "0.85rem" }}
                >
                  Consulting &amp; Transformation Practice
                </p>
                <h1
                  id="alisa-hero-heading"
                  className="ed-h1"
                  style={{ color: "#FFFFFF", marginBottom: "1rem" }}
                >
                  Alisa Consulting
                </h1>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(1.35rem, 2.2vw, 1.85rem)",
                    fontStyle: "italic",
                    color: "var(--gold-light)",
                    lineHeight: 1.3,
                    marginBottom: "1.25rem",
                  }}
                >
                  &ldquo;{SITE_CONFIG.consultingPractice.tagline}&rdquo;
                </p>
                <p
                  style={{
                    fontSize: "1rem",
                    color: "#CBD5E1",
                    maxWidth: "48ch",
                    lineHeight: 1.65,
                    marginBottom: "1.75rem",
                  }}
                >
                  Led by Zeki Ubor, Alisa Consulting partners with leadership teams on strategy,
                  organisational alignment, and capacity building.
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                  <Link
                    href="/contact?support=Alisa%20Consulting%20Engagement"
                    className="ed-btn ed-btn--light"
                  >
                    <span>Engage Alisa Consulting</span>
                    <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                  </Link>
                  <Link href="/expertise" className="ed-btn ed-btn--ghost-light">
                    <span>View Methodology</span>
                  </Link>
                </div>
              </div>

              <div
                style={{
                  position: "relative",
                  aspectRatio: "16 / 10",
                  borderRadius: "3px",
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.2)",
                }}
              >
                <Image
                  src="/images/team-learning-workshop.jpg"
                  alt="Alisa Consulting strategy workshop with business leaders"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 560px"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── THREE PRINCIPAL SERVICE DIVISIONS ───────────────────────────── */}
        <section
          aria-labelledby="divisions-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div className="ed-wrap">
            <div style={{ marginBottom: "2.25rem" }}>
              <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>
                Service Architecture
              </p>
              <h2 id="divisions-heading" className="ed-h2">
                Three Principal Service Divisions
              </h2>
            </div>

            <div className="ed-grid-3">
              {ALISA_DIVISIONS.map((division) => (
                <article
                  key={division.id}
                  id={division.id}
                  className="ed-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "1.25rem",
                  }}
                >
                  <div>
                    <span
                      className="ed-label"
                      style={{ color: "var(--gold)", display: "block", marginBottom: "0.45rem" }}
                    >
                      {division.number}
                    </span>
                    <h3 className="ed-h3" style={{ fontSize: "1.55rem", marginBottom: "0.6rem" }}>
                      {division.title}
                    </h3>
                    <p style={{ fontSize: "0.9375rem", color: "var(--text-muted)", marginBottom: "1.25rem" }}>
                      {division.summary}
                    </p>

                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                      {division.services.map((service) => (
                        <li
                          key={service}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.6rem",
                            fontSize: "0.9375rem",
                            color: "var(--text)",
                            fontWeight: 500,
                          }}
                        >
                          <HiCheck aria-hidden="true" style={{ color: "var(--gold)", flexShrink: 0 }} />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      background: "var(--bg-alt)",
                      borderLeft: "3px solid var(--gold-accent)",
                      padding: "0.9rem 1.05rem",
                    }}
                  >
                    <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                      {division.outcome}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── COMMUNITY & CAPACITY PARTNER (THE BECOMING INSTITUTE) ───────── */}
        <section
          id="becoming-institute"
          aria-labelledby="ecosystem-heading"
          className="ed-section"
          style={{
            borderBottom: "1px solid var(--border)",
            background: "var(--bg-alt)",
            scrollMarginTop: "6rem",
          }}
        >
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "center", marginBottom: "2.5rem" }}>
              <div>
                <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>
                  Capacity-Development Partner
                </p>
                <h2 id="ecosystem-heading" className="ed-h2" style={{ marginBottom: "0.85rem" }}>
                  Growing People Alongside Systems
                </h2>
                <p className="ed-body" style={{ marginBottom: "1rem" }}>
                  <strong>Zeki Ubor</strong> provides strategic advisory authority;{" "}
                  <strong>Alisa Consulting</strong> delivers business strategy and organisational
                  alignment; and <strong>The Becoming Institute</strong> partners on human
                  development, workforce learning, and community capacity building.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 3",
                    borderRadius: "3px",
                    overflow: "hidden",
                    border: "1px solid var(--border-strong)",
                  }}
                >
                  <Image
                    src="/paradigm-shift.jpg"
                    alt="Zeki Ubor engaging participants in a community capacity workshop"
                    fill
                    sizes="(max-width: 768px) 50vw, 280px"
                    style={{ objectFit: "cover", objectPosition: "center 20%" }}
                  />
                </div>
                <div
                  style={{
                    position: "relative",
                    aspectRatio: "4 / 3",
                    borderRadius: "3px",
                    overflow: "hidden",
                    border: "1px solid var(--border-strong)",
                  }}
                >
                  <Image
                    src="/images/executive-strategy-session.jpg"
                    alt="Executive team reviewing business frameworks together"
                    fill
                    sizes="(max-width: 768px) 50vw, 280px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              </div>
            </div>

            <div className="ed-grid-3">
              <div className="ed-card">
                <span className="ed-label" style={{ color: "var(--gold)", display: "block", marginBottom: "0.35rem" }}>
                  Personal Platform
                </span>
                <h3 className="ed-h3" style={{ marginBottom: "0.45rem" }}>
                  Zeki Ubor
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                  Thought leadership, executive speaking, and strategic advisory authority.
                </p>
              </div>

              <div className="ed-card" style={{ borderColor: "var(--navy)" }}>
                <span className="ed-label" style={{ color: "var(--navy)", display: "block", marginBottom: "0.35rem" }}>
                  Consulting Practice
                </span>
                <h3 className="ed-h3" style={{ marginBottom: "0.45rem" }}>
                  Alisa Consulting
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                  Strategy, financial modelling, organisational design, and systems delivery.
                </p>
              </div>

              <div className="ed-card">
                <span className="ed-label" style={{ color: "var(--gold)", display: "block", marginBottom: "0.35rem" }}>
                  Learning Partner
                </span>
                <h3 className="ed-h3" style={{ marginBottom: "0.45rem" }}>
                  The Becoming Institute
                </h3>
                <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
                  Human development, professional training, and institutional capacity building.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── DIRECT ENGAGEMENT CTA ───────────────────────────────────────── */}
        <section aria-labelledby="alisa-cta-heading" className="ed-section">
          <div className="ed-wrap">
            <div className="ed-panel-accent" style={{ padding: "clamp(1.75rem, 4vw, 3rem)" }}>
              <div className="ed-grid-2" style={{ alignItems: "center" }}>
                <div>
                  <h2 id="alisa-cta-heading" className="ed-h2" style={{ marginBottom: "0.5rem" }}>
                    Ready to Engage Alisa Consulting?
                  </h2>
                  <p className="ed-body">
                    Share a brief outline of your challenge to schedule an introductory call.
                  </p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                  <Link
                    href="/contact?support=Alisa%20Consulting%20Engagement"
                    className="ed-btn ed-btn--fill"
                  >
                    <span>Request Strategic Advisory</span>
                    <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                  </Link>
                  <Link href="/contact?support=Capacity%20Building" className="ed-btn">
                    <span>Inquire About Capacity Building</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
