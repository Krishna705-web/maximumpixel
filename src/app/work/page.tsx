import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { WorkGallery } from "@/components/work/WorkGallery";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { COMPANY_INFO } from "@/data/company";
import { PORTFOLIO_DRIVE_URL, PROJECT_CATEGORIES, PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Reels, Decor & Brand Video Portfolio Jaipur",
  description:
    "Watch cafe, automotive, wedding decor, event planner & fashion reels edited in Jaipur by Maximum Pixel. Category-sorted vertical reels & archive.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Reels, Decor & Brand Video Portfolio Jaipur | Maximum Pixel",
    description:
      "Watch cafe, automotive, wedding decor, event planner & fashion reels edited in Jaipur by Maximum Pixel.",
    url: `${COMPANY_INFO.siteUrl}/work`,
  },
};

export default function WorkPage() {
  const totalReels = String(PROJECTS.length).padStart(2, "0");
  const totalCategories = String(PROJECT_CATEGORIES.length - 1).padStart(2, "0");

  return (
    <div className="bg-[#EDEDF5] text-[#0A1936]">
      {/* Dark Screening Room Header */}
      <section className="relative overflow-hidden bg-[#0A1936] text-[#F7F7FA] border-b border-[#1E3D78]">
        {/* Left-aligned low-opacity studio footage behind architectural grid */}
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
            poster="/images/capabilities/edit.jpg"
            className="h-full w-full object-cover object-center opacity-[0.22] grayscale-[45%] contrast-[1.08] scale-[1.03]"
          >
            <source src="/videos/process/04-postproduction.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#0A1936]/45 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1936]/45 via-[#0A1936]/35 to-[#0A1936]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1936]/75 via-transparent to-[#0A1936]/90" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-[2] studio-hero-depth"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="editorial-label text-[#F58C1F]">Screening Room · Archive</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.02] text-[#F7F7FA]">
                SELECTED WORK.{" "}
                <span className="block font-sans font-medium text-xs sm:text-sm uppercase tracking-[0.14em] text-[#C8CBE0] mt-3">
                  Jaipur Reels, Decor &amp; Commercial Video Edits
                </span>
              </h1>
              <p className="text-sm sm:text-base text-[#C8CBE0] max-w-2xl leading-relaxed">
                Public post-production showcase across Cafe, Automotive, Wedding Decor, Event Planner, Fashion and Festive Events—edited on commissioning studio assignments. Wedding couple reels stay off public feeds for privacy and are available via our Google Drive portfolio link.
              </p>
            </div>

            {/* Right Screening Room Telemetry HUD */}
            <div className="lg:col-span-5 bg-[#061024]/90 border border-[#1E3D78] rounded-[2px] p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#1E3D78]">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                    Public Reels
                  </p>
                  <p className="font-display font-bold text-2xl text-[#F7F7FA] mt-1">
                    {totalReels} Edits
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                    Public Categories
                  </p>
                  <p className="font-display font-bold text-2xl text-[#F7F7FA] mt-1">
                    {totalCategories} Sets
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 text-[11px]">
                <a
                  href={PORTFOLIO_DRIVE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.12em] text-[#D8D9E6] hover:text-[#F58C1F] transition-colors"
                >
                  <span>Full Drive Portfolio (31)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F58C1F]" />
                </a>
                <Link
                  href="/services#pricing"
                  className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.12em] text-[#D8D9E6] hover:text-[#F58C1F] transition-colors"
                >
                  <span>Build Budget Quote</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F58C1F]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-16 sm:pb-24">
        <WorkGallery />
      </section>

      <FinalCTA />
    </div>
  );
}
