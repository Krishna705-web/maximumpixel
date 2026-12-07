"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { FOUNDERS, STUDIO_PHILOSOPHY } from "@/data/founders";
import { STUDIO_GEAR } from "@/data/pricing";
import { Button } from "@/components/ui/Button";

const PHILOSOPHY_MEDIA: Record<string, { posterUrl: string; videoUrl: string }> = {
  "01": {
    posterUrl: "/images/capabilities/direction.jpg",
    videoUrl: "/videos/process/01-discovery.mp4",
  },
  "02": {
    posterUrl: "/images/capabilities/shoot.jpg",
    videoUrl: "/videos/process/03-production.mp4",
  },
  "03": {
    posterUrl: "/images/capabilities/edit.jpg",
    videoUrl: "/videos/process/04-postproduction.mp4",
  },
};

const ENVIRONMENT_SLOTS = [
  {
    tag: "Studio Environment · 01",
    title: "On-Location Capture Setup",
    caption:
      "Production reference: stabilized camera movement, controlled natural/studio lighting and shot-list discipline across Jaipur.",
    posterUrl: "/images/capabilities/shoot.jpg",
    videoUrl: "/videos/process/03-production.mp4",
  },
  {
    tag: "Studio Environment · 02",
    title: "Post-Production & Finishing Suite",
    caption:
      "Post-production reference: pacing assembly, balanced sound layers, captions and tonal grading delivered cleanly.",
    posterUrl: "/images/capabilities/edit.jpg",
    videoUrl: "/videos/process/04-postproduction.mp4",
  },
];

