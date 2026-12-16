"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { FaLinkedinIn } from "react-icons/fa";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import {
  HeroEntrance,
  Reveal,
  StaggerGrid,
  StaggerCard,
  EASE_EDITORIAL,
} from "@/components/Motion/MotionPrimitives";
import { CORE_COMPETENCIES, INSIGHT_ARTICLES } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site-config";

const stageAndCommunityGallery = [
  {
    src: "/images/tedx-speaking.jpg",
    alt: "Zeki Ubor speaking on stage at a TEDx-style keynote event",
    tag: "TEDx & Keynote Stage",
    title: "Big Ideas, Practical Strategy",
  },
  {
    src: "/paradigm-shift.jpg",
    alt: "Zeki Ubor speaking with a microphone to a community audience in a workshop room",
    tag: "Community Engagement",
    title: "In the Community",
  },
  {
    src: "/hero-masterclass.jpg",
    alt: "Zeki Ubor public speaking at a leadership masterclass podium",
    tag: "Public Speaking",
    title: "Executive Masterclasses",
  },
  {
    src: "/images/team-learning-workshop.jpg",
    alt: "Diverse leadership team collaborating around a strategy boardroom table",
    tag: "Team Learning",
    title: "Collaborative Workshops",
  },
];

const conciseCompetencies: Record<string, string> = {
  "01": "Turn structural bottlenecks into clear growth momentum.",
  "02": "Convert vision into practical plans and measurable priorities.",
  "03": "Ground expansion in clear financial models and unit economics.",
  "04": "Build structures and operating systems teams can run smoothly.",
};

