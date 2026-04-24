import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a2342",
};

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Amity Global Business School Pune",
  alternateName: "Amity Pune",
  url: siteUrl,
  description:
    "Amity Global Business School Pune offers industry-oriented GPBA + BBA and PGPM + MBA programmes with global exposure, placements support, and admissions guidance.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  sameAs: [
    "https://pune.agbs.in/",
    "https://agbs.in/lp/Pune/",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Amity Global Business School Pune | GPBA + BBA & PGPM + MBA Admissions",
    template: "%s | Amity Pune",
  },
  description:
    "Explore admissions at Amity Pune: GPBA + BBA (3 years) and PGPM + MBA (2 years), industry-led curriculum, placements support, global study abroad options, and up to 100% scholarship opportunities.",
  keywords: [
    "Amity Pune",
    "Amity Global Business School Pune",
    "GPBA BBA Pune",
    "PGPM MBA Pune",
    "business school Pune",
    "management admissions Pune",
    "Amity placements",
    "AGBS Pune",
  ],
  authors: [{ name: "Amity Global Business School Pune" }],
  creator: "Amity Global Business School Pune",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Amity Global Business School Pune",
    title: "Amity Pune | GPBA + BBA & PGPM + MBA Admissions",
    description:
      "Lead-focused admissions microsite for Amity Pune — GPBA + BBA, PGPM + MBA, placements, industry visits, and enquiry form.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amity Pune | Admissions & Programmes",
    description:
      "Apply for GPBA + BBA or PGPM + MBA at Amity Pune. Scholarships, placements, and global exposure.",
  },
  alternates: {
    canonical: "/",
  },
  category: "education",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="h-full scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body
        className="flex min-h-full flex-col text-base text-brand antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
