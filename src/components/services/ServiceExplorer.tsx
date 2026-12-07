"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Play } from "lucide-react";
import { CORE_SERVICES } from "@/data/services";

const DISCIPLINE_MEDIA: Record<
  string,
  {
    posterUrl: string;
    videoUrl: string;
    rateLabel: string;
    turnaround: string;
    modeLabel: string;
  }
> = {
  "video-production": {
    posterUrl: "/images/capabilities/shoot.jpg",
    videoUrl: "/videos/process/03-production.mp4",
    rateLabel: "Shoots start ₹2,500 (2h) · ₹4,500 (Half-Day) · ₹8,000–₹9,000 (Full-Day)",
    turnaround: "Clean raw transfer on completion",
    modeLabel: "On-Location Shoot",
  },
  "video-editing": {
    posterUrl: "/images/capabilities/edit.jpg",
    videoUrl: "/videos/process/04-postproduction.mp4",
    rateLabel: "Editing typically starts ₹1,000 – ₹3,000+ per edit (or bundles)",
    turnaround: "2–3 days after raw files received",
    modeLabel: "Post-Production Suite",
  },
  "complete-shoot-edit": {
    posterUrl: "/images/capabilities/shoot-edit.jpg",
    videoUrl: "/videos/hero-filming-bg.mp4",
    rateLabel: "Shoot + Edit starts ₹3,000+ (1 reel) · ₹7,000–₹14,500 (multi-reel bundles)",
    turnaround: "3–5 days after shoot day",
    modeLabel: "End-to-End Studio",
  },
  "creative-direction": {
    posterUrl: "/images/capabilities/direction.jpg",
    videoUrl: "/videos/process/02-preproduction.mp4",
    rateLabel: "Included in turnkey shoots · Standalone concepts quoted custom",
    turnaround: "Pre-shoot alignment & call sheet",
    modeLabel: "Pre-Production & Plan",
  },
};