function HoverVideoBackdrop({
  posterUrl,
  videoUrl,
  isHovered,
}: {
  posterUrl: string;
  videoUrl: string;
  isHovered: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (!videoRef.current) return;
    if (isHovered) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isHovered]);

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <Image
        src={posterUrl}
        alt=""
        fill
        loading="eager"
        sizes="(max-width: 768px) 100vw, 33vw"
        className={`object-cover grayscale-[40%] transition-opacity duration-300 ${
          isHovered ? "opacity-[0.14]" : "opacity-[0.08]"
        }`}
      />
      <video
        ref={videoRef}
        src={videoUrl}
        muted
        loop
        playsInline
        preload="metadata"
        className={`h-full w-full object-cover grayscale-[35%] transition-opacity duration-300 ${
          isHovered ? "opacity-[0.32]" : "opacity-0"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1936]/90 via-[#0A1936]/60 to-[#0A1936]/80" />
    </div>
  );
}

export const PhilosophyGrid: React.FC = () => {
  const [hoveredNum, setHoveredNum] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {STUDIO_PHILOSOPHY.map((item) => {
        const media = PHILOSOPHY_MEDIA[item.number] || PHILOSOPHY_MEDIA["01"];
        const isHovered = hoveredNum === item.number;

        return (
          <div
            key={item.number}
            onMouseEnter={() => setHoveredNum(item.number)}
            onMouseLeave={() => setHoveredNum((prev) => (prev === item.number ? null : prev))}
            className="relative overflow-hidden p-7 bg-[#0A1936] text-[#F7F7FA] border border-[#1E3D78] hover:border-[#F58C1F]/70 rounded-[2px] space-y-4 transition-colors duration-300"
          >
            <HoverVideoBackdrop
              posterUrl={media.posterUrl}
              videoUrl={media.videoUrl}
              isHovered={isHovered}
            />

            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="editorial-label text-[#F58C1F]">{item.number}</span>
              <span className="inline-flex items-center gap-1 text-[9px] font-medium uppercase tracking-[0.14em] text-[#969AB8]">
                <Play className="w-2.5 h-2.5 fill-current text-[#F58C1F]" />
                <span>{isHovered ? "Active" : "Hover"}</span>
              </span>
            </div>

            <div className="relative z-10 space-y-2.5">
              <h3 className="font-display font-semibold text-xl text-[#F7F7FA]">
                {item.title}
              </h3>
              <p className="text-sm text-[#C8CBE0] leading-relaxed">{item.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const FoundersInteractiveGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
      {FOUNDERS.map((member) => (
        <div
          key={member.id}
          className="group bg-[#F7F7FA] border border-[#D8D9E6] hover:border-[#0A1936] rounded-[2px] p-6 sm:p-7 flex flex-col justify-between transition-colors"
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#D8D9E6]">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] rounded-[2px] ${
                  member.designation === "Founder"
                    ? "bg-[#0A1936] text-[#F58C1F]"
                    : "bg-[#EDEDF5] text-[#0A1936] border border-[#D8D9E6]"
                }`}
              >
                {member.designation}
              </span>
              <span className="w-9 h-9 rounded-[2px] bg-[#0A1936] text-[#F7F7FA] font-mono text-xs font-semibold flex items-center justify-center tracking-[0.08em]">
                {member.initials}
              </span>
            </div>

            <div className="space-y-1.5">
              <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#0A1936] group-hover:text-[#C96810] transition-colors">
                {member.name}
              </h3>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C96810]">
                {member.role}
              </p>
              <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#555873] pt-0.5">
                {member.focus}
              </p>
              <p className="text-sm text-[#555873] leading-relaxed pt-2">
                {member.bio}
              </p>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-[#D8D9E6]">
            <Link
              href={`/contact?project=${encodeURIComponent(`Direct brief with ${member.name} (${member.focus})`)}`}
              className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#0A1936] hover:text-[#C96810] transition-colors"
            >
              <span>Discuss With {member.name.split(" ")[0]}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C96810]" />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export const StudioEnvironmentAndGear: React.FC = () => {
  const [selectedGearCat, setSelectedGearCat] = useState<string>("All");
  const [hoveredSlot, setHoveredSlot] = useState<string | null>(null);

  const visibleGear =
    selectedGearCat === "All"
      ? STUDIO_GEAR
      : STUDIO_GEAR.filter((g) => g.category === selectedGearCat);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-5 space-y-5">
        <p className="editorial-label text-[#C96810]">Production Approach &amp; Gear</p>
        <h2 className="font-display font-bold text-3xl tracking-[-0.02em] text-[#0A1936]">
          Practical Gear. Focused Execution.
        </h2>
        <p className="text-sm text-[#555873] leading-relaxed">
          We keep our production toolkit lean and reliable so budgets go toward preparation, framing, lighting and editing rather than unnecessary overhead.
        </p>

        {/* Interactive Toolkit Filter */}
        <div className="flex flex-wrap gap-1.5 pt-1" role="tablist" aria-label="Filter studio gear">
          {["All", ...STUDIO_GEAR.map((g) => g.category)].map((cat) => {
            const active = selectedGearCat === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedGearCat(cat)}
                className={`px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0A1936] text-[#F58C1F] border-[#0A1936]"
                    : "bg-[#F7F7FA] text-[#555873] border-[#D8D9E6] hover:border-[#0A1936]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <dl className="divide-y divide-[#D8D9E6] border-t border-b border-[#D8D9E6] text-sm">
          {visibleGear.map((g) => (
            <div key={g.category} className="py-3.5 flex justify-between gap-4">
              <dt className="text-[#555873] font-medium">{g.category}</dt>
              <dd className="font-medium text-[#0A1936] text-right">{g.tools}</dd>
            </div>
          ))}
        </dl>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <Button href="/contact" variant="primary" size="md" showArrow>
            Discuss a Shoot
          </Button>
          <Button href="/services#estimator" variant="outline" size="md">
            Build Scope Quote
          </Button>
        </div>
      </div>

      {/* Interactive Studio Environment Visual Frames */}
      <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {ENVIRONMENT_SLOTS.map((slot) => {
          const isHovered = hoveredSlot === slot.tag;
          return (
            <figure
              key={slot.tag}
              onMouseEnter={() => setHoveredSlot(slot.tag)}
              onMouseLeave={() => setHoveredSlot((prev) => (prev === slot.tag ? null : prev))}
              className="group space-y-3"
            >
              <div className="aspect-[4/3] w-full bg-[#0A1936] border border-[#1E3D78] group-hover:border-[#F58C1F]/70 rounded-[2px] flex flex-col justify-between p-5 relative overflow-hidden transition-colors">
                <HoverVideoBackdrop
                  posterUrl={slot.posterUrl}
                  videoUrl={slot.videoUrl}
                  isHovered={isHovered}
                />

                <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[#F58C1F]/70 pointer-events-none z-10" />
                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[#F58C1F]/70 pointer-events-none z-10" />

                <div className="relative z-10 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em]">
                  <span className="text-[#F58C1F]">{slot.tag}</span>
                  <span className="inline-flex items-center gap-1 text-[#C8CBE0]">
                    <Play className="w-2.5 h-2.5 fill-current text-[#F58C1F]" />
                    <span>{isHovered ? "Playing" : "Hover"}</span>
                  </span>
                </div>

                <div className="relative z-10 space-y-1">
                  <p className="font-display font-semibold text-lg text-[#F7F7FA]">
                    {slot.title}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#969AB8]">
                    Jaipur · Visual Reference
                  </p>
                </div>
              </div>
              <figcaption className="text-xs text-[#555873] leading-relaxed">
                {slot.caption}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
};
