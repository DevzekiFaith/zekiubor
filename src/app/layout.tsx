import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Analytics } from "@vercel/analytics/next";
import CookieBanner from "@/components/CookieBanner/CookieBanner";
import PageTransition from "@/components/PageTransition/PageTransition";
import WhatsAppConcierge from "@/components/WhatsAppConcierge/WhatsAppConcierge";
import BookingModal from "@/components/BookingModal/BookingModal";
import { SITE_CONFIG } from "@/lib/site-config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#142B54",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "Zeki Ubor | Business Strategist & Organisational Transformation Consultant",
    template: "%s | Zeki Ubor",
  },
  description:
    "Zeki Ubor is a Business Strategist, Organisational Transformation Consultant, and Enterprise Development Professional. Advisory and institutional transformation services are delivered through Alisa Consulting.",
  keywords: [
    "Zeki Ubor",
    "Business Strategist",
    "Organisational Transformation Consultant",
    "Enterprise Development",
    "Alisa Consulting",
    "Strategic Planning",
    "Financial Modelling",
    "Organisational Strategy",
    "Operating Systems Development",
    "The Becoming Institute",
    "Business Advisory Nigeria",
    "Management Consulting Lagos",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.domain }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon.png", type: "image/png", sizes: "180x180" },
    ],
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/icon.png",
  },
  openGraph: {
    title: "Zeki Ubor | Business Strategist & Organisational Transformation Consultant",
    description:
      "Helping businesses, leaders, and institutions align strategy, financial discipline, organisational structure, and operating systems for sustainable growth.",
    type: "website",
    locale: "en_GB",
    url: SITE_CONFIG.domain,
    siteName: "Zeki Ubor",
    images: [
      {
        url: "/ZekiUbor.webp",
        width: 1080,
        height: 1080,
        alt: "Zeki Ubor — Business Strategist & Organisational Transformation Consultant",
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zeki Ubor | Business Strategist & Organisational Transformation Consultant",
    description:
      "Enterprise transformation, strategic planning, financial modelling, and organisational systems development — delivered through Alisa Consulting.",
    creator: "@zekiubor",
    images: ["/ZekiUbor.webp"],
  },
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  category: "Business & Management Consulting",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.domain}/#person`,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.domain,
        image: `${SITE_CONFIG.domain}/ZekiUbor.webp`,
        jobTitle: "Business Strategist & Organisational Transformation Consultant",
        description:
          "Zeki Ubor is a Business Strategist, Organisational Transformation Consultant, and Enterprise Development Professional advising founders, executives, and institutions.",
        sameAs: [
          SITE_CONFIG.linkedin,
          SITE_CONFIG.twitter,
          SITE_CONFIG.instagram,
          SITE_CONFIG.youtube,
        ],
        worksFor: {
          "@id": `${SITE_CONFIG.domain}/#alisa-consulting`,
        },
        affiliation: [
          { "@id": `${SITE_CONFIG.domain}/#alisa-consulting` },
          { "@id": `${SITE_CONFIG.domain}/#becoming-institute` },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressCountry: "NG",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_CONFIG.domain}/#alisa-consulting`,
        name: SITE_CONFIG.consultingPractice.name,
        url: `${SITE_CONFIG.domain}/alisa-consulting`,
        description:
          "We help businesses work better, grow strategically and achieve better results. Principal divisions: Enterprise Strategy, Organisational Alignment, and Capacity Building.",
        founder: { "@id": `${SITE_CONFIG.domain}/#person` },
        areaServed: ["Africa", "Global"],
        contactPoint: {
          "@type": "ContactPoint",
          email: SITE_CONFIG.alisaEmail,
          telephone: "+234-911-905-9859",
          contactType: "consultation",
          availableLanguage: "English",
        },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.domain}/#becoming-institute`,
        name: SITE_CONFIG.learningPartner.name,
        description:
          "Human development, professional learning, and institutional capacity-development partner supporting workforce and leadership capability.",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.domain}/#website`,
        url: SITE_CONFIG.domain,
        name: "Zeki Ubor",
        publisher: { "@id": `${SITE_CONFIG.domain}/#person` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_CONFIG.domain}/insights?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="overflow-x-hidden"
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link rel="icon" href="/icon.png" type="image/png" sizes="180x180" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="512x512" />
      </head>
      <body
        className={`${inter.variable} ${cormorantGaramond.variable} antialiased overflow-x-hidden`}
        suppressHydrationWarning
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <PageTransition>{children}</PageTransition>
          <CookieBanner />
          <WhatsAppConcierge />
          <BookingModal />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
