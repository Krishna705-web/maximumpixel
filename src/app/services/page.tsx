import React from "react";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { ServiceExplorer } from "@/components/services/ServiceExplorer";
import { EditTimelineSuite } from "@/components/video/EditTimelineSuite";
import { QuoteEstimator } from "@/components/services/QuoteEstimator";
import { PricingTables } from "@/components/services/PricingTables";
import { IndustryAndBudgetSeoSection } from "@/components/services/IndustryAndBudgetSeoSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Video Shoot & Reel Editing Services Jaipur",
  description:
    "Jaipur video shoots, reel editing & photography starting from ₹1,000. Paid trial reels, 24–48h turnarounds & custom budget quotes for brands & events.",
  keywords: [
    "video shoot and edit jaipur",
    "instagram reel editor jaipur",
    "freelance video editor jaipur",
    "jewellery and handicraft video shoot jaipur",
    "real estate walkthrough reel jaipur",
    "paid trial reel edit india",
    "24 to 48 hour reel editing turnaround",
    "hinglish captions reel editor",
    "monthly reel editing package india",
    "budget video shoot jaipur",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Video Shoot & Reel Editing Services Jaipur | Maximum Pixel",
    description:
      "Jaipur video shoots, 24–48h reel editing & jewellery/product/real estate production starting from ₹1,000 with an interactive budget quote planner.",
    url: `${COMPANY_INFO.siteUrl}/services`,
  },
};

const SERVICES_FAQ = [
  {
    q: "How much does an Instagram reel shoot and edit cost in Jaipur?",
    a: "Remote edit-only reels start from ₹900–₹1,800+ (₹1,000–₹3,000+ for dynamic pacing & Hinglish/English captions), quick 2-hour Jaipur location shoots start at ₹2,500, and complete shoot + edit packages start at ₹3,000–₹7,000 depending on hours and reel count.",
  },
  {
    q: "Can I book a single paid trial reel before a monthly retainer?",
    a: "Yes. Brands and creators can book a single trial reel edit (from ₹1,000) or a quick Jaipur starter shoot + edit before committing to an 8–20 reel monthly package.",
  },
  {
    q: "Do you shoot jewellery, handicrafts, boutiques, and real estate walkthroughs in Jaipur?",
    a: "Yes. Beyond cafes, salons, gyms, and event planners, we shoot and edit jewellery close-ups, handicraft & textile labels, boutique lookbooks, and stabilized real estate walkthrough reels across Jaipur.",
  },
  {
    q: "What is your turnaround time for remote reel editing across India?",
    a: "Standard edit-only turnarounds run 24–48 hours for fast-paced social reels and 2–5 days for multi-reel bundles, delivered via Google Drive with Hinglish or English dynamic captions.",
  },
];

const QUICK_ROUTES = [
  { label: "Video Editing", price: "Starts ₹1,000 – ₹3,000+", href: "#video-editing" },
  { label: "On-Location Shoot", price: "Starts ₹2,500 – ₹9,000+", href: "#video-production" },
  { label: "Shoot + Edit", price: "Starts ₹3,000 – ₹14,500+", href: "#complete-shoot-edit" },
  { label: "Monthly Retainers", price: "Starts ₹8,500 – ₹24,000+", href: "#estimator" },
];

