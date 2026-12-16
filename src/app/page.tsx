"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { FaLinkedinIn } from "react-icons/fa";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { CORE_COMPETENCIES, ALISA_DIVISIONS, INSIGHT_ARTICLES } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site-config";

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
};

const learningShowcase = [
  {
    src: "/images/team-learning-workshop.jpg",
    alt: "Leadership team collaborating around a strategy table during a workshop",
    title: "Collaborative Team Alignment",
    caption: "Structuring roles, workflows, and shared accountability.",
  },
  {
    src: "/hero-masterclass.jpg",
    alt: "Zeki Ubor facilitating an executive strategy and leadership session",
    title: "Executive & Leadership Sessions",
    caption: "Practical insight for founders and senior teams.",
  },
  {
    src: "/images/executive-strategy-session.jpg",
    alt: "Business leaders reviewing financial models and strategic plans together",
    title: "Strategy & Financial Clarity",
    caption: "Turning data into confident growth decisions.",
  },
];

const conciseCompetencies: Record<string, string> = {
  "01": "Diagnosing structural gaps and guiding businesses through focused transformation.",
  "02": "Turning ambition into clear strategic plans and measurable priorities.",
  "03": "Building practical financial models and commercial growth frameworks.",
  "04": "Designing reporting structures and operating systems that scale reliably.",
};

