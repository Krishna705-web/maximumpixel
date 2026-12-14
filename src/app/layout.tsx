import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Manrope, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { COMPANY_INFO, SOCIAL_LINKS } from "@/data/company";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A1936",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Maximum Pixel | Video Shoot & Reel Editing Studio Jaipur",
    template: "%s | Maximum Pixel",
  },
  description:
    "Jaipur video production & reel editing studio for brands, cafes, weddings & event planners. Pan-India remote editing & flexible custom quotes.",
  keywords: [
    "Video Production Studio Jaipur",
    "Instagram Reel Shoot Jaipur",
    "Reel Maker in Jaipur",
    "Video Editing Services Jaipur",
    "Wedding Reel Editor Jaipur",
    "Event Planner Video Editor Jaipur",
    "Cafe Reel Shoot Jaipur",
    "Salon Gym Restaurant Hotel Reel Shoot Jaipur",
    "Budget Video Shoot Jaipur Under 3000 5000",
    "Event Company Video Shoot Edit Jaipur",
    "Commercial Videographer Jaipur",
    "Remote Video Editing Services India",
    "Freelance Video Editor India",
    "Vaishali Nagar C-Scheme Video Studio",
    "Maximum Pixel",
  ],
  authors: [{ name: "Krishna Rajak" }, { name: "Maximum Pixel Studio" }],
  creator: "Maximum Pixel",
  publisher: "Maximum Pixel",
  metadataBase: new URL(COMPANY_INFO.siteUrl),
  alternates: {
    canonical: COMPANY_INFO.siteUrl,
  },
  applicationName: "Maximum Pixel",
  verification: {
    google: "k5pYJ-ctLiw362ugrGOEYiTYqQDSlKw8ewmp7iQn7d8",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: COMPANY_INFO.siteUrl,
    siteName: "Maximum Pixel",
    title: "Maximum Pixel | Video Shoot & Reel Editing Studio Jaipur",
    description:
      "Jaipur video production & reel editing studio for brands, cafes, weddings & event planners. Pan-India remote editing & flexible custom quotes.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Maximum Pixel — Video Shoot & Reel Editing Studio in Jaipur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Maximum Pixel | Video Shoot & Reel Editing Studio Jaipur",
    description:
      "Jaipur video production & reel editing studio for brands, cafes, weddings & event planners. Pan-India remote editing & flexible custom quotes.",
    images: ["/og-image.jpg"],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    name: "Maximum Pixel",
    alternateName: ["MaximumPixel", "Maximum Pixel Studio"],
    url: COMPANY_INFO.siteUrl,
    logo: `${COMPANY_INFO.siteUrl}/images/brand/logo.png`,
    image: `${COMPANY_INFO.siteUrl}/og-image.jpg`,
    description:
      "Jaipur video production and reel editing studio serving brands, cafes, weddings, event planners and creators across Jaipur and remotely across India.",
    telephone: "+917878736798",
    email: COMPANY_INFO.email,
    priceRange: "₹1,000 – ₹24,000+",
    currenciesAccepted: "INR",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 26.9124,
      longitude: 75.7873,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    sameAs: SOCIAL_LINKS.filter((s) => s.name === "Instagram").map((s) => s.url),
    areaServed: [
      { "@type": "City", name: "Jaipur" },
      { "@type": "Place", name: "Vaishali Nagar, Jaipur" },
      { "@type": "Place", name: "C-Scheme, Jaipur" },
      { "@type": "Place", name: "Malviya Nagar, Jaipur" },
      { "@type": "Place", name: "Mansarovar, Jaipur" },
      { "@type": "Place", name: "Sitapura, Jaipur" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "Country", name: "India" },
    ],
    founder: [
      {
        "@type": "Person",
        name: "Krishna Rajak",
        jobTitle: "Founder & Creative Lead",
      },
    ],
    employee: [
      {
        "@type": "Person",
        name: "Vishwajeet Barman",
        jobTitle: "Team Member · Visual & Editing Lead",
      },
      {
        "@type": "Person",
        name: "Rahul Gyanchandani",
        jobTitle: "Team Member · Production & Strategy",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Maximum Pixel Production Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Video Production",
            description:
              "Professional on-location video shoots for brands, businesses, products and campaigns in Jaipur.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Video Editing & Post-Production",
            description:
              "Editing, pacing, sound design, colour correction and final finishing for reels and commercial videos.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Complete Shoot + Edit",
            description:
              "Complete production process from creative direction and filming to final export.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Creative Direction",
            description:
              "Visual planning, concepts, references and storytelling for video and product campaigns.",
          },
        },
      ],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Maximum Pixel",
    url: COMPANY_INFO.siteUrl,
  };

  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <meta name="theme-color" content="#0A1936" />
        <meta
          name="google-site-verification"
          content="k5pYJ-ctLiw362ugrGOEYiTYqQDSlKw8ewmp7iQn7d8"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-screen bg-[#EDEDF5] text-[#0A1936] flex flex-col antialiased">
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <Analytics />
        <Script
          id="google-analytics-gtag"
          src="https://www.googletagmanager.com/gtag/js?id=G-4XYNC5TKM9"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-4XYNC5TKM9');`}
        </Script>
      </body>
    </html>
  );
}
