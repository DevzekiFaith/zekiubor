"use client";

import Link from "next/link";
import { HiArrowRight, HiCheck } from "react-icons/hi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { EXPERTISE_AREAS } from "@/lib/content";

export default function ExpertisePage() {
  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="expertise-heading"
          style={{
            background: "var(--bg-alt)",
            borderBottom: "1px solid var(--border)",
            paddingTop: "clamp(3rem, 7vh, 5.5rem)",
            paddingBottom: "clamp(3rem, 7vh, 5rem)",
          }}
        >
          <div className="ed-wrap">
            <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.85rem" }}>
              Core Areas of Expertise
            </p>
            <h1 id="expertise-heading" className="ed-h1" style={{ maxWidth: "22ch", marginBottom: "1.5rem" }}>
              Structured Solutions for Complex Business Challenges.
            </h1>
            <p className="ed-body" style={{ maxWidth: "64ch", fontSize: "1.0625rem", marginBottom: "2rem" }}>
              Every advisory engagement is organised around four interdependent practice areas
              delivered through{" "}
              <Link
                href="/alisa-consulting"
                style={{ color: "var(--navy)", fontWeight: 600, textDecoration: "underline" }}
              >
                Alisa Consulting
              </Link>
              . Each area addresses a specific structural problem with defined deliverables and
              measurable organisational value.
            </p>

            {/* Quick Anchor Navigation */}
            <nav aria-label="Expertise sections" style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem" }}>
              {EXPERTISE_AREAS.map((area) => (
                <a
                  key={area.id}
                  href={`#${area.id}`}
                  className="ed-btn"
                  style={{ padding: "0.55rem 1rem", fontSize: "0.75rem", background: "#FFFFFF" }}
                >
                  <span>
                    {area.number}. {area.shortTitle}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* ── FOUR PRACTICE AREAS ─────────────────────────────────────────── */}
        <section aria-label="Detailed expertise areas" className="ed-section">
          <div className="ed-wrap" style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            {EXPERTISE_AREAS.map((area) => (
              <article
                key={area.id}
                id={area.id}
                style={{
                  border: "1px solid var(--border-strong)",
                  background: "#FFFFFF",
                  borderRadius: "2px",
                  overflow: "hidden",
                  scrollMarginTop: "6rem",
                }}
              >
                {/* Header Band */}
                <div
                  style={{
                    background: "var(--bg-dark)",
                    color: "#FFFFFF",
                    padding: "clamp(1.5rem, 3vw, 2.5rem)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        color: "var(--gold-light)",
                        marginBottom: "0.4rem",
                      }}
                    >
                      Practice Area {area.number}
                    </span>
                    <h2
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(1.65rem, 2.8vw, 2.35rem)",
                        fontWeight: 600,
                        color: "#FFFFFF",
                        lineHeight: 1.15,
                      }}
                    >
                      {area.title}
                    </h2>
                  </div>

                  <Link
                    href={`/contact?challenge=${encodeURIComponent(area.title)}`}
                    className="ed-btn ed-btn--light"
                    style={{ fontSize: "0.75rem", padding: "0.65rem 1.15rem" }}
                  >
                    <span>Discuss This Area</span>
                    <HiArrowRight aria-hidden="true" style={{ width: 13, height: 13 }} />
                  </Link>
                </div>

                {/* 4-Part Breakdown */}
                <div
                  className="ed-grid-2"
                  style={{
                    padding: "clamp(1.5rem, 3.5vw, 2.75rem)",
                    gap: "2rem 3rem",
                  }}
                >
                  <div>
                    <h3
                      className="ed-label"
                      style={{ color: "var(--navy)", marginBottom: "0.65rem" }}
                    >
                      1. The Business Problem
                    </h3>
                    <p className="ed-body">{area.businessProblem}</p>
                  </div>

                  <div>
                    <h3
                      className="ed-label"
                      style={{ color: "var(--navy)", marginBottom: "0.65rem" }}
                    >
                      2. The Strategic Intervention
                    </h3>
                    <p className="ed-body">{area.strategicIntervention}</p>
                  </div>

                  <div>
                    <h3
                      className="ed-label"
                      style={{ color: "var(--navy)", marginBottom: "0.75rem" }}
                    >
                      3. Expected Deliverables
                    </h3>
                    <ul
                      style={{
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.65rem",
                      }}
                    >
                      {area.expectedDeliverables.map((deliv) => (
                        <li
                          key={deliv}
                          style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "0.65rem",
                            fontSize: "0.9375rem",
                            color: "var(--text-muted)",
                            lineHeight: 1.55,
                          }}
                        >
                          <span
                            style={{
                              marginTop: "0.2rem",
                              width: 17,
                              height: 17,
                              borderRadius: "2px",
                              background: "rgba(176, 132, 37, 0.14)",
                              color: "var(--gold)",
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <HiCheck aria-hidden="true" style={{ width: 12, height: 12 }} />
                          </span>
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    style={{
                      background: "var(--bg-alt)",
                      borderLeft: "3px solid var(--gold-accent)",
                      padding: "1.35rem 1.5rem",
                    }}
                  >
                    <h3
                      className="ed-label"
                      style={{ color: "var(--gold)", marginBottom: "0.65rem" }}
                    >
                      4. Organisational Value
                    </h3>
                    <p style={{ fontSize: "0.95rem", color: "var(--text)", lineHeight: 1.7 }}>
                      {area.organisationalValue}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── ENGAGEMENT CTA ──────────────────────────────────────────────── */}
        <section
          aria-labelledby="expertise-cta-heading"
          className="ed-section"
          style={{ borderTop: "1px solid var(--border)", background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <div className="ed-panel-accent" style={{ padding: "clamp(2rem, 5vw, 3.5rem)" }}>
              <div className="ed-grid-2" style={{ alignItems: "center" }}>
                <div>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.65rem" }}>
                    Alisa Consulting Delivery
                  </p>
                  <h2 id="expertise-cta-heading" className="ed-h2" style={{ marginBottom: "0.85rem" }}>
                    Ready to Address Structural Gaps in Your Business?
                  </h2>
                  <p className="ed-body">
                    Engage Zeki Ubor and the Alisa Consulting team for a focused assessment and
                    tailored advisory engagement.
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                  <Link href="/contact" className="ed-btn ed-btn--fill">
                    <span>Request Strategic Advisory</span>
                    <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                  </Link>
                  <Link href="/alisa-consulting" className="ed-btn">
                    <span>Explore Alisa Consulting</span>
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
