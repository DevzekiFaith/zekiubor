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
  StaggerGrid,
  StaggerCard,
  EASE_EDITORIAL,
} from "@/components/Motion/MotionPrimitives";
import { CORE_COMPETENCIES } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site-config";

const strategicApproach = [
  {
    step: "01",
    title: "Diagnose",
    description: "Spot commercial, financial, and structural bottlenecks early.",
  },
  {
    step: "02",
    title: "Align",
    description: "Connect strategic goals with unit economics and cash reality.",
  },
  {
    step: "03",
    title: "Structure",
    description: "Clarify roles, reporting lines, and repeatable workflows.",
  },
  {
    step: "04",
    title: "Equip",
    description: "Build team capability through Alisa Consulting & The Becoming Institute.",
  },
];

const momentsInAction = [
  {
    src: "/images/tedx-speaking.jpg",
    alt: "Zeki Ubor delivering a keynote talk on a red circular stage",
    label: "Keynote Stage",
  },
  {
    src: "/paradigm-shift.jpg",
    alt: "Zeki Ubor speaking with a microphone in a community workshop",
    label: "Community Impact",
  },
  {
    src: "/hero-masterclass.jpg",
    alt: "Zeki Ubor speaking at an executive masterclass podium",
    label: "Public Speaking",
  },
  {
    src: "/images/executive-strategy-session.jpg",
    alt: "Leaders reviewing business strategy and financial charts together",
    label: "Advisory Sessions",
  },
];

