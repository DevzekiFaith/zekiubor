"use client";

import Link from "next/link";
import { FaLinkedinIn, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SITE_CONFIG } from "@/lib/site-config";

const socials = [
  { name: "LinkedIn", icon: FaLinkedinIn, href: SITE_CONFIG.linkedin },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      "Hello Zeki, I am reaching out regarding strategic advisory or Alisa Consulting."
    )}`,
  },
  { name: "X / Twitter", icon: FaXTwitter, href: SITE_CONFIG.twitter },
  { name: "Instagram", icon: FaInstagram, href: SITE_CONFIG.instagram },
  { name: "YouTube", icon: FaYoutube, href: SITE_CONFIG.youtube },
];

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/expertise", label: "Expertise" },
  { href: "/insights", label: "Insights" },
  { href: "/alisa-consulting", label: "Alisa Consulting" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border-strong)",
        background: "var(--bg-alt)",
        paddingTop: "clamp(3.5rem, 8vh, 5.5rem)",
        paddingBottom: "2.5rem",
      }}
    >
      <div className="ed-wrap">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "2.5rem",
            marginBottom: "3.5rem",
          }}
        >
          {/* Personal Brand Identity */}
          <div style={{ gridColumn: "span 1" }}>
            <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
              Personal Advisory Platform
            </p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "2rem",
                fontWeight: 600,
                color: "var(--text)",
                lineHeight: 1.1,
                marginBottom: "0.85rem",
              }}
            >
              Zeki Ubor
            </h2>
            <p style={{ fontSize: "0.9375rem", color: "var(--text-muted)", lineHeight: 1.65 }}>
              Business Strategist, Organisational Transformation Consultant, and Enterprise Development
              Professional. Advising founders, executives, and institutions on strategy, structure,
              and sustainable performance.
            </p>
          </div>

          {/* Ecosystem Relationship */}
          <div>
            <p className="ed-label" style={{ color: "var(--navy)", marginBottom: "0.85rem" }}>
              Consulting &amp; Partner Ecosystem
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <Link
                  href="/alisa-consulting"
                  style={{
                    fontWeight: 600,
                    fontSize: "0.9375rem",
                    color: "var(--text)",
                    textDecoration: "none",
                  }}
                >
                  Alisa Consulting
                </Link>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                  Strategy, organisational alignment, advisory, and enterprise capacity-building practice.
                </p>
              </div>
              <div>
                <Link
                  href="/alisa-consulting#becoming-institute"
                  style={{
                    fontWeight: 600,
                    fontSize: "0.9375rem",
                    color: "var(--text)",
                    textDecoration: "none",
                  }}
                >
                  The Becoming Institute
                </Link>
                <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                  Strategic human development, professional learning, and institutional capacity-building partner.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="ed-label" style={{ color: "var(--navy)", marginBottom: "0.85rem" }}>
              Navigation
            </p>
            <nav aria-label="Footer navigation">
              <ul
                style={{
                  listStyle: "none",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0.65rem 1.25rem",
                }}
              >
                {footerLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--text-muted)",
                        textDecoration: "none",
                        fontWeight: 500,
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Direct Contact */}
          <div>
            <p className="ed-label" style={{ color: "var(--navy)", marginBottom: "0.85rem" }}>
              Direct Engagement
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text)",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  "Hello Zeki, I would like to request strategic advisory."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "0.9rem",
                  color: "var(--text-muted)",
                  textDecoration: "none",
                }}
              >
                WhatsApp: {SITE_CONFIG.phoneDisplay}
              </a>
              <span style={{ fontSize: "0.875rem", color: "var(--text-subtle)" }}>
                {SITE_CONFIG.location}
              </span>
              <div style={{ display: "flex", gap: "0.85rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
                {socials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Zeki Ubor on ${s.name}`}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 34,
                        height: 34,
                        borderRadius: "2px",
                        border: "1px solid var(--border-strong)",
                        background: "#FFFFFF",
                        color: "var(--text)",
                        textDecoration: "none",
                      }}
                    >
                      <Icon aria-hidden="true" style={{ width: 15, height: 15 }} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <hr className="ed-rule" style={{ marginBottom: "1.5rem" }} />

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
            fontSize: "0.8125rem",
            color: "var(--text-subtle)",
          }}
        >
          <span>
            &copy; {new Date().getFullYear()} Zeki Ubor. Advisory delivered via Alisa Consulting.
          </span>
          <span>www.zekiubor.com.ng</span>
        </div>
      </div>
    </footer>
  );
}
