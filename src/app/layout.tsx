import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "Amity Global Business School Pune",
  alternateName: "Amity Pune",
  url: siteUrl,
  description:
    "Amity Global Business School Pune offers industry-oriented BBA+GDBA and MBA+PGPM programmes with global exposure, placements support, and admissions guidance.",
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
      "Amity Global Business School Pune | BBA+GDBA & MBA+PGPM Admissions",
    template: "%s | Amity Pune",
  },
  description:
    "Explore admissions at Amity Pune: BBA+GDBA (3 years) and MBA+PGPM (2 years), industry-led curriculum, placements support, global study abroad options, and up to 100% scholarship opportunities.",
  keywords: [
    "Amity Pune",
    "Amity Global Business School Pune",
    "BBA GDBA Pune",
    "MBA PGPM Pune",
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
    title: "Amity Pune | BBA+GDBA & MBA+PGPM Admissions",
    description:
      "Lead-focused admissions microsite for Amity Global Business School Pune — programmes, placements, industry visits, and enquiry form.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amity Pune | Admissions & Programmes",
    description:
      "Apply for BBA+GDBA or MBA+PGPM at Amity Pune. Scholarships, placements, and global exposure.",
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
        className="flex min-h-full flex-col text-brand antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
