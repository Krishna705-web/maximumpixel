"use client";

import React, { useState, useRef, useEffect } from "react";
import { PROCESS_STAGES } from "@/data/process";

const STAGE_DETAILS: Record<
  string,
  { focus: string; output: string; videoUrl: string; clipTag: string; rulerTag: string }
> = {
  "01": {
    focus: "Clarify brand objective, audience context, references and target platforms.",
    output: "Clear brief & production direction",
    videoUrl: "/videos/process/01-discovery.mp4",
    clipTag: "01_BRIEF.CAM",
    rulerTag: "PHASE 01 · BRIEF",
  },
  "02": {
    focus: "Lock shot list, visual mood, location timing, props and shoot schedule.",
    output: "Approved shot plan & call sheet",
    videoUrl: "/videos/process/02-preproduction.mp4",
    clipTag: "02_PLAN.CALL",
    rulerTag: "PHASE 02 · PLAN",
  },
  "03": {
    focus: "Execute stabilized camera work, controlled lighting and clean on-location framing.",
    output: "Organized high-resolution footage",
    videoUrl: "/videos/process/03-production.mp4",
    clipTag: "03_SHOOT.RAW",
    rulerTag: "PHASE 03 · SHOOT",
  },
  "04": {
    focus: "Shape rhythm, pacing, sound design, captions and balanced colour finishing.",
    output: "Review cut + included revision round",
    videoUrl: "/videos/process/04-postproduction.mp4",
    clipTag: "04_TIMELINE.LUT",
    rulerTag: "PHASE 04 · EDIT",
  },
  "05": {
    focus: "Export final masters in agreed aspect ratios and deliver cleanly via cloud transfer.",
    output: "Publish-ready master files",
    videoUrl: "/videos/process/05-delivery.mp4",
    clipTag: "05_MASTER.MOV",
    rulerTag: "PHASE 05 · EXPORT",
  },
};

