"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiArrowRight, HiSearch, HiShare, HiCheck } from "react-icons/hi";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { HeroEntrance, EASE_EDITORIAL } from "@/components/Motion/MotionPrimitives";
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  InsightCategory,
} from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site-config";

export default function InsightsPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory | "All">("All");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INSIGHT_ARTICLES.filter((article) => {
      const matchesCategory =
        selectedCategory === "All" || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.keyTakeaways.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory]);

  const handleCopyLink = async (slug: string) => {
    const url = `${SITE_CONFIG.domain}/insights/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2200);
    } catch {
      // Fallback ignored if clipboard permission is blocked
    }
  };

  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        {/* ── HERO ────────────────────────────────────────────────────────── */}
        <section
          aria-labelledby="insights-page-heading"
          style={{
            background: "var(--bg-alt)",
            borderBottom: "1px solid var(--border)",
            paddingTop: "clamp(3rem, 7vh, 5.5rem)",
            paddingBottom: "clamp(2.5rem, 6vh, 4.5rem)",
          }}
        >
          <div className="ed-wrap">
            <HeroEntrance delay={0.04}>
              <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.85rem" }}>
                Knowledge &amp; Thought Leadership
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.1}>
              <h1 id="insights-page-heading" className="ed-h1" style={{ maxWidth: "22ch", marginBottom: "1.25rem" }}>
                Insights for Founders, Executives, and Institutions.
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.16}>
              <p className="ed-body" style={{ maxWidth: "62ch", fontSize: "1.0625rem" }}>
                Practical perspectives on enterprise transformation, enterprise development,
                organisational design, leadership decision-making, financial intelligence, and
                workforce capability.
              </p>
            </HeroEntrance>
          </div>
        </section>

        {/* ── SEARCH & CATEGORY FILTER BAR ────────────────────────────────── */}
        <section
          aria-label="Filter articles"
          style={{
            borderBottom: "1px solid var(--border)",
            background: "#FFFFFF",
            paddingTop: "1.75rem",
            paddingBottom: "1.75rem",
          }}
        >
          <div className="ed-wrap">
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div style={{ maxWidth: 460, position: "relative" }}>
                <label htmlFor="insights-search" className="ed-label-field">
                  Search Insights
                </label>
                <div style={{ position: "relative" }}>
                  <HiSearch
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      left: "0.9rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: 18,
                      height: 18,
                      color: "var(--text-subtle)",
                    }}
                  />
                  <input
                    id="insights-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by topic, keyword, or framework..."
                    className="ed-input"
                    style={{ paddingLeft: "2.6rem" }}
                  />
                </div>
              </div>

              <div
                role="group"
                aria-label="Filter by category"
                style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem" }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  aria-pressed={selectedCategory === "All"}
                  className={selectedCategory === "All" ? "ed-btn ed-btn--fill" : "ed-btn"}
                  style={{ padding: "0.5rem 0.95rem", fontSize: "0.75rem" }}
                >
                  All Topics ({INSIGHT_ARTICLES.length})
                </button>
                {INSIGHT_CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      type="button"
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={active}
                      className={active ? "ed-btn ed-btn--fill" : "ed-btn"}
                      style={{ padding: "0.5rem 0.95rem", fontSize: "0.75rem" }}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── ARTICLES GRID WITH SMOOTH FILTER ANIMATION ──────────────────── */}
        <section aria-label="Articles list" className="ed-section">
          <div className="ed-wrap">
            {filteredArticles.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="ed-surface-alt"
                style={{ padding: "3rem", textAlign: "center" }}
              >
                <h2 className="ed-h3" style={{ marginBottom: "0.75rem" }}>
                  No matching articles found
                </h2>
                <p className="ed-body" style={{ marginBottom: "1.5rem" }}>
                  Try clearing your search term or selecting another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCategory("All");
                  }}
                  className="ed-btn ed-btn--fill"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <motion.div layout className="ed-grid-2" style={{ gap: "2rem" }}>
                <AnimatePresence mode="popLayout">
                  {filteredArticles.map((article) => {
                    const articleUrl = `${SITE_CONFIG.domain}/insights/${article.slug}`;
                    const linkedInShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      articleUrl
                    )}`;
                    const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                      article.title
                    )}&url=${encodeURIComponent(articleUrl)}`;

                    return (
                      <motion.article
                        key={article.slug}
                        layout
                        initial={{ opacity: 0, y: 14, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                        className="ed-card"
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          gap: "1.5rem",
                        }}
                      >
                        <div>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "0.75rem",
                              flexWrap: "wrap",
                              marginBottom: "0.85rem",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "0.75rem",
                                fontWeight: 700,
                                color: "var(--gold)",
                                textTransform: "uppercase",
                                letterSpacing: "0.08em",
                              }}
                            >
                              {article.category}
                            </span>
                            <span style={{ fontSize: "0.75rem", color: "var(--text-subtle)" }}>
                              {article.readTime}
                            </span>
                          </div>

                          <h2
                            style={{
                              fontFamily: "var(--font-display)",
                              fontSize: "clamp(1.45rem, 2.2vw, 1.85rem)",
                              fontWeight: 600,
                              lineHeight: 1.2,
                              marginBottom: "0.85rem",
                              color: "var(--text)",
                            }}
                          >
                            <Link
                              href={`/insights/${article.slug}`}
                              style={{ color: "inherit", textDecoration: "none" }}
                            >
                              {article.title}
                            </Link>
                          </h2>

                          <p className="ed-body" style={{ marginBottom: "1rem" }}>
                            {article.excerpt}
                          </p>

                          <div
                            style={{
                              borderTop: "1px solid var(--border)",
                              paddingTop: "0.85rem",
                            }}
                          >
                            <span
                              className="ed-label"
                              style={{ display: "block", marginBottom: "0.45rem" }}
                            >
                              Key Focus
                            </span>
                            <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
                              {article.keyTakeaways[0]}
                            </p>
                          </div>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: "1rem",
                            paddingTop: "0.5rem",
                            borderTop: "1px solid var(--border)",
                          }}
                        >
                          <Link
                            href={`/insights/${article.slug}`}
                            className="ed-btn ed-btn--fill"
                            style={{ padding: "0.55rem 1rem", fontSize: "0.75rem" }}
                          >
                            <span>Read Full Article</span>
                            <HiArrowRight aria-hidden="true" style={{ width: 13, height: 13 }} />
                          </Link>

                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <a
                              href={linkedInShare}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Share "${article.title}" on LinkedIn`}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 34,
                                height: 34,
                                border: "1px solid var(--border-strong)",
                                borderRadius: "2px",
                                color: "var(--text)",
                              }}
                            >
                              <FaLinkedinIn aria-hidden="true" style={{ width: 13, height: 13 }} />
                            </a>
                            <a
                              href={xShare}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Share "${article.title}" on X`}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: 34,
                                height: 34,
                                border: "1px solid var(--border-strong)",
                                borderRadius: "2px",
                                color: "var(--text)",
                              }}
                            >
                              <FaXTwitter aria-hidden="true" style={{ width: 13, height: 13 }} />
                            </a>
                            <button
                              type="button"
                              onClick={() => handleCopyLink(article.slug)}
                              aria-label={`Copy link to "${article.title}"`}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "0.3rem",
                                height: 34,
                                padding: "0 0.65rem",
                                border: "1px solid var(--border-strong)",
                                borderRadius: "2px",
                                background: "#FFFFFF",
                                color: "var(--text)",
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                cursor: "pointer",
                              }}
                            >
                              {copiedSlug === article.slug ? (
                                <>
                                  <HiCheck aria-hidden="true" style={{ width: 14, height: 14, color: "#15803D" }} />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <HiShare aria-hidden="true" style={{ width: 14, height: 14 }} />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
