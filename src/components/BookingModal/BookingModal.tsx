"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiArrowRight, HiMail } from "react-icons/hi";
import { FaLinkedinIn, FaWhatsapp, FaCalendarAlt } from "react-icons/fa";
import { SITE_CONFIG } from "@/lib/site-config";

export function openBookingModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-booking-modal"));
  }
}

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-booking-modal", handleOpen);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("open-booking-modal", handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="consultation-modal-title"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 150,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.25rem",
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(15, 23, 42, 0.65)",
              backdropFilter: "blur(6px)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              maxWidth: 560,
              background: "#FFFFFF",
              border: "1px solid var(--border-strong)",
              borderRadius: "2px",
              boxShadow: "0 24px 56px -12px rgba(15, 23, 42, 0.28)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "1.5rem 1.75rem",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "var(--bg-alt)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 36,
                    height: 36,
                    borderRadius: "2px",
                    background: "var(--navy)",
                    color: "#FFFFFF",
                  }}
                >
                  <FaCalendarAlt aria-hidden="true" style={{ width: 15, height: 15 }} />
                </span>
                <div>
                  <h3
                    id="consultation-modal-title"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.35rem",
                      fontWeight: 600,
                      color: "var(--text)",
                    }}
                  >
                    Request a Strategic Consultation
                  </h3>
                  <p style={{ fontSize: "0.8125rem", color: "var(--text-muted)" }}>
                    Zeki Ubor &amp; Alisa Consulting Advisory Desk
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close consultation modal"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid var(--border-strong)",
                  color: "var(--text)",
                  cursor: "pointer",
                  padding: "0.45rem",
                  borderRadius: "2px",
                }}
              >
                <HiX aria-hidden="true" style={{ width: 18, height: 18 }} />
              </button>
            </div>

            <div style={{ padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
              <p style={{ fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: 1.65 }}>
                Select your preferred engagement channel to discuss enterprise strategy,
                organisational alignment, financial modelling, or institutional capacity building.
              </p>

              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="ed-btn ed-btn--fill"
                style={{ width: "100%", justifyContent: "space-between" }}
              >
                <span>Complete Consultation Enquiry Form</span>
                <HiArrowRight aria-hidden="true" style={{ width: 15, height: 15 }} />
              </Link>

              <a
                href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                  "Strategic Advisory & Consultation Request"
                )}`}
                className="ed-btn"
                style={{ width: "100%", justifyContent: "space-between" }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                  <HiMail aria-hidden="true" style={{ width: 16, height: 16 }} />
                  <span>Email {SITE_CONFIG.email}</span>
                </span>
                <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
              </a>

              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  "Hello Zeki, I would like to schedule a strategic consultation with Alisa Consulting."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn"
                style={{ width: "100%", justifyContent: "space-between" }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                  <FaWhatsapp aria-hidden="true" style={{ width: 16, height: 16, color: "#15803D" }} />
                  <span>WhatsApp Advisory Line ({SITE_CONFIG.phoneDisplay})</span>
                </span>
                <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
              </a>

              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn"
                style={{ width: "100%", justifyContent: "space-between" }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                  <FaLinkedinIn aria-hidden="true" style={{ width: 15, height: 15, color: "#0A66C2" }} />
                  <span>Connect on LinkedIn</span>
                </span>
                <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
