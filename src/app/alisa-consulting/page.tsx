"use client";

import Link from "next/link";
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
        {/* ── HERO: DISTINCT COMMERCIAL PRACTICE IDENTITY ─────────────────── */}
        <section
          aria-labelledby="alisa-hero-heading"
          style={{
            background: "var(--bg-dark)",
            color: "#FFFFFF",
            paddingTop: "clamp(3.5rem, 8vh, 6rem)",
            paddingBottom: "clamp(3.5rem, 8vh, 6rem)",
          }}
        >
          <div className="ed-wrap">
            <p
              className="ed-label"
              style={{ color: "var(--gold-light)", marginBottom: "1rem" }}
            >
              Management Consulting &amp; Transformation Practice
            </p>
            <h1
              id="alisa-hero-heading"
              className="ed-h1"
              style={{ color: "#FFFFFF", maxWidth: "18ch", marginBottom: "1.5rem" }}
            >
              Alisa Consulting
            </h1>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.45rem, 2.6vw, 2.15rem)",
                fontStyle: "italic",
                color: "var(--gold-light)",
                maxWidth: "36ch",
                lineHeight: 1.3,
                marginBottom: "1.5rem",
              }}
            >
              &ldquo;{SITE_CONFIG.consultingPractice.tagline}&rdquo;
            </p>
            <p
              style={{
                fontSize: "1.0625rem",
                color: "#CBD5E1",
                maxWidth: "62ch",
                lineHeight: 1.7,
                marginBottom: "2.25rem",
              }}
            >
              Alisa Consulting is the commercial consulting practice led by Zeki Ubor. We partner
              with founders, boards, executive teams, and growing institutions to diagnose
              operational bottlenecks, strengthen financial visibility, align organisational
              structures, and build workforce capability.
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
                <span>Review Technical Methodology</span>
              </Link>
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
            <div style={{ marginBottom: "3rem" }}>
              <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
                Service Architecture
              </p>
              <h2 id="divisions-heading" className="ed-h2" style={{ marginBottom: "0.85rem" }}>
                Three Principal Service Divisions
              </h2>
              <p className="ed-body" style={{ maxWidth: "60ch" }}>
                Each division addresses a distinct layer of enterprise performance—from strategic
                direction and financial modelling to operating systems and people capability.
              </p>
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
                    gap: "1.5rem",
                  }}
                >
                  <div>
                    <span
                      className="ed-label"
                      style={{ color: "var(--gold)", display: "block", marginBottom: "0.6rem" }}
                    >
                      {division.number}
                    </span>
                    <h3 className="ed-h3" style={{ fontSize: "1.65rem", marginBottom: "0.85rem" }}>
                      {division.title}
                    </h3>
                    <p className="ed-body" style={{ marginBottom: "1.5rem" }}>
                      {division.summary}
                    </p>

                    <h4
                      className="ed-label"
                      style={{ color: "var(--navy)", marginBottom: "0.85rem" }}
                    >
                      Core Capabilities
                    </h4>
                    <ul
                      style={{
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.65rem",
                      }}
                    >
                      {division.services.map((service) => (
                        <li
                          key={service}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.65rem",
                            fontSize: "0.95rem",
                            color: "var(--text)",
                            fontWeight: 500,
                          }}
                        >
                          <span
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: "2px",
                              background: "var(--navy)",
                              color: "#FFFFFF",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <HiCheck aria-hidden="true" style={{ width: 12, height: 12 }} />
                          </span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      background: "var(--bg-alt)",
                      borderLeft: "3px solid var(--gold-accent)",
                      padding: "1rem 1.15rem",
                    }}
                  >
                    <span className="ed-label" style={{ display: "block", marginBottom: "0.3rem" }}>
                      Target Outcome
                    </span>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
                      {division.outcome}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── BRAND RELATIONSHIP & THE BECOMING INSTITUTE ─────────────────── */}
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
            <div style={{ marginBottom: "2.5rem" }}>
              <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
                Brand &amp; Partner Architecture
              </p>
              <h2 id="ecosystem-heading" className="ed-h2" style={{ marginBottom: "0.85rem" }}>
                Distinct Roles Across Advisory and Capacity Building
              </h2>
              <p className="ed-body" style={{ maxWidth: "62ch" }}>
                Our platform maintains clear boundaries between personal advisory authority,
                commercial consulting delivery, and human-development partnership.
              </p>
            </div>

            <div className="ed-grid-3">
              <div className="ed-card">
                <span className="ed-label" style={{ color: "var(--gold)", display: "block", marginBottom: "0.5rem" }}>
                  Personal Platform
                </span>
                <h3 className="ed-h3" style={{ marginBottom: "0.75rem" }}>
                  Zeki Ubor
                </h3>
                <p className="ed-body">
                  Personal professional identity, strategic expertise, executive thought leadership,
                  and advisory authority across business transformation and enterprise development.
                </p>
              </div>

              <div className="ed-card" style={{ borderColor: "var(--navy)" }}>
                <span className="ed-label" style={{ color: "var(--navy)", display: "block", marginBottom: "0.5rem" }}>
                  Consulting Practice
                </span>
                <h3 className="ed-h3" style={{ marginBottom: "0.75rem" }}>
                  Alisa Consulting
                </h3>
                <p className="ed-body">
                  The dedicated consulting firm delivering business strategy, financial modelling,
                  organisational alignment, operating systems design, and institutional advisory.
                </p>
              </div>

              <div className="ed-card">
                <span className="ed-label" style={{ color: "var(--gold)", display: "block", marginBottom: "0.5rem" }}>
                  Capacity-Development Partner
                </span>
                <h3 className="ed-h3" style={{ marginBottom: "0.75rem" }}>
                  The Becoming Institute
                </h3>
                <p className="ed-body">
                  A strategic human-development, professional learning, and institutional
                  capacity-development partner supporting leadership readiness and workforce growth
                  alongside Alisa Consulting.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── DIRECT ENGAGEMENT CTA ───────────────────────────────────────── */}
        <section aria-labelledby="alisa-cta-heading" className="ed-section">
          <div className="ed-wrap">
            <div className="ed-panel-accent" style={{ padding: "clamp(2rem, 5vw, 4rem)" }}>
              <div className="ed-grid-2" style={{ alignItems: "center" }}>
                <div>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
                    Engage Alisa Consulting
                  </p>
                  <h2 id="alisa-cta-heading" className="ed-h2" style={{ marginBottom: "1rem" }}>
                    Partner With Us to Strengthen Strategy, Structure, and Performance
                  </h2>
                  <p className="ed-body">
                    Submit a brief outline of your organisation&apos;s goals or operational
                    challenges to schedule an initial diagnostic conversation.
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
