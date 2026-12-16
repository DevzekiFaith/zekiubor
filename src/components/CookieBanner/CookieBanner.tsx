"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const t = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{
            position: "fixed",
            bottom: "1.25rem",
            left: "1.25rem",
            right: "1.25rem",
            maxWidth: 640,
            margin: "0 auto",
            zIndex: 130,
            background: "#FFFFFF",
            border: "1px solid var(--border-strong)",
            borderTop: "3px solid var(--navy)",
            borderRadius: "2px",
            padding: "1.25rem 1.5rem",
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 16px 40px -8px rgba(15, 23, 42, 0.22)",
          }}
          role="dialog"
          aria-label="Cookie consent notice"
        >
          <div style={{ flex: 1, minWidth: 220 }}>
            <p
              style={{
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--navy)",
                marginBottom: "0.25rem",
              }}
            >
              Privacy &amp; Analytics
            </p>
            <p style={{ fontSize: "0.875rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
              This website uses essential analytics cookies to measure performance and improve user
              experience.{" "}
              <Link
                href="/contact"
                style={{ color: "var(--navy)", fontWeight: 600, textDecoration: "underline" }}
              >
                Contact us
              </Link>
              .
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.65rem", flexShrink: 0 }}>
            <button
              type="button"
              onClick={decline}
              className="ed-btn"
              style={{ padding: "0.55rem 1rem", fontSize: "0.75rem" }}
            >
              Decline
            </button>
            <button
              type="button"
              onClick={accept}
              className="ed-btn ed-btn--fill"
              style={{ padding: "0.55rem 1.25rem", fontSize: "0.75rem" }}
            >
              Accept
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
