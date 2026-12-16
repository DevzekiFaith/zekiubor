"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiArrowRight, HiCheck } from "react-icons/hi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { CORE_COMPETENCIES } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site-config";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
};

const strategicApproach = [
  {
    step: "01",
    title: "Structured Diagnosis",
    description:
      "Every engagement begins with an objective review of commercial performance, financial drivers, decision bottlenecks, and organisational structure—separating root causes from operational symptoms.",
  },
  {
    step: "02",
    title: "Strategic & Financial Alignment",
    description:
      "Priorities are tested against unit economics, capital requirements, and realistic execution capacity so strategic plans remain commercially sound.",
  },
  {
    step: "03",
    title: "Systems & Structure Design",
    description:
      "Reporting lines, role accountabilities, operating procedures, and performance indicators are redesigned so the organisation can execute consistently.",
  },
  {
    step: "04",
    title: "Implementation & Capability Transfer",
    description:
      "Advisory support extends into rollout governance and leadership capability building—working with Alisa Consulting and The Becoming Institute where workforce development is required.",
  },
];

const capabilityHighlights = [
  "Business assessment, structural diagnosis, and strategic planning for growth-stage and established enterprises",
  "Driver-based financial modelling, scenario planning, and commercial feasibility analysis",
  "Organisational restructuring, role clarity, and accountability design",
  "Business operating systems, workflow standardisation, and performance management frameworks",
  "Leadership alignment, executive advisory, and institutional capacity development",
];

