import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import {
  BUDGET_SHOOT_TIERS,
  JAIPUR_SEO_PAGES,
  getJaipurSeoPage,
} from "@/data/seoLandings";
import { ProjectCard } from "@/components/work/ProjectCard";
import { FinalCTA } from "@/components/sections/FinalCTA";

interface JaipurLandingProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return JAIPUR_SEO_PAGES.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: JaipurLandingProps): Promise<Metadata> {
  const page = getJaipurSeoPage(params.slug);
  if (!page) {
    return { title: "Page Not Found" };
  }
  return {
    title: page.title,
    description: page.metaDescription,
    keywords: page.targetKeywords,
    alternates: {
      canonical: `/jaipur/${page.slug}`,
    },
    openGraph: {
      title: `${page.title} | Maximum Pixel`,
      description: page.metaDescription,
      url: `${COMPANY_INFO.siteUrl}/jaipur/${page.slug}`,
    },
  };
}

export default function JaipurLandingPage({ params }: JaipurLandingProps) {
  const page = getJaipurSeoPage(params.slug);
  if (!page) notFound();

  const matchingReels = PROJECTS.filter((p) =>
    page.relatedCategories.includes(p.category)
  ).slice(0, 3);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.title,
    serviceType: page.eyebrow,
    description: page.metaDescription,
    provider: {
      "@type": ["LocalBusiness", "ProfessionalService"],
      name: COMPANY_INFO.name,
      url: COMPANY_INFO.siteUrl,
      telephone: "+917878736798",
      priceRange: "₹1,000 – ₹14,500+",
    },
    areaServed: [
      { "@type": "City", name: "Jaipur" },
      { "@type": "State", name: "Rajasthan" },
      { "@type": "Country", name: "India" },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.siteUrl },
      { "@type": "ListItem", position: 2, name: "Services", item: `${COMPANY_INFO.siteUrl}/services` },
      {
        "@type": "ListItem",
        position: 3,
        name: page.title,
        item: `${COMPANY_INFO.siteUrl}/jaipur/${page.slug}`,
      },
    ],
  };

  const faqSchema =
    page.nicheFaq && page.nicheFaq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.nicheFaq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <div className="bg-[#EDEDF5] text-[#0A1936]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Dark Royal Navy Hero */}
      <section className="bg-[#0A1936] studio-hero-depth text-[#F7F7FA] border-b border-[#1E3D78]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-16 pb-14 space-y-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#C8CBE0] hover:text-[#F58C1F] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Services &amp; Quote Planner</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="editorial-label text-[#F58C1F]">{page.eyebrow}</p>
              <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.03]">
                {page.headline}
              </h1>
              <p className="text-sm sm:text-base text-[#C8CBE0] max-w-2xl leading-relaxed">
                {page.intro}
              </p>
            </div>

            <div className="lg:col-span-4 bg-[#061024] border border-[#1E3D78] rounded-[2px] p-5 space-y-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F] inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>Service Areas</span>
              </p>
              <p className="text-xs text-[#D8D9E6] leading-relaxed">
                {page.jaipurAreas} — plus Pan-India remote video editing.
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <Link
                  href={`/contact?service=${encodeURIComponent(page.defaultService)}&budget=${encodeURIComponent(page.defaultBudget)}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F58C1F] hover:bg-[#E07912] text-[#0A1936] text-[11px] font-bold uppercase tracking-[0.12em] rounded-[2px] transition-colors"
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/services#estimator"
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#1E3D78] hover:border-[#F58C1F] text-[11px] font-medium uppercase tracking-[0.12em] text-[#F7F7FA] rounded-[2px] transition-colors"
                >
                  <span>Budget Planner</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F58C1F]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 space-y-16">
        {/* Popular Scope Packages */}
        <div className="space-y-6">
          <div className="border-b border-[#D8D9E6] pb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="editorial-label text-[#C96810]">01 / Popular Packages</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] mt-1">
                WHAT FITS YOUR REQUIREMENT.
              </h2>
            </div>
            <p className="text-xs text-[#555873]">
              Flexible starting ideas—final pricing tailored after discussing your brief.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {page.popularFormats.map((fmt) => (
              <div
                key={fmt.name}
                className="p-6 bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C96810]">
                    {fmt.range}
                  </p>
                  <h3 className="font-display font-bold text-xl text-[#0A1936]">{fmt.name}</h3>
                  <p className="text-sm text-[#555873] leading-relaxed">{fmt.detail}</p>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(page.defaultService)}&budget=${encodeURIComponent(fmt.range)}&estimate=${encodeURIComponent(`${page.title} — ${fmt.name} (${fmt.range})`)}`}
                  className="inline-flex items-center justify-between pt-3 border-t border-[#D8D9E6] text-[11px] font-medium uppercase tracking-[0.12em] text-[#0A1936] hover:text-[#C96810] transition-colors"
                >
                  <span>Enquire About This Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Grid ONLY on the dedicated budget page */}
        {page.showBudgetGrid && (
          <div className="space-y-6">
            <div className="border-b border-[#D8D9E6] pb-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="editorial-label text-[#C96810]">02 / Budget Shoot &amp; Edit Options</p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] mt-1">
                  SHOOT &amp; EDIT IN JAIPUR BY BUDGET (₹2K – ₹7K+).
                </h2>
              </div>
              <Link
                href="/work"
                className="text-xs font-medium uppercase tracking-[0.12em] text-[#0A1936] hover:text-[#C96810] inline-flex items-center gap-1"
              >
                <span>Watch Our Reels</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {BUDGET_SHOOT_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className="p-5 bg-[#FFFFFF] border border-[#D8D9E6] rounded-[2px] flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 bg-[#0A1936] text-[#F58C1F] text-[10px] font-bold uppercase tracking-[0.12em] rounded-[2px]">
                        {tier.label}
                      </span>
                      <span className="text-[11px] font-semibold text-[#0A1936]">{tier.range}</span>
                    </div>
                    <h3 className="font-display font-semibold text-base text-[#0A1936]">
                      {tier.bestMode}
                    </h3>
                    <p className="text-xs text-[#555873] leading-relaxed">{tier.whatYouGet}</p>
                  </div>
                  <p className="text-[11px] text-[#0A1936] pt-2 border-t border-[#D8D9E6] flex items-start gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#C96810] shrink-0 mt-0.5" />
                    <span>Best for: {tier.idealFor}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Niche-Specific Reel Ideas & FAQ */}
        {page.reelIdeas && page.reelIdeas.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5">
              <div className="border-b border-[#D8D9E6] pb-3">
                <p className="editorial-label text-[#C96810]">02 / Creative Formats</p>
                <h2 className="font-display font-bold text-2xl tracking-[-0.02em] mt-1">
                  HIGH-PERFORMING REEL CONCEPTS.
                </h2>
              </div>
              <div className="space-y-4">
                {page.reelIdeas.map((idea) => (
                  <div key={idea.title} className="p-5 bg-[#FFFFFF] border border-[#D8D9E6] rounded-[2px] space-y-1.5">
                    <h3 className="font-display font-semibold text-base text-[#0A1936]">
                      {idea.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555873] leading-relaxed">{idea.hook}</p>
                  </div>
                ))}
              </div>
            </div>

            {page.nicheFaq && (
              <div className="lg:col-span-6 space-y-5">
                <div className="border-b border-[#D8D9E6] pb-3">
                  <p className="editorial-label text-[#C96810]">03 / Common Questions</p>
                  <h2 className="font-display font-bold text-2xl tracking-[-0.02em] mt-1">
                    SHOOT &amp; EDITING DETAILS.
                  </h2>
                </div>
                <div className="space-y-4">
                  {page.nicheFaq.map((item) => (
                    <div key={item.q} className="p-5 bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] space-y-2">
                      <h3 className="font-display font-semibold text-base text-[#0A1936]">{item.q}</h3>
                      <p className="text-xs sm:text-sm text-[#555873] leading-relaxed">{item.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Matching Live Portfolio Samples */}
        {matchingReels.length > 0 && (
          <div className="space-y-6">
            <div className="border-b border-[#D8D9E6] pb-4 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="editorial-label text-[#C96810]">Live Samples</p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] mt-1">
                  RELATED EDITS FROM OUR PORTFOLIO.
                </h2>
              </div>
              <Link
                href="/work"
                className="text-xs font-medium uppercase tracking-[0.12em] text-[#0A1936] hover:text-[#C96810] inline-flex items-center gap-1"
              >
                <span>View Full Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {matchingReels.map((project, idx) => (
                <ProjectCard key={project.slug} project={project} index={idx} />
              ))}
            </div>
          </div>
        )}
      </section>

      <FinalCTA />
    </div>
  );
}