export default function AboutPage() {
  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="about-heading"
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
                    About Zeki Ubor
                  </p>
                </HeroEntrance>
                <HeroEntrance delay={0.1}>
                  <h1 id="about-heading" className="ed-h1" style={{ marginBottom: "1rem" }}>
                    Connecting Strategy, People, and Real-World Execution.
                  </h1>
                </HeroEntrance>
                <HeroEntrance delay={0.16}>
                  <p className="ed-body" style={{ marginBottom: "1.5rem", maxWidth: "52ch" }}>
                    Business Strategist, Organisational Transformation Consultant, and Enterprise
                    Development Professional leading advisory through{" "}
                    <Link
                      href="/alisa-consulting"
                      style={{ color: "var(--navy)", fontWeight: 600, textDecoration: "underline" }}
                    >
                      Alisa Consulting
                    </Link>
                    .
                  </p>
                </HeroEntrance>
                <HeroEntrance delay={0.22}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                    <Link href="/contact" className="ed-btn ed-btn--fill">
                      <span>Invite or Engage Zeki</span>
                      <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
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
                </HeroEntrance>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
                className="ed-photo-zoom"
                style={{
                  border: "1px solid var(--border-strong)",
                  padding: "0.65rem",
                  background: "#FFFFFF",
                  borderRadius: "3px",
                  maxWidth: 420,
                  justifySelf: "center",
                  width: "100%",
                  boxShadow: "0 18px 40px -18px rgba(15, 23, 42, 0.16)",
                }}
              >
                <div style={{ position: "relative", aspectRatio: "4 / 5", width: "100%", overflow: "hidden" }}>
                  <Image
                    src="/user-about.jpg"
                    alt="Portrait of Zeki Ubor"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 420px"
                    style={{ objectFit: "cover", objectPosition: "center top" }}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── VISUAL GALLERY: COMMUNITY, PUBLIC SPEAKING & STAGE ──────────── */}
        <section
          aria-labelledby="about-gallery-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div className="ed-wrap">
            <Reveal>
              <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>
                In the Room &amp; On Stage
              </p>
              <h2 id="about-gallery-heading" className="ed-h2" style={{ marginBottom: "2rem" }}>
                Speaking, Community &amp; Leadership Work
              </h2>
            </Reveal>

            <StaggerGrid className="ed-grid-4">
              {momentsInAction.map((item) => (
                <StaggerCard key={item.src}>
                  <figure
                    className="ed-photo-zoom"
                    style={{
                      border: "1px solid var(--border)",
                      borderRadius: "3px",
                      overflow: "hidden",
                      background: "var(--bg-alt)",
                      margin: 0,
                    }}
                  >
                    <div style={{ position: "relative", aspectRatio: "4 / 3", width: "100%", overflow: "hidden" }}>
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                        style={{ objectFit: "cover", objectPosition: "center 20%" }}
                      />
                    </div>
                    <figcaption
                      style={{
                        padding: "0.85rem 1rem",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        color: "var(--navy)",
                      }}
                    >
                      {item.label}
                    </figcaption>
                  </figure>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* ── CONCISE STORY & PHILOSOPHY ──────────────────────────────────── */}
        <section
          aria-labelledby="background-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "center" }}>
              <Reveal style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <p className="ed-label" style={{ color: "var(--gold)" }}>
                  Background &amp; Philosophy
                </p>
                <h2 id="background-heading" className="ed-h2">
                  From Structural Thinking to Enterprise Growth
                </h2>
                <p className="ed-body">
                  Trained in architectural thinking before moving into business strategy and
                  enterprise development, Zeki views organisations as living systems. When strategy,
                  numbers, and people align, growth stops feeling chaotic.
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.6rem",
                    marginTop: "0.25rem",
                  }}
                >
                  {[
                    "Practical clarity over abstract theory",
                    "Commercial advisory delivered via Alisa Consulting",
                    "People & leadership learning partnered with The Becoming Institute",
                  ].map((point) => (
                    <li
                      key={point}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                        fontSize: "0.95rem",
                        color: "var(--text)",
                        fontWeight: 500,
                      }}
                    >
                      <HiCheck aria-hidden="true" style={{ color: "var(--gold)", flexShrink: 0 }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="ed-card" style={{ borderLeft: "4px solid var(--navy)" }}>
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.35rem, 2vw, 1.7rem)",
                      fontWeight: 600,
                      lineHeight: 1.35,
                      color: "var(--text)",
                      marginBottom: "0.85rem",
                    }}
                  >
                    &ldquo;Sustainable performance comes from aligning strategy, financial discipline,
                    organisational structure, and human capability.&rdquo;
                  </p>
                  <p className="ed-label" style={{ color: "var(--gold)" }}>
                    Zeki Ubor
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── STRATEGIC APPROACH & COMPETENCIES ───────────────────────────── */}
        <section
          aria-labelledby="approach-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div className="ed-wrap">
            <Reveal>
              <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>
                Strategic Approach
              </p>
              <h2 id="approach-heading" className="ed-h2" style={{ marginBottom: "2rem" }}>
                Four Steps From Diagnosis to Results
              </h2>
            </Reveal>

            <StaggerGrid className="ed-grid-4" style={{ marginBottom: "3.5rem" }}>
              {strategicApproach.map((item) => (
                <StaggerCard key={item.step}>
                  <article className="ed-card" style={{ height: "100%" }}>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.65rem",
                        fontWeight: 700,
                        color: "var(--gold)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {item.step}
                    </div>
                    <h3 className="ed-h3" style={{ fontSize: "1.25rem", marginBottom: "0.45rem" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
                      {item.description}
                    </p>
                  </article>
                </StaggerCard>
              ))}
            </StaggerGrid>

            <StaggerGrid className="ed-grid-2" style={{ gap: "1.25rem" }}>
              {CORE_COMPETENCIES.map((comp) => (
                <StaggerCard key={comp.number}>
                  <div className="ed-surface-alt" style={{ padding: "1.25rem 1.5rem", height: "100%" }}>
                    <span className="ed-label" style={{ color: "var(--gold)" }}>
                      {comp.number} &middot; Core Competency
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.3rem",
                        fontWeight: 600,
                        marginTop: "0.25rem",
                        marginBottom: "0.35rem",
                      }}
                    >
                      {comp.title}
                    </h3>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>{comp.summary}</p>
                  </div>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* ── CTA ─────────────────────────────────────────────────────────── */}
        <section aria-labelledby="about-cta-heading" className="ed-section">
          <div className="ed-wrap">
            <Reveal>
              <div className="ed-panel-accent" style={{ padding: "clamp(1.75rem, 4vw, 3rem)" }}>
                <div className="ed-grid-2" style={{ alignItems: "center" }}>
                  <div>
                    <h2 id="about-cta-heading" className="ed-h2" style={{ marginBottom: "0.5rem" }}>
                      Work With Zeki Ubor &amp; Alisa Consulting
                    </h2>
                    <p className="ed-body">
                      Reach out for strategic advisory, transformation projects, or speaking.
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
