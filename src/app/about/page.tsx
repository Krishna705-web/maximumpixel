import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOUNDERS, STUDIO_STORY, STUDIO_GOAL } from "@/data/founders";
import { COMPANY_INFO } from "@/data/company";
import {
  PhilosophyGrid,
  FoundersInteractiveGrid,
  StudioEnvironmentAndGear,
} from "@/components/about/AboutInteractiveSections";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "About Our Jaipur Studio: Story, Goal & Team",
  description:
    "How Maximum Pixel started in Jaipur, our goal for accessible video shoots & reel editing, founder Krishna Rajak and our core production team.",
  keywords: [
    "about maximum pixel jaipur",
    "jaipur video production studio story",
    "krishna rajak maximum pixel",
    "jaipur reel shoot and editing team",
    "budget video production jaipur mission",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Our Jaipur Studio: Story, Goal & Team",
    description:
      "Our story in Jaipur, our goal to make studio-grade shoots & reel edits accessible, founder Krishna Rajak and the Maximum Pixel team.",
    url: `${COMPANY_INFO.siteUrl}/about`,
  },
};

export default function AboutPage() {
  const foundersList = FOUNDERS.filter((f) => f.designation === "Founder");
  const teamMembers = FOUNDERS.filter((f) => f.designation !== "Founder");

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Maximum Pixel — Story, Goal & Jaipur Studio Team",
    description:
      "How Maximum Pixel started in Jaipur, our goal for accessible video shoots and reel editing, founder Krishna Rajak and our production team.",
    url: `${COMPANY_INFO.siteUrl}/about`,
    mainEntity: {
      "@type": ["LocalBusiness", "ProfessionalService"],
      name: COMPANY_INFO.name,
      foundingLocation: {
        "@type": "City",
        name: "Jaipur",
      },
      founder: foundersList.map((f) => ({
        "@type": "Person",
        name: f.name,
        jobTitle: f.role,
      })),
      employee: teamMembers.map((m) => ({
        "@type": "Person",
        name: m.name,
        jobTitle: m.role,
      })),
    },
  };

  return (
    <div className="bg-[#EDEDF5] text-[#0A1936]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* Dark Studio Intro + Snapshot HUD */}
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
            poster="/images/capabilities/direction.jpg"
            className="h-full w-full object-cover object-center opacity-[0.22] grayscale-[45%] contrast-[1.08] scale-[1.03]"
          >
            <source src="/videos/process/02-preproduction.mp4" type="video/mp4" />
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <p className="editorial-label text-[#F58C1F]">
                About the Studio · Jaipur, India
              </p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.03] text-[#F7F7FA]">
                GOOD VISUALS START WITH GOOD THINKING.{" "}
                <span className="block font-sans font-medium text-xs sm:text-sm uppercase tracking-[0.14em] text-[#F58C1F] mt-3">
                  Maximum Pixel Video Production &amp; Editing Studio, Jaipur
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#C8CBE0] leading-relaxed max-w-2xl">
                Maximum Pixel is an independent video production and post-production studio in Jaipur. Founded by Krishna Rajak alongside our visual and strategy team, we work directly with local businesses, hospitality venues, events, and Pan-India creators from the first frame to the final cut.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#061024]/90 text-[#F7F7FA] p-6 sm:p-8 rounded-[2px] border border-[#1E3D78] space-y-5">
                <div className="space-y-2 pb-4 border-b border-[#1E3D78]">
                  <span className="editorial-label text-[#F58C1F]">Studio Snapshot</span>
                  <p className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] leading-[1.15]">
                    IDEAS INTO VISUALS. STORIES INTO IMPACT.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#969AB8]">
                      Base
                    </p>
                    <p className="font-medium text-[#F7F7FA] mt-0.5">
                      Jaipur · On-Site + Remote
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#969AB8]">
                      Collaboration
                    </p>
                    <p className="font-medium text-[#F7F7FA] mt-0.5">Direct Core Team</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#969AB8]">
                      Turnaround
                    </p>
                    <p className="font-medium text-[#F58C1F] mt-0.5">2–5 Days Standard</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#969AB8]">
                      Rate Standard
                    </p>
                    <p className="font-medium text-[#F58C1F] mt-0.5">24 Nov 2026 INR</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1E3D78] flex flex-wrap items-center justify-between gap-3 text-[11px]">
                  <Link
                    href="/work"
                    className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.12em] text-[#D8D9E6] hover:text-[#F58C1F] transition-colors"
                  >
                    <span>Explore Portfolio</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F58C1F]" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F58C1F] hover:bg-[#E07912] text-[#0A1936] font-bold uppercase tracking-[0.12em] rounded-[2px] transition-colors"
                  >
                    <span>Book a Call</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Goal */}
      <section className="bg-[#EDEDF5] border-b border-[#D8D9E6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pb-12 border-b border-[#D8D9E6]">
            <div className="lg:col-span-5 space-y-3">
              <p className="editorial-label text-[#C96810]">{STUDIO_STORY.eyebrow}</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] leading-[1.08] text-[#0A1936]">
                {STUDIO_STORY.heading}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-[#555873] leading-relaxed">
              {STUDIO_STORY.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-2">
                <p className="editorial-label text-[#C96810]">{STUDIO_GOAL.eyebrow}</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#0A1936]">
                  {STUDIO_GOAL.heading}
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STUDIO_GOAL.pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] p-6 sm:p-7 space-y-3"
                >
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#C96810]">
                    {pillar.label}
                  </p>
                  <h3 className="font-display font-semibold text-lg text-[#0A1936]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#555873] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Band */}
      <section className="bg-[#F7F7FA] border-b border-[#D8D9E6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#D8D9E6]">
            <div className="space-y-2">
              <p className="editorial-label text-[#C96810]">Brand Philosophy</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#0A1936]">
                How We Approach Every Shoot
              </h2>
            </div>
            <p className="text-xs text-[#555873]">
              Hover any principle card for workflow motion
            </p>
          </div>

          <PhilosophyGrid />
        </div>
      </section>

      {/* Leadership & Team */}
      <section className="bg-[#EDEDF5] border-b border-[#D8D9E6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D8D9E6] pb-6">
            <div className="space-y-2">
              <p className="editorial-label text-[#C96810]">Leadership &amp; Team</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.02em] text-[#0A1936]">
                Founder &amp; Core Team. Direct Collaboration.
              </h2>
            </div>
            <p className="text-sm text-[#555873] max-w-sm">
              You collaborate directly with the people directing, shooting and editing your project.
            </p>
          </div>

          <FoundersInteractiveGrid />
        </div>
      </section>

      {/* Production Setup & Environment */}
      <section className="bg-[#F7F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
          <StudioEnvironmentAndGear />
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