export default function ServicesPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType:
      "Video Production, Jewellery & Product Shoots, Real Estate Walkthroughs & Reel Editing",
    provider: {
      "@type": ["LocalBusiness", "ProfessionalService"],
      name: COMPANY_INFO.name,
      url: COMPANY_INFO.siteUrl,
      telephone: "+917878736798",
      priceRange: "₹1,000 – ₹35,000+",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
    },
    areaServed: [
      { "@type": "City", name: "Jaipur" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "Country", name: "India" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SERVICES_FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="bg-[#EDEDF5] text-[#0A1936]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Dark Studio Hero + Quick Intent HUD */}
      <section className="relative overflow-hidden bg-[#0A1936] text-[#F7F7FA] border-b border-[#1E3D78]">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[58%] z-0 overflow-hidden"
          aria-hidden="true"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/capabilities/shoot.jpg"
            className="h-full w-full object-cover object-center opacity-[0.22] grayscale-[45%] contrast-[1.08] scale-[1.03]"
          >
            <source src="/videos/process/03-production.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#0A1936]/45 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1936]/45 via-[#0A1936]/35 to-[#0A1936]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1936]/75 via-transparent to-[#0A1936]/90" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-[2] studio-hero-depth"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="editorial-label text-[#F58C1F]">Services &amp; Production</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.02] text-[#FFFFFF]">
                PRODUCTION MEETS PRECISION.{" "}
                <span className="block font-sans font-medium text-xs sm:text-sm uppercase tracking-[0.14em] text-[#F58C1F] mt-3">
                  Jaipur Video Shoots, Reel Editing &amp; Custom Budget Quotes
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#C8CBE0] max-w-2xl leading-relaxed">
                Structured video production and 24–48 hr post-production for brands, jewellery &amp; handicraft labels, hospitality venues, real estate walkthroughs, events and creators—including single paid trial reels and Hinglish/English captions.
              </p>
            </div>

            {/* Quick Service Finder HUD */}
            <div className="lg:col-span-5 bg-[#061024]/90 border border-[#1E3D78] rounded-[2px] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#1E3D78] pb-3 text-[10px] font-medium uppercase tracking-[0.14em]">
                <span className="text-[#F58C1F]">Starting Ranges (INR)</span>
                <span className="text-[#969AB8]">Flexible Custom Quotes</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {QUICK_ROUTES.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="p-2.5 bg-[#102652]/70 hover:bg-[#102652] border border-[#1E3D78] hover:border-[#F58C1F] rounded-[2px] transition-colors block"
                  >
                    <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#D8D9E6]">
                      {item.label}
                    </p>
                    <p className="text-xs font-semibold text-[#F58C1F] mt-0.5">
                      {item.price}
                    </p>
                  </a>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href="#estimator"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#F7F7FA] hover:text-[#F58C1F] transition-colors"
                >
                  <span>Build Quote from Your Budget</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F58C1F]" />
                </a>
                <Button href="#pricing" variant="dark-outline" size="sm">
                  Scope Guide
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Discipline Explorer (Replaces 16-box static wall) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 bg-[#EDEDF5]">
        <ServiceExplorer />
      </section>

      {/* Interactive Post-Production Timeline Suite */}
      <section className="border-t border-[#1E3D78] bg-[#0A1936] text-[#F7F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#1E3D78]">
            <div className="space-y-2">
              <p className="editorial-label text-[#F58C1F]">02 / Post-Production Suite</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#FFFFFF]">
                INSIDE OUR EDIT TIMELINE.
              </h2>
              <p className="text-sm text-[#C8CBE0] max-w-xl">
                Interactive multi-track sequence breakdown showing how cuts, grading LUTs and sound design fit together before you pick a package below.
              </p>
            </div>
            <Button href="#estimator" variant="dark-outline" size="sm">
              Enter Budget &amp; Plan Quote
            </Button>
          </div>

          <EditTimelineSuite />
        </div>
      </section>

      {/* Estimator + Complete Pricing Reference Section */}
      <section id="pricing" className="border-t border-[#D8D9E6] bg-[#EDEDF5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-16">
          <QuoteEstimator />
          <PricingTables />
          <IndustryAndBudgetSeoSection />

          {/* Structured FAQ Section matching FAQPage Schema */}
          <div className="pt-8 border-t border-[#D8D9E6] space-y-6">
            <div className="space-y-2">
              <p className="editorial-label text-[#C96810]">05 / Common Questions</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-[#0A1936]">
                FREQUENTLY ASKED QUESTIONS.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SERVICES_FAQ.map((faq) => (
                <div
                  key={faq.q}
                  className="bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] p-5 sm:p-6 space-y-2"
                >
                  <h3 className="font-display font-semibold text-base text-[#0A1936]">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#555873] leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