export default function Home() {
  const featuredInsights = INSIGHT_ARTICLES.slice(0, 3);

  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        {/* ── 1. WELCOMING EXECUTIVE HERO ─────────────────────────────────── */}
        <section
          aria-labelledby="hero-heading"
          style={{
            background: "linear-gradient(180deg, #FFFFFF 0%, #F8F9FA 100%)",
            borderBottom: "1px solid var(--border)",
            paddingTop: "clamp(2.5rem, 6vh, 4.5rem)",
            paddingBottom: "clamp(2.75rem, 6vh, 4.75rem)",
          }}
        >
          <div className="ed-wrap">
            <div className="ed-grid-2" style={{ alignItems: "center" }}>
              <div>
                <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "1rem" }}>
                  Zeki Ubor &middot; Strategy &amp; Transformation
                </p>

                <h1 id="hero-heading" className="ed-h1" style={{ marginBottom: "1.25rem" }}>
                  Helping Businesses, People, and Systems Grow Together.
                </h1>

                <p
                  className="ed-body"
                  style={{
                    fontSize: "clamp(1rem, 1.2vw, 1.125rem)",
                    marginBottom: "1.75rem",
                    maxWidth: "48ch",
                  }}
                >
                  Business Strategist and Organisational Transformation Consultant partnering with
                  leaders through{" "}
                  <Link
                    href="/alisa-consulting"
                    style={{
                      color: "var(--navy)",
                      fontWeight: 600,
                      textDecoration: "underline",
                      textUnderlineOffset: "3px",
                    }}
                  >
                    Alisa Consulting
                  </Link>
                  .
                </p>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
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
                    <FaLinkedinIn aria-hidden="true" style={{ width: 13, height: 13 }} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "center" }}>
                <div
                  style={{
                    width: "100%",
                    maxWidth: 420,
                    background: "#FFFFFF",
                    border: "1px solid var(--border-strong)",
                    padding: "0.65rem",
                    borderRadius: "2px",
                    boxShadow: "0 18px 40px -18px rgba(15, 23, 42, 0.14)",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "4 / 5",
                      width: "100%",
                      overflow: "hidden",
                      background: "var(--bg-dark)",
                    }}
                  >
                    <Image
                      src="/user-about.jpg"
                      alt="Zeki Ubor — Business Strategist and Organisational Transformation Consultant"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 420px"
                      style={{ objectFit: "cover", objectPosition: "center top" }}
                    />
                  </div>
                  <div
                    style={{
                      padding: "0.85rem 0.5rem 0.35rem",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: "1rem",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.2rem",
                          fontWeight: 600,
                          color: "var(--text)",
                        }}
                      >
                        Zeki Ubor
                      </div>
                      <div style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
                        Principal Strategist, Alisa Consulting
                      </div>
                    </div>
                    <span className="ed-label" style={{ color: "var(--gold)" }}>
                      Lagos &middot; Global
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. TEAM LEARNING & COLLABORATION IN PRACTICE ────────────────── */}
        <section
          aria-labelledby="learning-showcase-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "#FFFFFF" }}
        >
          <div className="ed-wrap">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "2.25rem",
              }}
            >
              <div>
                <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>
                  Working Together
                </p>
                <h2 id="learning-showcase-heading" className="ed-h2">
                  Strategy Built With Your Team, Not Just For Them
                </h2>
              </div>
              <Link href="/about" className="ed-btn">
                <span>About Zeki Ubor</span>
                <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
              </Link>
            </div>

            <div className="ed-grid-3">
              {learningShowcase.map((item) => (
                <motion.figure
                  key={item.src}
                  {...fadeUp}
                  style={{
                    border: "1px solid var(--border)",
                    background: "var(--bg-alt)",
                    borderRadius: "2px",
                    overflow: "hidden",
                    margin: 0,
                  }}
                >
                  <div style={{ position: "relative", aspectRatio: "16 / 10", width: "100%" }}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
                      style={{ objectFit: "cover", objectPosition: "center 25%" }}
                    />
                  </div>
                  <figcaption style={{ padding: "1.15rem 1.25rem" }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.3rem",
                        fontWeight: 600,
                        color: "var(--text)",
                        marginBottom: "0.3rem",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                      {item.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. CORE AREAS OF EXPERTISE (CONCISE 4-PILLAR VIEW) ──────────── */}
        <section
          aria-labelledby="competencies-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "2.25rem",
              }}
            >
              <div>
                <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>
                  Core Expertise
                </p>
                <h2 id="competencies-heading" className="ed-h2">
                  Where We Create Practical Value
                </h2>
              </div>
              <Link href="/expertise" className="ed-btn">
                <span>Explore Full Expertise</span>
                <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
              </Link>
            </div>

            <div className="ed-grid-4">
              {CORE_COMPETENCIES.map((item) => (
                <motion.article key={item.number} {...fadeUp} className="ed-card">
                  <span
                    style={{
                      display: "block",
                      fontFamily: "var(--font-display)",
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      color: "var(--gold)",
                      marginBottom: "0.65rem",
                    }}
                  >
                    {item.number}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.3rem",
                      fontWeight: 600,
                      lineHeight: 1.2,
                      color: "var(--text)",
                      marginBottom: "0.6rem",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
                    {conciseCompetencies[item.number] ?? item.summary}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4. ALISA CONSULTING & CAPACITY PARTNER ──────────────────────── */}
        <section
          aria-labelledby="alisa-intro-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "#FFFFFF" }}
        >
          <div className="ed-wrap">
            <div className="ed-surface-navy" style={{ padding: "clamp(2rem, 5vw, 3.5rem)" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  flexWrap: "wrap",
                  gap: "1.5rem",
                  marginBottom: "2.25rem",
                }}
              >
                <div>
                  <p
                    className="ed-label"
                    style={{ color: "var(--gold-light)", marginBottom: "0.6rem" }}
                  >
                    Our Consulting Practice
                  </p>
                  <h2
                    id="alisa-intro-heading"
                    className="ed-h2"
                    style={{ color: "#FFFFFF", marginBottom: "0.6rem" }}
                  >
                    Alisa Consulting
                  </h2>
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(1.25rem, 2vw, 1.65rem)",
                      fontStyle: "italic",
                      color: "var(--gold-light)",
                      maxWidth: "42ch",
                    }}
                  >
                    &ldquo;{SITE_CONFIG.consultingPractice.tagline}&rdquo;
                  </p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                  <Link href="/alisa-consulting" className="ed-btn ed-btn--light">
                    <span>Explore Alisa Consulting</span>
                    <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                  </Link>
                  <Link href="/contact" className="ed-btn ed-btn--ghost-light">
                    <span>Request Advisory</span>
                  </Link>
                </div>
              </div>

              <div className="ed-grid-3" style={{ marginBottom: "1.75rem" }}>
                {ALISA_DIVISIONS.map((div) => (
                  <div
                    key={div.id}
                    style={{
                      border: "1px solid rgba(255, 255, 255, 0.16)",
                      background: "rgba(255, 255, 255, 0.04)",
                      padding: "1.35rem",
                      borderRadius: "2px",
                    }}
                  >
                    <span
                      style={{
                        display: "block",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "var(--gold-light)",
                        marginBottom: "0.4rem",
                      }}
                    >
                      {div.number}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.35rem",
                        fontWeight: 600,
                        color: "#FFFFFF",
                        marginBottom: "0.45rem",
                      }}
                    >
                      {div.title}
                    </h3>
                    <p style={{ fontSize: "0.875rem", color: "#CBD5E1", lineHeight: 1.55 }}>
                      {div.outcome}
                    </p>
                  </div>
                ))}
              </div>

              <p style={{ fontSize: "0.9rem", color: "#CBD5E1" }}>
                Capacity-building and leadership learning programmes are supported with{" "}
                <strong style={{ color: "#FFFFFF" }}>The Becoming Institute</strong> as our
                human-development partner.
              </p>
            </div>
          </div>
        </section>

        {/* ── 5. SELECTED THOUGHT LEADERSHIP ──────────────────────────────── */}
        <section
          aria-labelledby="insights-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-end",
                flexWrap: "wrap",
                gap: "1rem",
                marginBottom: "2.25rem",
              }}
            >
              <div>
                <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>
                  Insights
                </p>
                <h2 id="insights-heading" className="ed-h2">
                  Selected Thought Leadership
                </h2>
              </div>
              <Link href="/insights" className="ed-btn">
                <span>All Articles</span>
                <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
              </Link>
            </div>

            <div className="ed-grid-3">
              {featuredInsights.map((article) => (
                <article
                  key={article.slug}
                  className="ed-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "1rem",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "0.5rem",
                        marginBottom: "0.75rem",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "var(--gold)",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                        }}
                      >
                        {article.category}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-subtle)" }}>
                        {article.readTime}
                      </span>
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.35rem",
                        fontWeight: 600,
                        lineHeight: 1.25,
                        color: "var(--text)",
                        marginBottom: "0.65rem",
                      }}
                    >
                      <Link
                        href={`/insights/${article.slug}`}
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.55 }}>
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    href={`/insights/${article.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "var(--navy)",
                      textDecoration: "none",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                    }}
                  >
                    <span>Read Article</span>
                    <HiArrowRight aria-hidden="true" style={{ width: 13, height: 13 }} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. WELCOMING ENGAGEMENT CTA ─────────────────────────────────── */}
        <section
          aria-labelledby="home-cta-heading"
          className="ed-section"
          style={{ background: "#FFFFFF" }}
        >
          <div className="ed-wrap">
            <div className="ed-panel-accent" style={{ padding: "clamp(2rem, 5vw, 3.25rem)" }}>
              <div className="ed-grid-2" style={{ alignItems: "center" }}>
                <div>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>
                    Start a Conversation
                  </p>
                  <h2 id="home-cta-heading" className="ed-h2" style={{ marginBottom: "0.75rem" }}>
                    Ready to Build a Stronger Organisation?
                  </h2>
                  <p className="ed-body">
                    Reach out to discuss strategy, team alignment, or organisational capacity
                    building.
                  </p>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                  <Link href="/contact" className="ed-btn ed-btn--fill">
                    <span>Request Strategic Advisory</span>
                    <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                  </Link>
                  <Link href="/contact?topic=transformation" className="ed-btn">
                    <span>Discuss Organisational Transformation</span>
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
