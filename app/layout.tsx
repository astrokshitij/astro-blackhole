import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import "./editorial.css";
import "./cinema.css";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { ScrollMotion } from "@/components/site/scroll-motion";
import { GoogleAnalytics } from "@/components/site/google-analytics";
import { SITE, SOCIALS } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";
import { FEED_ALTERNATE, socialMeta } from "@/lib/seo";

/**
 * Hind, the same body face as the home page film, self-hosted from /fonts.
 * The variable keeps its old name because every stylesheet already reads it.
 */
const hind = localFont({
  src: [
    { path: "../fonts/hind-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/hind-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/hind-latin-700-normal.woff2", weight: "700 900" },
  ],
  display: "swap",
  variable: "--font-lato",
});

const TITLE =
  "Astro Kshitij | Physicist, Science Communicator and AI Product Builder";

const DESCRIPTION =
  "Kshitij Pandey is a physicist, TEDx speaker and science communicator who explains the universe in Hindi.";

const SOCIAL_DESCRIPTION =
  "Kshitij Pandey is a physicist, TEDx speaker and science communicator who explains the universe in Hindi.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: TITLE,
    template: `%s | ${SITE.name}`,
  },
  description: DESCRIPTION,
  authors: [{ name: SITE.person, url: `${siteUrl}/about` }],
  alternates: {
    canonical: "/",
    types: FEED_ALTERNATE,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  ...socialMeta({
    title: TITLE,
    description: SOCIAL_DESCRIPTION,
    path: "/",
  }),
};

export const viewport: Viewport = {
  // Without this the scrollbar and every native control render light grey
  // against a pure black page.
  colorScheme: "dark",
  themeColor: "#08090C",
};

/** Identity and Site Name structured data for Google Search & Knowledge Graph. */
const SCIENCE_DIRECT_PAPER_URL =
  "https://www.sciencedirect.com/science/article/abs/pii/S2212686425002948";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE.name,
      alternateName: [SITE.person, "astrokshitij.com"],
      url: siteUrl,
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: SITE.person,
      alternateName: SITE.name,
      url: siteUrl,
      mainEntityOfPage: `${siteUrl}/about`,
      image: `${siteUrl}${SITE.portrait}`,
      email: `mailto:${SITE.email}`,
      jobTitle: "Physicist, Science Communicator & AI Product Builder",
      description: SOCIAL_DESCRIPTION,
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Charotar University of Science and Technology (CHARUSAT)",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "The ICFAI University, Jaipur",
        },
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: "M.Sc. in Physics (Astrophysics and Cosmology)",
      },
      award: [
        "Science Communicator Award",
        "Silver Medal, University Physics Competition",
      ],
      knowsAbout: [
        "Physics",
        "Astrophysics",
        "Cosmology",
        "Naked Singularities",
        "Dark Matter",
        "Quantum Mechanics",
        "Science communication",
      ],
      sameAs: [
        ...SOCIALS.map((social) => social.href),
        SCIENCE_DIRECT_PAPER_URL,
      ],
    },
    {
      "@type": "ScholarlyArticle",
      "@id": `${siteUrl}/#paper-naked-singularities`,
      headline:
        "High-energy particle collisions in the vicinity of naked singularities",
      url: SCIENCE_DIRECT_PAPER_URL,
      author: [
        { "@id": `${siteUrl}/#person` },
        { "@type": "Person", name: "Pankaj S. Joshi" },
      ],
      about: [
        "Astrophysics",
        "Naked Singularities",
        "General Relativity",
        "High-Energy Particle Collisions",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${hind.variable} ${GeistMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground">
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-2 focus:text-sm focus:text-black"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <ScrollMotion />
      </body>
    </html>
  );
}