export default function Home() {
  const featuredInsights = INSIGHT_ARTICLES.slice(0, 3);

  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        {/* ── 1. LIVELY, WELCOMING HERO ───────────────────────────────────── */}
        <section
          aria-labelledby="hero-heading"
          style={{
            background: "linear-gradient(180deg, #FFFFFF 0%, #F8F9FA 100%)",
            borderBottom: "1px solid var(--border)",
            paddingTop: "clamp(2.5rem, 6vh, 4.25rem)",
            paddingBottom: "clamp(2.75rem, 6vh, 4.5rem)",
          }}
        >
          <div className="ed-wrap">
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.35fr] gap-8 lg:gap-12 items-center">
              <div>
                <HeroEntrance delay={0.04}>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.9rem" }}>
                    Zeki Ubor &middot; Strategist &amp; Speaker
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.1}>
                  <h1 id="hero-heading" className="ed-h1" style={{ marginBottom: "1.1rem" }}>
                    Helping Businesses, People, and Systems Thrive Together.
                  </h1>
                </HeroEntrance>

                <HeroEntrance delay={0.16}>
                  <p
                    className="ed-body"
                    style={{
                      fontSize: "1.0625rem",
                      marginBottom: "1.65rem",
                      maxWidth: "44ch",
                    }}
                  >
                    Business Strategist &amp; Organisational Transformation Consultant advising leaders
                    through{" "}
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
                </HeroEntrance>

                <HeroEntrance delay={0.22}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                    <Link href="/contact" className="ed-btn ed-btn--fill">
                      <span>Discuss a Challenge</span>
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
                </HeroEntrance>
              </div>

              {/* Right: Large Feature TEDx Keynote Stage Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.14, ease: EASE_EDITORIAL }}
                whileHover={{ y: -4 }}
                className="ed-photo-zoom"
                style={{
                  position: "relative",
                  aspectRatio: "16 / 10",
                  width: "100%",
                  borderRadius: "4px",
                  overflow: "hidden",
                  border: "1px solid var(--border-strong)",
                  boxShadow: "0 24px 48px -18px rgba(15, 23, 42, 0.25)",
                }}
              >
                <Image
                  src="/images/tedx-speaking.jpg"
                  alt="Zeki Ubor speaking on stage at a TEDx-style keynote event"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 760px"
                  style={{ objectFit: "cover", objectPosition: "center 18%" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(15,23,42,0.75) 0%, transparent 45%)",
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "space-between",
                    padding: "1.25rem 1.5rem",
                  }}
                >
                  <span style={{ color: "#FFFFFF", fontWeight: 600, fontSize: "0.95rem" }}>
                    Keynote &amp; Stage Speaking
                  </span>
                  <span
                    style={{
                      color: "var(--gold-light)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                    }}
                  >
                    Lagos &middot; Global
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── 2. IN ACTION: STAGE, COMMUNITY & TEAM LEARNING ──────────────── */}
        <section
          aria-labelledby="gallery-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "#FFFFFF" }}
        >
          <div className="ed-wrap">
            <Reveal>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  flexWrap: "wrap",
                  gap: "1rem",
                  marginBottom: "2rem",
                }}
              >
                <div>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.45rem" }}>
                    In Action
                  </p>
                  <h2 id="gallery-heading" className="ed-h2">
                    On Stage, in the Community &amp; With Teams
                  </h2>
                </div>
                <Link href="/about" className="ed-btn">
                  <span>Meet Zeki Ubor</span>
                  <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                </Link>
              </div>
            </Reveal>

            <StaggerGrid className="ed-grid-4">
              {stageAndCommunityGallery.map((item) => (
                <StaggerCard key={item.src}>
                  <figure
                    className="ed-photo-zoom"
                    style={{
                      border: "1px solid var(--border)",
                      background: "var(--bg-alt)",
                      borderRadius: "3px",
                      overflow: "hidden",
                      margin: 0,
                      height: "100%",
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
                    <figcaption style={{ padding: "1rem 1.1rem" }}>
                      <span
                        style={{
                          display: "block",
                          fontSize: "0.6875rem",
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: "var(--gold)",
                          marginBottom: "0.25rem",
                        }}
                      >
                        {item.tag}
                      </span>
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.2rem",
                          fontWeight: 600,
                          color: "var(--text)",
                        }}
                      >
                        {item.title}
                      </h3>
                    </figcaption>
                  </figure>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* ── 3. CORE EXPERTISE (SHORT & SCANNABLE) ───────────────────────── */}
        <section
          aria-labelledby="competencies-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <Reveal>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  flexWrap: "wrap",
                  gap: "1rem",
                  marginBottom: "2rem",
                }}
              >
                <div>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.45rem" }}>
                    Expertise
                  </p>
                  <h2 id="competencies-heading" className="ed-h2">
                    How We Help Organisations Grow
                  </h2>
                </div>
                <Link href="/expertise" className="ed-btn">
                  <span>View All Pillars</span>
                  <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                </Link>
              </div>
            </Reveal>

            <StaggerGrid className="ed-grid-4">
              {CORE_COMPETENCIES.map((item) => (
                <StaggerCard key={item.number}>
                  <article className="ed-card" style={{ height: "100%" }}>
                    <span
                      style={{
                        display: "block",
                        fontFamily: "var(--font-display)",
                        fontSize: "1.35rem",
                        fontWeight: 700,
                        color: "var(--gold)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {item.number}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.25rem",
                        fontWeight: 600,
                        lineHeight: 1.2,
                        color: "var(--text)",
                        marginBottom: "0.5rem",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                      {conciseCompetencies[item.number] ?? item.summary}
                    </p>
                  </article>
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* ── 4. SELECTED THOUGHT LEADERSHIP ──────────────────────────────── */}
        <section
          aria-labelledby="insights-heading"
          className="ed-section"
          style={{ borderBottom: "1px solid var(--border)", background: "#FFFFFF" }}
        >
          <div className="ed-wrap">
            <Reveal>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                  flexWrap: "wrap",
                  gap: "1rem",
                  marginBottom: "2rem",
                }}
              >
                <div>
                  <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.45rem" }}>
                    Insights
                  </p>
                  <h2 id="insights-heading" className="ed-h2">
                    Latest Articles &amp; Notes
                  </h2>
                </div>
                <Link href="/insights" className="ed-btn">
                  <span>Read All Insights</span>
                  <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                </Link>
              </div>
            </Reveal>

            <StaggerGrid className="ed-grid-3">
              {featuredInsights.map((article) => (
                <StaggerCard key={article.slug}>
                  <article
                    className="ed-card"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      gap: "0.9rem",
                      height: "100%",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          display: "block",
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "var(--gold)",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          marginBottom: "0.6rem",
                        }}
                      >
                        {article.category} &middot; {article.readTime}
                      </span>
                      <h3
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "1.35rem",
                          fontWeight: 600,
                          lineHeight: 1.25,
                          color: "var(--text)",
                          marginBottom: "0.5rem",
                        }}
                      >
                        <Link
                          href={`/insights/${article.slug}`}
                          style={{ color: "inherit", textDecoration: "none" }}
                        >
                          {article.title}
                        </Link>
                      </h3>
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
                </StaggerCard>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* ── 5. INVITING ENGAGEMENT CTA ──────────────────────────────────── */}
        <section
          aria-labelledby="home-cta-heading"
          className="ed-section"
          style={{ background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <Reveal>
              <div className="ed-panel-accent" style={{ padding: "clamp(1.75rem, 4vw, 3rem)" }}>
                <div className="ed-grid-2" style={{ alignItems: "center" }}>
                  <div>
                    <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.45rem" }}>
                      Let&apos;s Talk
                    </p>
                    <h2 id="home-cta-heading" className="ed-h2" style={{ marginBottom: "0.5rem" }}>
                      Ready to Build Something Stronger?
                    </h2>
                    <p className="ed-body">
                      Book a consultation, invite Zeki to speak, or engage Alisa Consulting.
                    </p>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
                    <Link href="/contact" className="ed-btn ed-btn--fill">
                      <span>Request Advisory</span>
                      <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                    </Link>
                    <Link href="/contact?topic=transformation" className="ed-btn">
                      <span>Discuss Transformation</span>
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