export default function AboutPage() {
  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        {/* ── PAGE HEADER ─────────────────────────────────────────────────── */}
        <section
          aria-labelledby="about-heading"
          style={{
            background: "var(--bg-alt)",
            borderBottom: "1px solid var(--border)",
            paddingTop: "clamp(3rem, 7vh, 5.5rem)",
            paddingBottom: "clamp(3rem, 7vh, 5rem)",
          }}
        >
          <div className="ed-wrap">
            <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.85rem" }}>
              About Zeki Ubor
            </p>
            <h1 id="about-heading" className="ed-h1" style={{ maxWidth: "22ch", marginBottom: "1.5rem" }}>
              Strategy Grounded in Structure, Financial Discipline, and Execution.
            </h1>
            <p className="ed-body" style={{ maxWidth: "62ch", fontSize: "1.0625rem" }}>
              Zeki Ubor is a Business Strategist, Organisational Transformation Consultant, and
              Enterprise Development Professional. He advises business leaders on how to align
              commercial strategy, financial intelligence, organisational structure, and people
              systems for sustainable performance.
            </p>
          </div>
        </section>

        {/* ── PROFESSIONAL BACKGROUND & PORTRAIT ──────────────────────────── */}
        <section
          aria-labelledby="background-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "center" }}>
              <div
                style={{
                  border: "1px solid var(--border-strong)",
                  padding: "0.75rem",
                  background: "#FFFFFF",
                  borderRadius: "2px",
                  maxWidth: 480,
                }}
              >
                <div style={{ position: "relative", aspectRatio: "4 / 5", width: "100%", overflow: "hidden" }}>
                  <Image
                    src="/user-about.jpg"
                    alt="Zeki Ubor — Business Strategist and Organisational Transformation Consultant"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 480px"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </div>
              </div>

              <motion.div {...fadeUp} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <p className="ed-label" style={{ color: "var(--gold)" }}>
                  Professional Background
                </p>
                <h2 id="background-heading" className="ed-h2">
                  From Structural Discipline to Enterprise Transformation
                </h2>
                <p className="ed-body">
                  Trained in architectural thinking before moving into management strategy and
                  enterprise development, Zeki Ubor approaches businesses as integrated systems.
                  Just as a physical structure relies on sound foundations, load-bearing alignment,
                  and disciplined engineering, an enterprise endures when its strategy, finances,
                  people, and operating workflows reinforce one another.
                </p>
                <p className="ed-body">
                  His advisory work focuses on helping founders, executives, and institutional teams
                  identify where growth has outpaced internal structure—whether in strategic
                  direction, financial modelling, governance, or day-to-day operational execution—and
                  building practical frameworks to close those gaps.
                </p>
                <p className="ed-body">
                  Zeki delivers consulting and transformation mandates through{" "}
                  <Link
                    href="/alisa-consulting"
                    style={{ color: "var(--navy)", fontWeight: 600, textDecoration: "underline" }}
                  >
                    Alisa Consulting
                  </Link>
                  , while collaborating with{" "}
                  <Link
                    href="/alisa-consulting#becoming-institute"
                    style={{ color: "var(--navy)", fontWeight: 600, textDecoration: "underline" }}
                  >
                    The Becoming Institute
                  </Link>{" "}
                  on human development, professional learning, and institutional capacity building.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── CONSULTING PHILOSOPHY ───────────────────────────────────────── */}
        <section
          aria-labelledby="philosophy-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "start" }}>
              <div>
                <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
                  Consulting Philosophy
                </p>
                <h2 id="philosophy-heading" className="ed-h2" style={{ marginBottom: "1.25rem" }}>
                  Practical Clarity Over Abstract Theory
                </h2>
                <p className="ed-body">
                  Effective consulting does not end with a presentation deck. It equips leadership
                  with a clear understanding of business trade-offs, a coherent operating model, and
                  systems that teams can run after the engagement concludes.
                </p>
              </div>

              <div className="ed-card" style={{ borderLeft: "4px solid var(--navy)" }}>
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.55rem",
                    fontWeight: 600,
                    lineHeight: 1.35,
                    color: "var(--text)",
                    marginBottom: "1rem",
                  }}
                >
                  &ldquo;Sustainable performance is rarely achieved by pushing people harder inside a
                  broken system. It comes from aligning strategy, structure, financial intelligence,
                  and capability.&rdquo;
                </p>
                <p className="ed-label" style={{ color: "var(--gold)" }}>
                  Zeki Ubor
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── STRATEGIC APPROACH ──────────────────────────────────────────── */}
        <section
          aria-labelledby="approach-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div className="ed-wrap">
            <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
              Strategic Approach
            </p>
            <h2 id="approach-heading" className="ed-h2" style={{ marginBottom: "2.5rem" }}>
              How Engagements Move from Diagnosis to Implementation
            </h2>

            <div className="ed-grid-4">
              {strategicApproach.map((item) => (
                <article key={item.step} className="ed-card">
                  <div
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.75rem",
                      fontWeight: 700,
                      color: "var(--gold)",
                      marginBottom: "0.85rem",
                    }}
                  >
                    {item.step}
                  </div>
                  <h3 className="ed-h3" style={{ fontSize: "1.3rem", marginBottom: "0.75rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.9375rem", color: "var(--text-muted)", lineHeight: 1.65 }}>
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── AREAS OF EXPERTISE & CAPABILITY PROFILE ─────────────────────── */}
        <section
          aria-labelledby="capability-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "start" }}>
              <div>
                <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
                  Demonstrable Capabilities
                </p>
                <h2 id="capability-heading" className="ed-h2" style={{ marginBottom: "1.25rem" }}>
                  Core Focus &amp; Practical Experience
                </h2>
                <p className="ed-body" style={{ marginBottom: "1.75rem" }}>
                  Across advisory mandates, executive workshops, and institutional engagements,
                  Zeki&apos;s work concentrates on five interconnected capabilities that strengthen
                  commercial resilience and execution quality.
                </p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
                  {capabilityHighlights.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.75rem",
                        fontSize: "0.95rem",
                        color: "var(--text-muted)",
                        lineHeight: 1.6,
                      }}
                    >
                      <span
                        style={{
                          marginTop: "0.25rem",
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
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {CORE_COMPETENCIES.map((comp) => (
                  <div key={comp.number} className="ed-card" style={{ padding: "1.35rem 1.5rem" }}>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        color: "var(--gold)",
                        letterSpacing: "0.12em",
                        marginBottom: "0.35rem",
                      }}
                    >
                      COMPETENCY {comp.number}
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.35rem",
                        fontWeight: 600,
                        color: "var(--text)",
                        marginBottom: "0.4rem",
                      }}
                    >
                      {comp.title}
                    </h3>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                      {comp.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ─────────────────────────────────────────────────────────── */}
        <section aria-labelledby="about-cta-heading" className="ed-section">
          <div className="ed-wrap">
            <div className="ed-panel-accent" style={{ padding: "clamp(2rem, 5vw, 3.5rem)" }}>
              <div className="ed-grid-2" style={{ alignItems: "center" }}>
                <div>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.65rem" }}>
                    Engagement Pathways
                  </p>
                  <h2 id="about-cta-heading" className="ed-h2" style={{ marginBottom: "0.85rem" }}>
                    Work With Zeki Ubor &amp; Alisa Consulting
                  </h2>
                  <p className="ed-body">
                    Explore our four structured practice areas or initiate a direct consultation
                    regarding your organisation&apos;s strategic priorities.
                  </p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                  <Link href="/contact" className="ed-btn ed-btn--fill">
                    <span>Discuss a Business Challenge</span>
                    <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                  </Link>
                  <Link href="/alisa-consulting" className="ed-btn">
                    <span>Explore Alisa Consulting</span>
                  </Link>
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ed-btn ed-btn--gold"
                  >
                    <span>Connect on LinkedIn</span>
                  </a>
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
