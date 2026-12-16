import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Alisa Consulting | Strategy, Organisational Alignment & Capacity Building",
  description:
    "Alisa Consulting helps businesses work better, grow strategically, and achieve better results through Enterprise Strategy, Organisational Alignment, and Capacity Building alongside The Becoming Institute.",
  openGraph: {
    title: "Alisa Consulting | Business Strategy & Organisational Transformation Practice",
    description:
      "We help businesses work better, grow strategically and achieve better results. Discover Enterprise Strategy, Organisational Alignment, and Capacity Building.",
    url: `${SITE_CONFIG.domain}/alisa-consulting`,
    images: [{ url: "/ZekiUbor.webp", width: 1080, height: 1080, alt: "Alisa Consulting" }],
  },
  alternates: { canonical: `${SITE_CONFIG.domain}/alisa-consulting` },
};

export default function AlisaConsultingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
