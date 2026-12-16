import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Insights | Thought Leadership on Strategy, Finance & Organisational Systems",
  description:
    "Articles and executive briefings by Zeki Ubor covering enterprise transformation, enterprise development, organisational structures, leadership decision-making, financial intelligence, and workforce development.",
  openGraph: {
    title: "Insights & Thought Leadership | Zeki Ubor",
    description:
      "Practical insights on enterprise transformation, financial intelligence, organisational structure, and workforce capability.",
    url: `${SITE_CONFIG.domain}/insights`,
    images: [{ url: "/ZekiUbor.webp", width: 1080, height: 1080, alt: "Zeki Ubor Insights" }],
  },
  alternates: { canonical: `${SITE_CONFIG.domain}/insights` },
};

export default function InsightsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
