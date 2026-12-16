"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiArrowRight, HiCheck } from "react-icons/hi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {
  HeroEntrance,
  Reveal,
  EASE_EDITORIAL,
} from "@/components/Motion/MotionPrimitives";
import { EXPERTISE_AREAS } from "@/lib/content";

export default function ExpertisePage() {
  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        {/* ── VISUAL HERO ─────────────────────────────────────────────────── */}
        <section
          aria-labelledby="expertise-heading"
          style={{
            background: "var(--bg-alt)",
            borderBottom: "1px solid var(--border)",
            paddingTop: "clamp(2.75rem, 6vh, 4.5rem)",
            paddingBottom: "clamp(2.75rem, 6vh, 4.5rem)",
          }}
        >
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "center" }}>
              <div>
                <HeroEntrance delay={0.04}>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
                    Core Areas of Expertise
                  </p>
                </HeroEntrance>
                <HeroEntrance delay={0.1}>
                  <h1 id="expertise-heading" className="ed-h1" style={{ marginBottom: "1rem" }}>
                    Practical Strategy, Structure &amp; Execution.
                  </h1>
                </HeroEntrance>
                <HeroEntrance delay={0.16}>
                  <p className="ed-body" style={{ marginBottom: "1.5rem", maxWidth: "52ch" }}>
                    Four focused advisory pillars delivered through{" "}
                    <Link
                      href="/alisa-consulting"
                      style={{ color: "var(--navy)", fontWeight: 600, textDecoration: "underline" }}
                    >
                      Alisa Consulting
                    </Link>
                    —clear problems, practical interventions, measurable value.
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.22}>
                  <nav
                    aria-label="Expertise sections"
                    style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}
                  >
                    {EXPERTISE_AREAS.map((area) => (
                      <a
                        key={area.id}
                        href={`#${area.id}`}
                        className="ed-btn"
                        style={{
                          padding: "0.5rem 0.9rem",
                          fontSize: "0.75rem",
                          background: "#FFFFFF",
                        }}
                      >
                        <span>
                          {area.number}. {area.shortTitle}
                        </span>
                      </a>
                    ))}
                  </nav>
                </HeroEntrance>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
                className="ed-photo-zoom"
                style={{
                  position: "relative",
                  aspectRatio: "16 / 10",
                  borderRadius: "3px",
                  overflow: "hidden",
                  border: "1px solid var(--border-strong)",
                  boxShadow: "0 18px 36px -18px rgba(15, 23, 42, 0.18)",
                }}
              >
                <Image
                  src="/hero-masterclass.jpg"
                  alt="Zeki Ubor speaking on business strategy and leadership at a masterclass"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 560px"
                  style={{ objectFit: "cover", objectPosition: "center 20%" }}
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── FOUR PRACTICE AREAS (CRISP & SCANNABLE) ─────────────────────── */}
        <section aria-label="Detailed expertise areas" className="ed-section">
          <div className="ed-wrap" style={{ display: "flex", flexDirection: "column", gap: "2.25rem" }}>
            {EXPERTISE_AREAS.map((area, idx) => (
              <Reveal key={area.id} delay={idx * 0.05}>
                <article
                  id={area.id}
                  style={{
                    border: "1px solid var(--border-strong)",
                    background: "#FFFFFF",
                    borderRadius: "3px",
                    overflow: "hidden",
                    scrollMarginTop: "6rem",
                  }}
                >
                  <div
                    style={{
                      background: "var(--bg-dark)",
                      color: "#FFFFFF",
                      padding: "clamp(1.25rem, 2.5vw, 2rem)",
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
                          marginBottom: "0.3rem",
                        }}
                      >
                        Pillar {area.number}
                      </span>
                      <h2
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "clamp(1.5rem, 2.4vw, 2.1rem)",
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
                      style={{ fontSize: "0.75rem", padding: "0.6rem 1.05rem" }}
                    >
                      <span>Discuss This Area</span>
                      <HiArrowRight aria-hidden="true" style={{ width: 13, height: 13 }} />
                    </Link>
                  </div>

                  <div
                    className="ed-grid-2"
                    style={{
                      padding: "clamp(1.35rem, 3vw, 2.25rem)",
                      gap: "1.5rem 2.5rem",
                    }}
                  >
                    <div>
                      <h3 className="ed-label" style={{ color: "var(--navy)", marginBottom: "0.45rem" }}>
                        Business Problem
                      </h3>
                      <p className="ed-body">{area.businessProblem}</p>
                    </div>

                    <div>
                      <h3 className="ed-label" style={{ color: "var(--navy)", marginBottom: "0.45rem" }}>
                        Strategic Intervention
                      </h3>
                      <p className="ed-body">{area.strategicIntervention}</p>
                    </div>

                    <div>
                      <h3 className="ed-label" style={{ color: "var(--navy)", marginBottom: "0.6rem" }}>
                        Deliverables
                      </h3>
                      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        {area.expectedDeliverables.map((deliv) => (
                          <li
                            key={deliv}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "0.6rem",
                              fontSize: "0.9375rem",
                              color: "var(--text-muted)",
                            }}
                          >
                            <HiCheck aria-hidden="true" style={{ color: "var(--gold)", flexShrink: 0 }} />
                            <span>{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      style={{
                        background: "var(--bg-alt)",
                        borderLeft: "3px solid var(--gold-accent)",
                        padding: "1.15rem 1.35rem",
                      }}
                    >
                      <h3 className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.45rem" }}>
                        Organisational Value
                      </h3>
                      <p style={{ fontSize: "0.95rem", color: "var(--text)", lineHeight: 1.6 }}>
                        {area.organisationalValue}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── CTA ─────────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="expertise-cta-heading"
          className="ed-section"
          style={{ borderTop: "1px solid var(--border)", background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <Reveal>
              <div className="ed-panel-accent" style={{ padding: "clamp(1.75rem, 4vw, 3rem)" }}>
                <div className="ed-grid-2" style={{ alignItems: "center" }}>
                  <div>
                    <h2 id="expertise-cta-heading" className="ed-h2" style={{ marginBottom: "0.5rem" }}>
                      Ready to Solve a Structural Challenge?
                    </h2>
                    <p className="ed-body">
                      Connect with Zeki Ubor and Alisa Consulting to plan your next step.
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
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
