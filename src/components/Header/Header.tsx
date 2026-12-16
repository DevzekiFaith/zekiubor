"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX, HiArrowRight } from "react-icons/hi";
import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG } from "@/lib/site-config";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/expertise", label: "Expertise" },
  { href: "/insights", label: "Insights" },
  { href: "/alisa-consulting", label: "Alisa Consulting" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className={`ed-nav${scrolled ? " scrolled" : ""}`}>
        <div className="ed-nav__inner">
          {/* Brand */}
          <Link href="/" className="ed-nav__brand" aria-label="Zeki Ubor — Home">
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.3rem",
                fontWeight: 700,
                letterSpacing: "-0.015em",
                color: "var(--text)",
                lineHeight: 1.05,
              }}
            >
              Zeki Ubor
            </span>
            <span
              style={{
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--gold)",
              }}
            >
              Strategy &amp; Transformation
            </span>
          </Link>

          {/* Primary Desktop Navigation */}
          <nav aria-label="Primary navigation">
            <ul className="ed-nav__links">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA & Mobile Menu Toggle */}
          <div className="ed-nav__right">
            <Link
              href="/contact"
              className="ed-btn ed-btn--fill hidden md:inline-flex"
              style={{ padding: "0.6rem 1.15rem", fontSize: "0.75rem" }}
            >
              <span>Request Advisory</span>
              <HiArrowRight aria-hidden="true" style={{ width: 13, height: 13 }} />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-sm border border-slate-300 text-slate-900 bg-white"
            >
              <HiMenu aria-hidden="true" style={{ width: 22, height: 22 }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
              style={{
                position: "fixed",
                inset: 0,
                background: "rgba(15, 23, 42, 0.55)",
                backdropFilter: "blur(4px)",
                zIndex: 200,
              }}
            />
            <motion.div
              id="mobile-navigation-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 300 }}
              style={{
                position: "fixed",
                right: 0,
                top: 0,
                bottom: 0,
                width: "100%",
                maxWidth: 360,
                background: "#FFFFFF",
                borderLeft: "1px solid var(--border-strong)",
                zIndex: 201,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "1.75rem",
                overflowY: "auto",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    paddingBottom: "1.25rem",
                    borderBottom: "1px solid var(--border)",
                    marginBottom: "1.5rem",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: "var(--text)",
                      }}
                    >
                      Zeki Ubor
                    </div>
                    <div className="ed-label" style={{ color: "var(--gold)" }}>
                      Alisa Consulting
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close navigation menu"
                    style={{
                      background: "var(--bg-alt)",
                      border: "1px solid var(--border-strong)",
                      borderRadius: "2px",
                      padding: "0.45rem",
                      cursor: "pointer",
                      color: "var(--text)",
                    }}
                  >
                    <HiX aria-hidden="true" style={{ width: 20, height: 20 }} />
                  </button>
                </div>

                <nav aria-label="Mobile navigation links">
                  <ul style={{ listStyle: "none" }}>
                    {navItems.map((item) => {
                      const active = isActive(item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            aria-current={active ? "page" : undefined}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "0.9rem 0.25rem",
                              borderBottom: "1px solid var(--border)",
                              fontFamily: "var(--font-display)",
                              fontSize: "1.35rem",
                              fontWeight: 600,
                              color: active ? "var(--navy)" : "var(--text)",
                              textDecoration: "none",
                            }}
                          >
                            <span>{item.label}</span>
                            {active && (
                              <span
                                style={{
                                  fontSize: "0.6875rem",
                                  fontFamily: "var(--font-body)",
                                  textTransform: "uppercase",
                                  letterSpacing: "0.12em",
                                  color: "var(--gold)",
                                }}
                              >
                                Current
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div style={{ marginTop: "1.75rem", display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--text-muted)",
                      textDecoration: "none",
                      fontWeight: 500,
                    }}
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                    <a
                      href={SITE_CONFIG.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        fontSize: "0.8125rem",
                        color: "var(--navy)",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      <FaLinkedinIn aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                        "Hello Zeki, I would like to discuss a business strategy or organisational transformation challenge."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.45rem",
                        fontSize: "0.8125rem",
                        color: "#15803D",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      <FaWhatsapp aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="ed-btn ed-btn--fill"
                  style={{ width: "100%" }}
                >
                  <span>Discuss a Business Challenge</span>
                  <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                </Link>
                <Link
                  href="/alisa-consulting"
                  onClick={() => setIsOpen(false)}
                  className="ed-btn"
                  style={{ width: "100%" }}
                >
                  <span>Explore Alisa Consulting</span>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
