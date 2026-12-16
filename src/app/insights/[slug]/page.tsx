import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HiArrowLeft, HiArrowRight, HiCheck } from "react-icons/hi";
import { FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { INSIGHT_ARTICLES } from "@/lib/content";
import { SITE_CONFIG } from "@/lib/site-config";

export async function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | Zeki Ubor`,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [SITE_CONFIG.name],
      url: `${SITE_CONFIG.domain}/insights/${article.slug}`,
      images: [{ url: "/ZekiUbor.webp", width: 1080, height: 1080, alt: article.title }],
    },
    alternates: { canonical: `${SITE_CONFIG.domain}/insights/${article.slug}` },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const articleUrl = `${SITE_CONFIG.domain}/insights/${article.slug}`;
  const linkedInShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    articleUrl
  )}`;
  const xShare = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    article.title
  )}&url=${encodeURIComponent(articleUrl)}`;

  const related = INSIGHT_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.consultingPractice.name,
    },
    mainEntityOfPage: articleUrl,
  };

  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        <article>
          {/* Article Header */}
          <header
            style={{
              background: "var(--bg-alt)",
              borderBottom: "1px solid var(--border)",
              paddingTop: "clamp(2.5rem, 6vh, 4.5rem)",
              paddingBottom: "clamp(2.5rem, 6vh, 4rem)",
            }}
          >
            <div className="ed-wrap" style={{ maxWidth: 880 }}>
              <Link
                href="/insights"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: "var(--navy)",
                  textDecoration: "none",
                  marginBottom: "1.75rem",
                }}
              >
                <HiArrowLeft aria-hidden="true" style={{ width: 14, height: 14 }} />
                <span>Back to All Insights</span>
              </Link>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1rem",
                  alignItems: "center",
                  marginBottom: "1rem",
                }}
              >
                <span className="ed-label" style={{ color: "var(--gold)" }}>
                  {article.category}
                </span>
                <span aria-hidden="true" style={{ color: "var(--border-strong)" }}>
                  &middot;
                </span>
                <span style={{ fontSize: "0.8125rem", color: "var(--text-subtle)" }}>
                  {article.readTime}
                </span>
                <span aria-hidden="true" style={{ color: "var(--border-strong)" }}>
                  &middot;
                </span>
                <span style={{ fontSize: "0.8125rem", color: "var(--text-subtle)" }}>
                  By Zeki Ubor
                </span>
              </div>

              <h1 className="ed-h1" style={{ marginBottom: "1.25rem" }}>
                {article.title}
              </h1>

              <p
                style={{
                  fontSize: "clamp(1.05rem, 1.4vw, 1.25rem)",
                  color: "var(--text-muted)",
                  lineHeight: 1.65,
                  marginBottom: "1.75rem",
                }}
              >
                {article.excerpt}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
                <span className="ed-label">Share:</span>
                <a
                  href={linkedInShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-btn"
                  style={{ padding: "0.45rem 0.85rem", fontSize: "0.75rem", background: "#FFFFFF" }}
                >
                  <FaLinkedinIn aria-hidden="true" style={{ width: 13, height: 13 }} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={xShare}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ed-btn"
                  style={{ padding: "0.45rem 0.85rem", fontSize: "0.75rem", background: "#FFFFFF" }}
                >
                  <FaXTwitter aria-hidden="true" style={{ width: 13, height: 13 }} />
                  <span>Share on X</span>
                </a>
              </div>
            </div>
          </header>

          {/* Article Body */}
          <div className="ed-section">
            <div className="ed-wrap" style={{ maxWidth: 820 }}>
              {/* Key Takeaways Box */}
              <div
                style={{
                  background: "var(--bg-alt)",
                  borderLeft: "4px solid var(--navy)",
                  padding: "1.5rem 1.75rem",
                  marginBottom: "2.5rem",
                }}
              >
                <h2 className="ed-label" style={{ color: "var(--navy)", marginBottom: "0.85rem" }}>
                  Executive Takeaways
                </h2>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                  {article.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.65rem",
                        fontSize: "0.95rem",
                        color: "var(--text)",
                        lineHeight: 1.6,
                      }}
                    >
                      <HiCheck
                        aria-hidden="true"
                        style={{
                          width: 16,
                          height: 16,
                          color: "var(--gold)",
                          marginTop: "0.2rem",
                          flexShrink: 0,
                        }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Sections */}
              <div style={{ display: "flex", flexDirection: "column", gap: "2.25rem" }}>
                {article.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="ed-h3" style={{ marginBottom: "0.85rem", color: "var(--text)" }}>
                      {section.heading}
                    </h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                      {section.paragraphs.map((p) => (
                        <p
                          key={p}
                          style={{
                            fontSize: "1.0625rem",
                            lineHeight: 1.8,
                            color: "var(--text-muted)",
                          }}
                        >
                          {p}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              {/* Engagement Callout */}
              <div
                className="ed-panel-accent"
                style={{ padding: "2rem", marginTop: "3.5rem" }}
              >
                <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.5rem" }}>
                  Advisory Application
                </p>
                <h2 className="ed-h3" style={{ marginBottom: "0.75rem" }}>
                  Apply These Principles Inside Your Organisation
                </h2>
                <p className="ed-body" style={{ marginBottom: "1.5rem" }}>
                  Zeki Ubor and Alisa Consulting work with leadership teams to translate strategic
                  frameworks into measurable operational structure.
                </p>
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
          </div>
        </article>

        {/* Related Articles */}
        <section
          aria-labelledby="related-heading"
          className="ed-section"
          style={{ borderTop: "1px solid var(--border)", background: "var(--bg-alt)" }}
        >
          <div className="ed-wrap">
            <h2 id="related-heading" className="ed-h2" style={{ marginBottom: "2rem" }}>
              Further Reading
            </h2>
            <div className="ed-grid-2">
              {related.map((item) => (
                <article key={item.slug} className="ed-card">
                  <span className="ed-label" style={{ color: "var(--gold)", display: "block", marginBottom: "0.6rem" }}>
                    {item.category}
                  </span>
                  <h3 className="ed-h3" style={{ marginBottom: "0.75rem" }}>
                    <Link href={`/insights/${item.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                      {item.title}
                    </Link>
                  </h3>
                  <p className="ed-body" style={{ marginBottom: "1.25rem" }}>
                    {item.excerpt}
                  </p>
                  <Link
                    href={`/insights/${item.slug}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      fontSize: "0.8125rem",
                      fontWeight: 600,
                      color: "var(--navy)",
                      textDecoration: "none",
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
      </main>

      <Footer />
    </div>
  );
}
