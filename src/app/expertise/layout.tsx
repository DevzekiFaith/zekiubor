import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Expertise | Enterprise Strategy, Financial Modelling & Organisational Alignment",
  description:
    "Explore Zeki Ubor's four advisory areas: Enterprise Strategy and Transformation, Financial Modelling and Business Development, Organisational Strategy and Alignment, and Operating Systems and Performance Improvement.",
  openGraph: {
    title: "Expertise | Zeki Ubor",
    description:
      "Structured advisory interventions, deliverables, and organisational value across strategy, financial modelling, organisational alignment, and operating systems.",
    url: `${SITE_CONFIG.domain}/expertise`,
    images: [{ url: "/ZekiUbor.webp", width: 1080, height: 1080, alt: "Zeki Ubor Expertise" }],
  },
  alternates: { canonical: `${SITE_CONFIG.domain}/expertise` },
};

export default function ExpertiseLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
