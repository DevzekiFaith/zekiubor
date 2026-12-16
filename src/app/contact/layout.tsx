import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact | Request Strategic Advisory with Zeki Ubor & Alisa Consulting",
  description:
    "Submit a consultation enquiry to discuss enterprise strategy, organisational transformation, financial modelling, or capacity building with Zeki Ubor and Alisa Consulting.",
  openGraph: {
    title: "Contact Zeki Ubor | Alisa Consulting Advisory Desk",
    description:
      "Request strategic advisory, connect on LinkedIn, or submit a consultation enquiry.",
    url: `${SITE_CONFIG.domain}/contact`,
    images: [{ url: "/ZekiUbor.webp", width: 1080, height: 1080, alt: "Contact Zeki Ubor" }],
  },
  alternates: { canonical: `${SITE_CONFIG.domain}/contact` },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