export const ServiceExplorer: React.FC = () => {
  const [activeId, setActiveId] = useState(CORE_SERVICES[0].id);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (CORE_SERVICES.some((s) => s.id === hash)) {
        setActiveId(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isHovered) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [activeId, isHovered]);

  const activeService =
    CORE_SERVICES.find((s) => s.id === activeId) || CORE_SERVICES[0];
  const activeMedia = DISCIPLINE_MEDIA[activeService.id];

  return (
    <div className="space-y-8">
      {/* Hidden anchor targets so deep links /services#video-editing jump smoothly */}
      <div className="sr-only" aria-hidden="true">
        {CORE_SERVICES.map((s) => (
          <span key={s.id} id={s.id} />
        ))}
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D8D9E6] pb-6">
        <div>
          <p className="editorial-label text-[#C96810]">01 / Studio Disciplines</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#0A1936] mt-1">
            CHOOSE A PRODUCTION TRACK.
          </h2>
        </div>
        <p className="text-sm text-[#555873] max-w-md">
          Inspect scope, deliverables, turnaround and typical starting ranges across our four core disciplines.
        </p>
      </div>

      {/* Interactive Discipline Tabs */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        role="tablist"
        aria-label="Select studio service discipline"
      >
        {CORE_SERVICES.map((service) => {
          const isSelected = service.id === activeService.id;
          const meta = DISCIPLINE_MEDIA[service.id];
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(service.id)}
              className={`text-left p-4 sm:p-5 rounded-[2px] border transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                isSelected
                  ? "bg-[#0A1936] text-[#F7F7FA] border-[#F58C1F]"
                  : "bg-[#F7F7FA] text-[#0A1936] border-[#D8D9E6] hover:border-[#0A1936]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                  {service.number} / {meta.modeLabel}
                </span>
              </div>
              <div>
                <p className="font-display font-semibold text-base sm:text-lg tracking-[-0.02em]">
                  {service.title}
                </p>
                <p
                  className={`text-[11px] mt-1 line-clamp-1 ${
                    isSelected ? "text-[#C8CBE0]" : "text-[#555873]"
                  }`}
                >
                  {meta.rateLabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Discipline Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Cinema Preview + Overview */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="lg:col-span-5 bg-[#0A1936] text-[#F7F7FA] border border-[#1E3D78] rounded-[2px] overflow-hidden flex flex-col justify-between"
        >
          <div className="relative h-56 sm:h-64 w-full bg-[#061024] border-b border-[#1E3D78] overflow-hidden">
            <Image
              src={activeMedia.posterUrl}
              alt={`${activeService.title} studio preview`}
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className={`object-cover transition-opacity duration-500 ${
                isHovered ? "opacity-0" : "opacity-85"
              }`}
            />
            <video
              ref={videoRef}
              key={activeMedia.videoUrl}
              src={activeMedia.videoUrl}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                isHovered ? "opacity-90" : "opacity-0"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1936] via-[#0A1936]/35 to-transparent pointer-events-none" />

            <span className="absolute top-3 left-3 w-3 h-3 border-t border-l border-[#F58C1F]/70 pointer-events-none" />
            <span className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#F58C1F]/70 pointer-events-none" />

            <div className="relative z-10 h-full p-5 flex flex-col justify-between">
              <span className="self-start px-2.5 py-1 bg-[#0A1936]/90 border border-[#1E3D78] text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F] rounded-[2px]">
                {activeService.number} · {activeMedia.modeLabel}
              </span>
              <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em]">
                <span className="text-[#D8D9E6]">{activeMedia.turnaround}</span>
                <span className="inline-flex items-center gap-1 text-[#F58C1F]">
                  <Play className="w-3 h-3 fill-current" />
                  <span>{isHovered ? "Playing" : "Hover Preview"}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                {activeMedia.rateLabel}
              </p>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
                {activeService.title}
              </h3>
              <p className="text-sm text-[#C8CBE0] leading-relaxed">
                {activeService.detailedOverview}
              </p>
            </div>

            <div className="pt-4 border-t border-[#1E3D78] flex flex-wrap items-center justify-between gap-3">
              <Link
                href={`/contact?service=${encodeURIComponent(activeService.title)}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#F58C1F] hover:bg-[#E07912] text-[#0A1936] text-xs font-bold uppercase tracking-[0.12em] rounded-[2px] transition-colors"
              >
                <span>Enquire Now</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>

              {activeService.relatedProjectSlug && (
                <Link
                  href={`/work/${activeService.relatedProjectSlug}`}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#D8D9E6] hover:text-[#F58C1F] transition-colors"
                >
                  <span>Inspect Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Right: Structured Scope, Deliverables, Fit & Workflow */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="p-6 bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] space-y-3">
            <h4 className="editorial-label text-[#0A1936]">What It Includes</h4>
            <ul className="space-y-2.5 text-sm text-[#555873]">
              {activeService.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C96810] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] space-y-3">
            <h4 className="editorial-label text-[#0A1936]">What You Receive</h4>
            <ul className="space-y-2.5 text-sm text-[#555873]">
              {activeService.clientReceives.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#C96810] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] space-y-3">
            <h4 className="editorial-label text-[#0A1936]">Suitable For</h4>
            <ul className="space-y-2 text-sm text-[#555873]">
              {activeService.suitableFor.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#C96810]">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 bg-[#102652] text-[#F7F7FA] border border-[#1E3D78] rounded-[2px] flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <h4 className="editorial-label text-[#F58C1F]">Production Pipeline</h4>
              <p className="text-sm text-[#D8D9E6] leading-relaxed">
                {activeService.processSummary}
              </p>
            </div>
            <Link
              href="#estimator"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F58C1F] hover:text-[#F7F7FA] transition-colors"
            >
              <span>Plan Budget &amp; Quote Below</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
