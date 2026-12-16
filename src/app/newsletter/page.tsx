"use client";

import { useState } from "react";
import Link from "next/link";
import { HiArrowRight, HiCheckCircle } from "react-icons/hi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { Toaster, toast } from "react-hot-toast";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setSubscribed(true);
        toast.success("Subscribed to Zeki Ubor Strategic Briefings.");
        setEmail("");
      } else {
        toast.error(data.error || "Subscription failed. Please try again.");
      }
    } catch {
      toast.error("Connection error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Toaster position="top-center" />
      <Header />

      <main id="main-content" style={{ flex: 1, paddingTop: "4.75rem" }}>
        <section
          aria-labelledby="newsletter-heading"
          className="ed-section"
          style={{
            background: "var(--bg-alt)",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div className="ed-wrap" style={{ maxWidth: 820 }}>
            <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.85rem" }}>
              Executive Briefing Dispatch
            </p>
            <h1 id="newsletter-heading" className="ed-h1" style={{ marginBottom: "1.25rem" }}>
              Strategy, Systems &amp; Enterprise Insights.
            </h1>
            <p className="ed-body" style={{ marginBottom: "2.25rem" }}>
              Receive Zeki Ubor&apos;s briefings on enterprise transformation, financial
              modelling, organisational alignment, and workforce capability.
            </p>

            {subscribed ? (
              <div className="ed-panel-accent" style={{ padding: "2rem" }}>
                <HiCheckCircle
                  aria-hidden="true"
                  style={{ width: 36, height: 36, color: "#15803D", marginBottom: "0.75rem" }}
                />
                <h2 className="ed-h3" style={{ marginBottom: "0.5rem" }}>
                  Subscription Confirmed
                </h2>
                <p className="ed-body" style={{ marginBottom: "1.25rem" }}>
                  Thank you for subscribing. Explore our published articles while you wait for the
                  next briefing.
                </p>
                <Link href="/insights" className="ed-btn ed-btn--fill">
                  <span>Browse Insights</span>
                  <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid var(--border-strong)",
                  padding: "1.75rem",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "1rem",
                  alignItems: "flex-end",
                }}
              >
                <div style={{ flex: 1, minWidth: 240 }}>
                  <label htmlFor="newsletter-email" className="ed-label-field">
                    Work or Personal Email *
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@organisation.com"
                    className="ed-input"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="ed-btn ed-btn--fill"
                  style={{ height: 48 }}
                >
                  <span>{isSubmitting ? "Submitting..." : "Subscribe"}</span>
                  <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