export const ProcessInteractive: React.FC = () => {
  const [activeStep, setActiveStep] = useState("01");
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  useEffect(() => {
    for (const stage of PROCESS_STAGES) {
      const video = videoRefs.current[stage.step];
      if (!video) continue;
      if (hoveredStep === stage.step) {
        video.play().catch(() => { });
      } else {
        video.pause();
      }
    }
  }, [hoveredStep]);

  const currentIndex = Math.max(
    0,
    PROCESS_STAGES.findIndex((s) => s.step === activeStep)
  );
  const current = PROCESS_STAGES[currentIndex] || PROCESS_STAGES[0];
  const detail = STAGE_DETAILS[current.step];
  const playheadPercent = (currentIndex + 0.5) * 20;

  return (
    <div className="space-y-8 pt-6">
      {/* Studio Master Production Timeline Ruler */}
      <div className="hidden lg:block bg-[#0A1936] border border-[#1E3D78] rounded-t-[2px] px-4 py-2.5 relative overflow-hidden">
        <div className="grid grid-cols-5 items-center text-[10px] font-mono uppercase tracking-[0.12em]">
          {PROCESS_STAGES.map((stage) => {
            const meta = STAGE_DETAILS[stage.step];
            const isActive = stage.step === activeStep;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStep(stage.step)}
                className={`text-left px-2 py-0.5 cursor-pointer transition-colors ${isActive ? "text-[#F58C1F]" : "text-[#969AB8] hover:text-[#D8D9E6]"
                  }`}
              >
                {meta.rulerTag}
              </button>
            );
          })}
        </div>
        {/* Animated Amber Playhead Scrubber Indicator */}
        <div className="mt-2 h-[2px] w-full bg-[#1E3D78] relative">
          <div
            className="absolute top-0 bottom-0 left-0 bg-[#F58C1F]/60 transition-all duration-300"
            style={{ width: `${playheadPercent}%` }}
          />
          <span
            className="absolute -top-1 w-2.5 h-2.5 bg-[#F58C1F] rounded-[1px] transition-all duration-300"
            style={{ left: `calc(${playheadPercent}% - 5px)` }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* 5-Stage Timeline Clip Cards (Hover to reveal stage video) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t lg:border-t-0 border-b border-[#D8D9E6] lg:-mt-8">
        {PROCESS_STAGES.map((stage) => {
          const isActive = stage.step === activeStep;
          const isHovered = stage.step === hoveredStep;
          const stageMeta = STAGE_DETAILS[stage.step];

          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setActiveStep(stage.step)}
              onMouseEnter={() => {
                setActiveStep(stage.step);
                setHoveredStep(stage.step);
              }}
              onMouseLeave={() => setHoveredStep((prev) => (prev === stage.step ? null : prev))}
              onFocus={() => {
                setActiveStep(stage.step);
                setHoveredStep(stage.step);
              }}
              onBlur={() => setHoveredStep((prev) => (prev === stage.step ? null : prev))}
              className={`group relative overflow-hidden text-left py-8 sm:py-9 px-5 lg:px-6 border-b sm:border-b-0 lg:border-r last:border-r-0 last:border-b-0 border-[#D8D9E6] flex flex-col justify-between gap-6 transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58C1F] ${isHovered
                ? "bg-[#0A1936]"
                : isActive
                  ? "bg-[#EDEDF5]/75"
                  : "bg-[#F7F7FA]"
                }`}
            >
              {/* Reveal-on-hover low-opacity stage footage */}
              <div
                className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"
                  }`}
                aria-hidden="true"
              >
                <video
                  ref={(el) => {
                    videoRefs.current[stage.step] = el;
                  }}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover opacity-[0.34] grayscale-[35%] contrast-[1.08] scale-[1.03]"
                >
                  <source src={stageMeta.videoUrl} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-[#0A1936]/70 via-[#0A1936]/45 to-[#0A1936]/85" />
              </div>

              <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                <span
                  className={`inline-flex items-center justify-center w-8 h-8 text-xs font-display font-bold tracking-[0.08em] rounded-[2px] border transition-colors duration-300 ${isHovered
                    ? "bg-[#F58C1F] text-[#0A1936] border-[#F58C1F]"
                    : isActive
                      ? "bg-[#0A1936] text-[#F58C1F] border-[#0A1936]"
                      : "bg-transparent text-[#0A1936] border-[#0A1936]/30"
                    }`}
                >
                  {stage.step}
                </span>
                <span
                  className={`text-[9px] font-mono uppercase tracking-[0.1em] transition-colors duration-300 ${isHovered ? "text-[#F58C1F]" : "text-[#555873]"
                    }`}
                >
                  {stageMeta.clipTag}
                </span>
              </div>

              <div className="relative z-10 space-y-2">
                <h3
                  className={`font-display font-semibold text-xl tracking-[-0.02em] transition-colors duration-300 ${isHovered ? "text-[#F7F7FA]" : "text-[#0A1936]"
                    }`}
                >
                  {stage.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed transition-colors duration-300 ${isHovered ? "text-[#D8D9E6]" : "text-[#555873]"
                    }`}
                >
                  {stage.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Stage Detail Strip */}
      <div className="bg-[#0A1936] text-[#F7F7FA] p-6 sm:p-7 rounded-[2px] border border-[#1E3D78] grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-3 border-b md:border-b-0 md:border-r border-[#1E3D78] pb-4 md:pb-0 md:pr-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
            Stage {current.step} · {detail.clipTag}
          </p>
          <p className="font-display font-semibold text-xl text-[#F7F7FA] mt-1">
            {current.title}
          </p>
        </div>
        <div className="md:col-span-5">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#969AB8]">
            Studio Focus
          </p>
          <p className="text-sm text-[#D8D9E6] mt-1 leading-relaxed">{detail.focus}</p>
        </div>
        <div className="md:col-span-4 md:border-l border-[#1E3D78] md:pl-6">
          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#969AB8]">
            Stage Output
          </p>
          <p className="text-sm font-medium text-[#F58C1F] mt-1">{detail.output}</p>
        </div>
      </div>
    </div>
  );
};
