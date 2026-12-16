import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

export default function NotFound() {
  return (
    <div className="ed-page" style={{ background: "var(--bg)", color: "var(--text)" }}>
      <Header />
      <main id="main-content" style={{ flex: 1, paddingTop: "6rem", paddingBottom: "5rem" }}>
        <div className="ed-wrap" style={{ maxWidth: 720 }}>
          <p className="ed-label" style={{ color: "var(--gold)", marginBottom: "0.75rem" }}>
            404 &middot; Page Not Found
          </p>
          <h1 className="ed-h1" style={{ marginBottom: "1rem" }}>
            The requested page could not be found.
          </h1>
          <p className="ed-body" style={{ marginBottom: "2rem" }}>
            The URL may have moved as part of our platform restructuring. Use the links below to
            return to the homepage, explore our areas of expertise, or visit Alisa Consulting.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem" }}>
            <Link href="/" className="ed-btn ed-btn--fill">
              <span>Return Home</span>
              <HiArrowRight aria-hidden="true" style={{ width: 14, height: 14 }} />
            </Link>
            <Link href="/expertise" className="ed-btn">
              <span>Explore Expertise</span>
            </Link>
            <Link href="/alisa-consulting" className="ed-btn">
              <span>Alisa Consulting</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
