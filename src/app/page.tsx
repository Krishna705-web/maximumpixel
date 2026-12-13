import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { FOUNDERS } from "@/data/founders";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HeroReelStage } from "@/components/home/HeroReelStage";
import { CapabilitiesInteractive } from "@/components/home/CapabilitiesInteractive";
import { ProcessInteractive } from "@/components/home/ProcessInteractive";
import { EditTimelineSuite } from "@/components/video/EditTimelineSuite";
import { ProjectCard } from "@/components/work/ProjectCard";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: {
    absolute: "Maximum Pixel | Video Shoot & Reel Editing Studio Jaipur",
  },
  description:
    "Jaipur video production & reel editing studio for brands, cafes, weddings & event planners. Pan-India remote editing & flexible custom quotes.",
  alternates: {
    canonical: "/",
  },
};

const MARQUEE_ITEMS = [
  "01 Video Production",
  "02 Video Editing",
  "03 Complete Shoot + Edit",
  "04 Creative Direction",
  "Jaipur, Rajasthan",
  "From the First Frame to the Final Cut",
];

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  const [leadProject, ...secondaryProjects] = featuredProjects;

  return (
    <div className="bg-[#EDEDF5] text-[#0A1936]">
      {/* ═══════════════════════════════════════════════════════
          SECTION 01 — DARK CINEMATIC HERO
          ═══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-[#0A1936] text-[#F7F7FA] border-b border-[#1E3D78]">
        {/* Background Filming Footage — full-bleed behind the studio grid and video player */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero/filming-bg-poster.jpg"
            className="h-full w-full object-cover object-center opacity-[0.28] grayscale-[18%] contrast-[1.06] scale-[1.02]"
          >
            <source src="/videos/hero-filming-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#0A1936]/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1936]/75 via-[#0A1936]/25 to-[#0A1936]/30" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1936]/65 via-transparent to-[#0A1936]/80" />
        </div>

        {/* Architectural Studio Grid overlay on top of background footage */}
        <div
          className="pointer-events-none absolute inset-0 z-[2] studio-hero-depth"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 lg:pt-14 pb-16 sm:pb-24">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-7 border-b border-[#1E3D78]">
            <span className="editorial-label text-[#969AB8]">
              {COMPANY_INFO.cityLabel} · Video Production &amp; Post-Production
            </span>
            <span className="editorial-label text-[#F58C1F]">
              {COMPANY_INFO.tagline}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 sm:pt-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 bg-[#102652] border border-[#1E3D78] rounded-[2px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F58C1F]" aria-hidden="true" />
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#D8D9E6]">
                  Independent Studio · Jaipur
                </span>
              </div>

              <h1 className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] tracking-[-0.035em] leading-[0.94] text-[#F7F7FA]">
                WE MAKE{" "}
                <br />
                IDEAS <span className="text-[#F58C1F]">VISIBLE.</span>{" "}
                <span className="block font-sans font-medium text-xs sm:text-sm uppercase tracking-[0.14em] text-[#C8CBE0] mt-3.5">
                  Jaipur Video Shoot &amp; Reel Editing Studio
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#C8CBE0] max-w-lg leading-relaxed">
                Jaipur video shoot &amp; Instagram reel editing studio for brands, cafes, salons, gyms, weddings &amp; event planners—plus Pan-India remote post-production.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button href="/work" variant="bronze" size="lg" showArrow>
                  EXPLORE OUR WORK
                </Button>
                <Button href="/contact" variant="dark-outline" size="lg">
                  START A PROJECT
                </Button>
              </div>

              {/* Editorial Discipline Strip */}
              <div className="grid grid-cols-3 gap-4 pt-7 border-t border-[#1E3D78] max-w-lg">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                    Shoot
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#F7F7FA] mt-1">
                    On-Location Production
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                    Post
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#F7F7FA] mt-1">
                    Editing &amp; Sound Design
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                    Direction
                  </p>
                  <p className="text-xs sm:text-sm font-medium text-[#F7F7FA] mt-1">
                    Concepts &amp; Visual Plan
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:translate-x-10 xl:translate-x-28 2xl:translate-x-36">
              <HeroReelStage />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Ribbon */}
      <div
        className="bg-[#061024] text-[#C8CBE0] border-b border-[#1E3D78] overflow-hidden py-3.5"
        aria-hidden="true"
      >
        <div className="animate-editorial-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-6 px-6 text-[11px] font-medium uppercase tracking-[0.18em] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1 h-1 rounded-full bg-[#F58C1F]" />
            </span>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          SECTION 02 — SELECTED WORK (WARM STONE EDITORIAL)
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#EDEDF5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#D8D9E6]">
            <div className="space-y-3">
              <p className="editorial-label text-[#C96810]">02 / Portfolio</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[#0A1936]">
                SELECTED VIDEO SHOOT &amp; REEL WORK.
              </h2>
              <p className="text-sm sm:text-base text-[#555873] max-w-md">
                A selection of Jaipur video shoots, reel editing projects and visual stories.
              </p>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#0A1936] hover:text-[#C96810] transition-colors self-start md:self-auto"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="space-y-12 pt-10">
            {leadProject && (
              <Reveal>
                <ProjectCard project={leadProject} featuredLead />
              </Reveal>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
              {secondaryProjects.map((project, idx) => (
                <Reveal key={project.slug} delay={idx * 0.05}>
                  <ProjectCard project={project} index={idx} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 03 — SERVICES (DARK CINEMATIC SECTION)
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#0A1936] studio-grid-dark text-[#F7F7FA] border-t border-[#1E3D78]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#1E3D78]">
            <div className="space-y-3">
              <p className="editorial-label text-[#F58C1F]">03 / Capabilities</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[#F7F7FA]">
                JAIPUR VIDEO SHOOTS &amp; REEL EDITING.
              </h2>
            </div>

            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#D8D9E6] hover:text-[#F58C1F] transition-colors self-start md:self-auto"
            >
              <span>Explore Services &amp; Pricing</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <CapabilitiesInteractive />

          {/* Interactive Post-Production Anatomy Showcase */}
          <div className="pt-16 sm:pt-20 space-y-8">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#1E3D78]">
              <div className="space-y-2">
                <p className="editorial-label text-[#F58C1F]">03B / Inside the Cut</p>
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-[#F7F7FA]">
                  ANATOMY OF A REEL EDITING TIMELINE.
                </h3>
                <p className="text-sm text-[#C8CBE0] max-w-xl">
                  Scrub the sequence, jump between camera cuts (V1), toggle colour grading (V2) and inspect how foley rhythm (A1) shapes the final reel.
                </p>
              </div>
              <Link
                href="/services#video-editing"
                className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#D8D9E6] hover:text-[#F58C1F] transition-colors self-start md:self-auto"
              >
                <span>Explore Post-Production</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </Reveal>

            <EditTimelineSuite />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 04 — OUR PROCESS (INTERACTIVE WORKFLOW)
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#F7F7FA] border-t border-[#D8D9E6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-12 border-b border-[#D8D9E6]">
            <div className="space-y-3">
              <p className="editorial-label text-[#C96810]">04 / Workflow</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.03em] text-[#0A1936]">
                JAIPUR VIDEO SHOOT TO FINAL EDIT.
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#555873]">
              {COMPANY_INFO.supportingLine}
            </p>
          </Reveal>

          <ProcessInteractive />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 05 — ABOUT THE STUDIO (WARM STONE)
          ═══════════════════════════════════════════════════════ */}
      <section className="bg-[#EDEDF5] border-t border-[#D8D9E6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5 space-y-6">
              <p className="editorial-label text-[#C96810]">05 / The Studio</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08] text-[#0A1936]">
                GOOD VISUALS START WITH GOOD THINKING.
              </h2>
              <p className="text-sm sm:text-base text-[#555873] leading-relaxed">
                Maximum Pixel is an independent video production and post-production studio in Jaipur founded by Krishna Rajak alongside core team members Vishwajeet Barman and Rahul Gyanchandani. We focus on thoughtful pre-production, disciplined camera work and clean editing—without agency bloat.
              </p>

              <div className="p-5 bg-[#0A1936] text-[#F7F7FA] border-l-2 border-[#F58C1F] space-y-1 rounded-[2px]">
                <p className="font-display font-semibold text-sm uppercase tracking-[0.06em]">
                  {COMPANY_INFO.tagline}
                </p>
                <p className="text-xs text-[#C8CBE0]">
                  Direct founder and team collaboration from discovery call to final export.
                </p>
              </div>

              <div className="pt-1">
                <Button href="/about" variant="primary" size="md" showArrow>
                  Read Our Story &amp; Goal
                </Button>
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {FOUNDERS.map((member, idx) => (
                <Reveal
                  key={member.id}
                  delay={idx * 0.06}
                  className="bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] p-5 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D8D9E6]">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] rounded-[2px] ${
                          member.designation === "Founder"
                            ? "bg-[#0A1936] text-[#F58C1F]"
                            : "bg-[#EDEDF5] text-[#0A1936] border border-[#D8D9E6]"
                        }`}
                      >
                        {member.designation}
                      </span>
                      <span className="w-8 h-8 rounded-[2px] bg-[#0A1936] text-[#F7F7FA] font-mono text-[11px] font-semibold flex items-center justify-center">
                        {member.initials}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display font-semibold text-lg text-[#0A1936]">
                        {member.name}
                      </h3>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C96810] mt-1">
                        {member.role}
                      </p>
                    </div>
                    <p className="text-xs text-[#555873] leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#555873] pt-3 border-t border-[#D8D9E6]">
                    {member.focus}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          SECTION 06 — FINAL CTA
          ═══════════════════════════════════════════════════════ */}
      <FinalCTA />
    </div>
  );
}
