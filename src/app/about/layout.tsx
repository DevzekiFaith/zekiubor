import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Zeki Ubor | Business Strategist & Organisational Transformation Consultant",
  description:
    "Professional background, consulting philosophy, strategic approach, and core areas of expertise of Zeki Ubor, Principal Strategist at Alisa Consulting.",
  openGraph: {
    title: "About Zeki Ubor | Business Strategist & Organisational Transformation Consultant",
    description:
      "Learn about Zeki Ubor's professional background, consulting philosophy, and structured approach to enterprise transformation and organisational development.",
    url: `${SITE_CONFIG.domain}/about`,
    images: [{ url: "/user-about.jpg", width: 900, height: 1125, alt: "Zeki Ubor" }],
  },
  alternates: { canonical: `${SITE_CONFIG.domain}/about` },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
