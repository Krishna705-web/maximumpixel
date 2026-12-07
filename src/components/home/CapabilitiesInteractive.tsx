"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Play } from "lucide-react";
import { CORE_SERVICES } from "@/data/services";

const CAPABILITY_MEDIA: Record<
  string,
  {
    posterUrl: string;
    videoUrl: string;
    modeTag: string;
    rateAnchor: string;
    specLine: string;
  }
> = {
  "video-production": {
    posterUrl: "/images/capabilities/shoot.jpg",
    videoUrl: "/videos/process/03-production.mp4",
    modeTag: "On-Location Shoot",
    rateAnchor: "Starts ₹2,500 – ₹9,000+",
    specLine: "Stabilized 4K/1080p · Multi-Angle · Lighting",
  },
  "video-editing": {
    posterUrl: "/images/capabilities/edit.jpg",
    videoUrl: "/videos/process/04-postproduction.mp4",
    modeTag: "Post-Production",
    rateAnchor: "Starts ₹1,000 – ₹3,000+",
    specLine: "Rhythm · Sound Design · Colour Grade",
  },
  "complete-shoot-edit": {
    posterUrl: "/images/capabilities/shoot-edit.jpg",
    videoUrl: "/videos/hero-filming-bg.mp4",
    modeTag: "End-to-End",
    rateAnchor: "Starts ₹3,000 – ₹14,500+",
    specLine: "Concept → Filming → Master Cut",
  },
  "creative-direction": {
    posterUrl: "/images/capabilities/direction.jpg",
    videoUrl: "/videos/process/02-preproduction.mp4",
    modeTag: "Pre-Production",
    rateAnchor: "Custom Quote",
    specLine: "Treatment · Shot List · Visual Plan",
  },
};

export const CapabilitiesInteractive: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  const handleEnter = (id: string) => {
    setHoveredId(id);
    const v = videoRefs.current[id];
    if (v) v.play().catch(() => {});
  };

  const handleLeave = (id: string) => {
    setHoveredId((prev) => (prev === id ? null : prev));
    const v = videoRefs.current[id];
    if (v) {
      v.pause();
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
      {CORE_SERVICES.map((service) => {
        const media = CAPABILITY_MEDIA[service.id];
        const isHovered = hoveredId === service.id;

        return (
          <div
            key={service.id}
            onMouseEnter={() => handleEnter(service.id)}
            onMouseLeave={() => handleLeave(service.id)}
            className="group bg-[#102652] border border-[#1E3D78] hover:border-[#F58C1F]/70 rounded-[2px] overflow-hidden transition-colors duration-200 flex flex-col justify-between"
          >
            {/* Top Cinema Preview Strip */}
            <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#061024] border-b border-[#1E3D78]">
              <Image
                src={media.posterUrl}
                alt={`${service.title} preview`}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-75 grayscale-[20%] transition-transform duration-700 ease-out group-hover:scale-[1.03] group-hover:opacity-90"
              />
              <video
                ref={(el) => {
                  videoRefs.current[service.id] = el;
                }}
                src={media.videoUrl}
                muted
                loop
                playsInline
                preload="metadata"
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                  isHovered ? "opacity-90" : "opacity-0"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102652] via-[#0A1936]/45 to-[#0A1936]/55 pointer-events-none" />

              {/* Viewfinder reticles */}
              <span className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-[#F58C1F]/70 pointer-events-none" />
              <span className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-[#F58C1F]/70 pointer-events-none" />

              <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#0A1936]/90 border border-[#1E3D78] text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F] rounded-[2px]">
                    <span>{service.number} / {media.modeTag}</span>
                  </span>
                  <span className="px-2.5 py-1 bg-[#F58C1F] text-[#0A1936] text-[10px] font-bold uppercase tracking-[0.12em] rounded-[2px]">
                    {media.rateAnchor}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#D8D9E6]">
                    {media.specLine}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F7F7FA] opacity-80 group-hover:opacity-100">
                    <Play className="w-3 h-3 fill-current text-[#F58C1F]" />
                    <span>{isHovered ? "Playing" : "Preview"}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-[#F7F7FA]">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-[#C8CBE0] leading-relaxed">
                  {service.shortDescription}
                </p>

                <ul className="space-y-2 pt-1 border-t border-[#1E3D78]/70">
                  {service.includes.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-[#C8CBE0] leading-relaxed pt-2 first:pt-2"
                    >
                      <Check className="w-3.5 h-3.5 text-[#F58C1F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#1E3D78] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F7FA] hover:text-[#F58C1F] transition-colors"
                >
                  <span>Start Enquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#F58C1F]" />
                </Link>
                <Link
                  href={`/services#${service.id}`}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#969AB8] hover:text-[#F7F7FA] transition-colors"
                >
                  <span>Scope &amp; Rates</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
