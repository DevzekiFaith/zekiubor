"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { HiX, HiArrowRight } from "react-icons/hi";
import { SITE_CONFIG } from "@/lib/site-config";

const quickTopics = [
  {
    label: "Enterprise Strategy & Transformation",
    text: "Hello Zeki, I would like to discuss an enterprise strategy or transformation challenge.",
  },
  {
    label: "Alisa Consulting — Advisory Engagement",
    text: "Hello Zeki, I would like to explore engaging Alisa Consulting for our organisation.",
  },
  {
    label: "Financial Modelling & Business Development",
    text: "Hello Zeki, I am seeking advisory on financial modelling or growth strategy.",
  },
  {
    label: "Capacity Building & Organisational Alignment",
    text: "Hello Zeki, I would like to discuss organisational alignment or workforce capacity building.",
  },
];

export default function WhatsAppConcierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(quickTopics[0].text);

  const startChatUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    selectedTopic
  )}`;

  return (
    <div style={{ position: "fixed", bottom: "1.5rem", right: "1.5rem", zIndex: 120 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-label="Direct WhatsApp advisory desk"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            style={{
              position: "absolute",
              bottom: "4.25rem",
              right: 0,
              width: "min(350px, calc(100vw - 2rem))",
              background: "#FFFFFF",
              border: "1px solid var(--border-strong)",
              borderRadius: "4px",
              boxShadow: "0 20px 44px -10px rgba(15, 23, 42, 0.22)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: "1rem 1.25rem",
                borderBottom: "1px solid var(--border)",
                background: "var(--bg-alt)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <Image
                  src="/icon.png"
                  alt="Zeki Ubor"
                  width={40}
                  height={40}
                  style={{
                    borderRadius: "50%",
                    border: "2px solid var(--gold-accent)",
                    objectFit: "cover",
                  }}
                />
                <div>
                  <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--text)" }}>
                    Zeki Ubor
                  </div>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>
                    Alisa Consulting · Direct Desk
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close direct advisory desk"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid var(--border)",
                  color: "var(--text)",
                  cursor: "pointer",
                  padding: "4px",
                  borderRadius: "2px",
                }}
              >
                <HiX aria-hidden="true" style={{ width: 16, height: 16 }} />
              </button>
            </div>

            <div style={{ padding: "1.25rem" }}>
              <p
                style={{
                  fontSize: "0.8125rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.55,
                  marginBottom: "0.85rem",
                }}
              >
                Select an area of focus to initiate a direct WhatsApp message:
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1rem" }}>
                {quickTopics.map((item) => {
                  const isSelected = selectedTopic === item.text;
                  return (
                    <button
                      type="button"
                      key={item.label}
                      onClick={() => setSelectedTopic(item.text)}
                      style={{
                        textAlign: "left",
                        padding: "0.6rem 0.8rem",
                        fontSize: "0.8125rem",
                        fontWeight: isSelected ? 600 : 400,
                        borderRadius: "2px",
                        border: isSelected
                          ? "1px solid var(--navy)"
                          : "1px solid var(--border-strong)",
                        background: isSelected ? "rgba(20, 43, 84, 0.06)" : "#FFFFFF",
                        color: isSelected ? "var(--navy)" : "var(--text)",
                        cursor: "pointer",
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <a
                href={startChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn"
                style={{
                  width: "100%",
                  background: "#15803D",
                  borderColor: "#15803D",
                  color: "#FFFFFF",
                  fontSize: "0.75rem",
                }}
              >
                <FaWhatsapp aria-hidden="true" style={{ width: 16, height: 16 }} />
                <span>Start WhatsApp Conversation</span>
                <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open direct WhatsApp advisory menu"
        aria-expanded={isOpen}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.6rem",
          padding: "0.65rem 1rem 0.65rem 0.75rem",
          borderRadius: "9999px",
          background: "#FFFFFF",
          border: "1px solid var(--border-strong)",
          color: "var(--text)",
          cursor: "pointer",
          boxShadow: "0 10px 28px -6px rgba(15, 23, 42, 0.22)",
        }}
      >
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: "#15803D",
            color: "#FFFFFF",
            flexShrink: 0,
          }}
        >
          <FaWhatsapp aria-hidden="true" style={{ width: 16, height: 16 }} />
        </span>
        <span style={{ textAlign: "left", lineHeight: 1.2 }}>
          <span
            style={{
              display: "block",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "var(--text)",
            }}
          >
            Advisory Desk
          </span>
          <span style={{ fontSize: "0.6875rem", color: "#15803D", fontWeight: 600 }}>
            WhatsApp Direct
          </span>
        </span>
      </button>
    </div>
  );
}
