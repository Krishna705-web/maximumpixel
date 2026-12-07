"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Layers,
  Pause,
  Play,
  Sliders,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  TIMELINE_REELS,
  formatTimecode,
  getTimelineReelBySlug,
} from "@/data/timeline";

interface EditTimelineSuiteProps {
  defaultSlug?: string;
  lockedToReel?: boolean;
  compactHeader?: boolean;
}

const WAVEFORM_BARS = [
  32, 58, 44, 78, 90, 52, 66, 84, 38, 72, 95, 62, 48, 86, 70, 54, 88, 64, 40, 76,
  82, 48, 68, 92, 55, 60, 78, 42, 65, 50, 74, 36,
];

export const EditTimelineSuite: React.FC<EditTimelineSuiteProps> = ({
  defaultSlug,
  lockedToReel = false,
  compactHeader = false,
}) => {
  const [selectedSlug, setSelectedSlug] = useState(
    () => getTimelineReelBySlug(defaultSlug).slug
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [gradeEnabled, setGradeEnabled] = useState(true);
  const [captionsOverlay, setCaptionsOverlay] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(() => getTimelineReelBySlug(defaultSlug).durationSec);

  const videoRef = useRef<HTMLVideoElement>(null);
  const rulerRef = useRef<HTMLDivElement>(null);

  const reel = getTimelineReelBySlug(selectedSlug);
  const effectiveDuration = duration > 0 ? duration : reel.durationSec;
  const progressPct = Math.min(100, Math.max(0, (currentTime / effectiveDuration) * 100));

  const activeCut =
    reel.cuts.find((c) => currentTime >= c.startSec && currentTime < c.endSec) ||
    reel.cuts[0];

  useEffect(() => {
    setCurrentTime(0);
    setDuration(reel.durationSec);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [reel.slug, reel.durationSec]);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const jumpToSec = (sec: number, autoPlay = true) => {
    const v = videoRef.current;
    const clamped = Math.max(0, Math.min(effectiveDuration - 0.05, sec));
    setCurrentTime(clamped);
    if (v) {
      v.currentTime = clamped;
      if (autoPlay && v.paused) {
        v.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    }
  };

  const handleRulerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rulerRef.current) return;
    const rect = rulerRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    jumpToSec(ratio * effectiveDuration);
  };

  return (
    <div className="bg-[#061024] text-[#F7F7FA] border border-[#1E3D78] rounded-[2px] overflow-hidden">
      {/* Top NLE Toolbar */}
      <div className="px-4 sm:px-6 py-3.5 bg-[#0A1936] border-b border-[#1E3D78] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F58C1F]" aria-hidden="true" />
            <span>Maximum Pixel · NLE Edit Suite</span>
          </span>
          {!compactHeader && (
            <span className="hidden md:inline-block text-[10px] uppercase tracking-[0.12em] text-[#969AB8]">
              {reel.aspectLabel} · {reel.category}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!lockedToReel &&
            TIMELINE_REELS.map((item) => {
              const active = item.slug === reel.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setSelectedSlug(item.slug)}
                  className={`px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#F58C1F] text-[#0A1936] border-[#F58C1F]"
                      : "bg-[#102652] text-[#C8CBE0] border-[#1E3D78] hover:border-[#F58C1F]/60"
                  }`}
                >
                  Reel {item.id}: {item.title}
                </button>
              );
            })}
        </div>
      </div>

      {/* Main Workspace Grid: Left Program Monitor / Right Track Stack */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Program Monitor */}
        <div className="lg:col-span-5 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#1E3D78] flex flex-col justify-between gap-4 bg-[#061024]">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#969AB8]">
            <span>Program Monitor</span>
            <span className="font-mono text-[#F58C1F]">
              {formatTimecode(currentTime)} / {formatTimecode(effectiveDuration)}
            </span>
          </div>

          <div className="relative mx-auto w-full max-w-[300px] aspect-[9/16] bg-black rounded-[2px] overflow-hidden border border-[#1E3D78]">
            <video
              ref={videoRef}
              key={reel.videoUrl}
              src={reel.videoUrl}
              poster={reel.posterUrl}
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              onTimeUpdate={() => {
                if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
              }}
              onLoadedMetadata={() => {
                if (videoRef.current && videoRef.current.duration) {
                  setDuration(videoRef.current.duration);
                }
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className={`w-full h-full object-cover transition-[filter] duration-300 ${
                gradeEnabled
                  ? "contrast-[1.04] saturate-[1.08]"
                  : "contrast-[0.76] saturate-[0.35] brightness-[1.08]"
              }`}
            />

            {/* Viewfinder corners */}
            <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#F7F7FA]/45 pointer-events-none" />
            <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#F7F7FA]/45 pointer-events-none" />
            <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#F7F7FA]/45 pointer-events-none" />
            <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#F7F7FA]/45 pointer-events-none" />

            {/* Top-left Grade Status pill */}
            <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#0A1936]/90 border border-[#1E3D78] rounded-[2px] text-[9px] font-medium uppercase tracking-[0.12em] text-[#D8D9E6] pointer-events-none">
              {gradeEnabled ? reel.gradeLabel : reel.rawLabel}
            </div>

            {/* Optional V3 Caption/Beat overlay inside player */}
            {captionsOverlay && activeCut && (
              <div className="absolute bottom-12 inset-x-3 px-2.5 py-1.5 bg-[#0A1936]/85 border-l-2 border-[#F58C1F] rounded-[2px] pointer-events-none">
                <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                  {activeCut.track} · {activeCut.label}
                </p>
                <p className="text-[11px] text-[#F7F7FA] leading-tight mt-0.5">
                  {activeCut.trackNote}
                </p>
              </div>
            )}

            {/* Center Play/Pause overlay click target */}
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause edit preview" : "Play edit preview"}
              className="absolute inset-0 flex items-center justify-center group cursor-pointer focus:outline-none"
            >
              <span
                className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all ${
                  isPlaying
                    ? "opacity-0 group-hover:opacity-100 bg-[#0A1936]/85 border-[#F58C1F] text-[#F58C1F]"
                    : "opacity-100 bg-[#F58C1F] border-[#F58C1F] text-[#0A1936]"
                }`}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </span>
            </button>
          </div>

          {/* Transport Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1E3D78]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F58C1F] hover:bg-[#E07912] text-[#0A1936] text-[10px] font-bold uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3 h-3 fill-current" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Play Reel</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#102652] hover:bg-[#16336B] text-[#D8D9E6] text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] border border-[#1E3D78] transition-colors cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3 h-3 text-[#F58C1F]" />
                    <span>Muted</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3 h-3 text-[#F58C1F]" />
                    <span>Sound On</span>
                  </>
                )}
              </button>
            </div>

            {!lockedToReel && (
              <Link
                href={`/work/${reel.slug}`}
                className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#C8CBE0] hover:text-[#F58C1F] transition-colors"
              >
                <span>Case Study</span>
                <ArrowUpRight className="w-3 h-3 text-[#F58C1F]" />
              </Link>
            )}
          </div>
        </div>

        {/* Right: Interactive Multi-Track NLE Timeline */}
        <div className="lg:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-5 bg-[#0A1936]">
          {/* Track Toggles Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#1E3D78]">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                Sequence Anatomy · Click Any Cut to Scrub
              </p>
              <p className="text-xs text-[#C8CBE0] mt-0.5">
                Inspect how pacing, LUT grading, motion notes and foley lock together.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setGradeEnabled((g) => !g)}
                aria-pressed={gradeEnabled}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] border transition-colors cursor-pointer ${
                  gradeEnabled
                    ? "bg-[#102652] border-[#F58C1F] text-[#F7F7FA]"
                    : "bg-[#061024] border-[#1E3D78] text-[#969AB8]"
                }`}
              >
                <Sliders className="w-3 h-3 text-[#F58C1F]" />
                <span>{gradeEnabled ? "Grade: On" : "Grade: Raw Flat"}</span>
              </button>

              <button
                type="button"
                onClick={() => setCaptionsOverlay((c) => !c)}
                aria-pressed={captionsOverlay}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] border transition-colors cursor-pointer ${
                  captionsOverlay
                    ? "bg-[#102652] border-[#F58C1F] text-[#F7F7FA]"
                    : "bg-[#061024] border-[#1E3D78] text-[#969AB8]"
                }`}
              >
                <Layers className="w-3 h-3 text-[#F58C1F]" />
                <span>V3 Markers: {captionsOverlay ? "On" : "Off"}</span>
              </button>
            </div>
          </div>

          {/* Clickable Timecode Ruler + Playhead */}
          <div className="space-y-3">
            <div
              ref={rulerRef}
              onClick={handleRulerClick}
              role="slider"
              aria-label="Timeline playhead scrub ruler"
              aria-valuemin={0}
              aria-valuemax={Math.round(effectiveDuration)}
              aria-valuenow={Math.round(currentTime)}
              tabIndex={0}
              className="relative h-8 bg-[#061024] border border-[#1E3D78] rounded-[2px] cursor-pointer select-none overflow-hidden"
            >
              {/* Tick grid */}
              <div className="absolute inset-0 flex justify-between px-2 items-end pb-1 pointer-events-none">
                {[0, 0.25, 0.5, 0.75, 1].map((mark) => (
                  <div key={mark} className="flex flex-col items-center">
                    <span className="text-[9px] font-mono text-[#969AB8]">
                      00:{String(Math.round(mark * effectiveDuration)).padStart(2, "0")}
                    </span>
                    <span className="w-[1px] h-1.5 bg-[#1E3D78]" />
                  </div>
                ))}
              </div>

              {/* Active progress tint */}
              <div
                className="absolute inset-y-0 left-0 bg-[#F58C1F]/15 pointer-events-none"
                style={{ width: `${progressPct}%` }}
              />

              {/* Moving Playhead Marker */}
              <div
                className="absolute inset-y-0 w-[2px] bg-[#F58C1F] pointer-events-none"
                style={{ left: `calc(${progressPct}% - 1px)` }}
              >
                <span className="block -ml-[4px] w-2.5 h-2.5 bg-[#F58C1F] rounded-[1px]" />
              </div>
            </div>

            {/* Track Stack (V3, V2, V1 Cuts, A1 Audio) */}
            <div className="space-y-2.5 relative">
              {/* V3 — Titles & Motion Markers */}
              <div className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-2 sm:col-span-2 px-2 py-2 bg-[#061024] border border-[#1E3D78] rounded-[2px] text-[10px] font-mono text-[#969AB8]">
                  <span className="text-[#F58C1F] font-bold">V3</span> · FX
                </div>
                <div className="col-span-10 sm:col-span-10 h-9 bg-[#061024] border border-[#1E3D78] rounded-[2px] p-1 relative flex items-center">
                  <button
                    type="button"
                    onClick={() => setCaptionsOverlay((c) => !c)}
                    className={`h-full w-full px-3 rounded-[2px] border text-left flex items-center justify-between text-[11px] transition-colors cursor-pointer ${
                      captionsOverlay
                        ? "bg-[#17356E]/80 border-[#F58C1F]/60 text-[#F7F7FA]"
                        : "bg-[#102652]/40 border-[#1E3D78] text-[#969AB8]"
                    }`}
                  >
                    <span className="truncate font-medium">
                      Beat Overlay &amp; Kinetic Markers
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.12em] text-[#F58C1F] shrink-0">
                      {captionsOverlay ? "Visible" : "Bypassed"}
                    </span>
                  </button>
                </div>
              </div>

              {/* V2 — Colour Grade Adjustment Layer */}
              <div className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-2 sm:col-span-2 px-2 py-2 bg-[#061024] border border-[#1E3D78] rounded-[2px] text-[10px] font-mono text-[#969AB8]">
                  <span className="text-[#F58C1F] font-bold">V2</span> · LUT
                </div>
                <div className="col-span-10 sm:col-span-10 h-9 bg-[#061024] border border-[#1E3D78] rounded-[2px] p-1">
                  <button
                    type="button"
                    onClick={() => setGradeEnabled((g) => !g)}
                    className={`h-full w-full px-3 rounded-[2px] border text-left flex items-center justify-between text-[11px] transition-colors cursor-pointer ${
                      gradeEnabled
                        ? "bg-[#C96810]/25 border-[#F58C1F] text-[#F7F7FA]"
                        : "bg-[#102652]/40 border-[#1E3D78] text-[#969AB8]"
                    }`}
                  >
                    <span className="truncate font-medium">
                      Adjustment Layer: {gradeEnabled ? reel.gradeLabel : reel.rawLabel}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.12em] text-[#F58C1F] shrink-0">
                      Toggle Look
                    </span>
                  </button>
                </div>
              </div>

              {/* V1 — Primary Timeline Cuts (Clickable Chapters) */}
              <div className="grid grid-cols-12 gap-2 items-stretch">
                <div className="col-span-2 sm:col-span-2 px-2 py-2 bg-[#061024] border border-[#1E3D78] rounded-[2px] text-[10px] font-mono text-[#969AB8] flex items-center">
                  <span>
                    <span className="text-[#F58C1F] font-bold">V1</span> · CUT
                  </span>
                </div>
                <div className="col-span-10 sm:col-span-10 bg-[#061024] border border-[#1E3D78] rounded-[2px] p-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
                  {reel.cuts.map((cut) => {
                    const isActive = activeCut?.id === cut.id;
                    return (
                      <button
                        key={cut.id}
                        type="button"
                        onClick={() => jumpToSec(cut.startSec, true)}
                        className={`px-2.5 py-2 rounded-[2px] border text-left transition-colors cursor-pointer flex flex-col justify-between gap-0.5 ${
                          isActive
                            ? "bg-[#17356E] border-[#F58C1F] text-[#F7F7FA]"
                            : "bg-[#102652] border-[#1E3D78] text-[#C8CBE0] hover:border-[#F58C1F]/60"
                        }`}
                      >
                        <span className="text-[10px] font-semibold truncate">
                          {cut.label}
                        </span>
                        <span className="text-[9px] font-mono text-[#F58C1F]">
                          00:{String(Math.floor(cut.startSec)).padStart(2, "0")}s
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* A1 — Sound Design & Foley Waveform Track */}
              <div className="grid grid-cols-12 gap-2 items-center">
                <div className="col-span-2 sm:col-span-2 px-2 py-2 bg-[#061024] border border-[#1E3D78] rounded-[2px] text-[10px] font-mono text-[#969AB8]">
                  <span className="text-[#F58C1F] font-bold">A1</span> · SFX
                </div>
                <div className="col-span-10 sm:col-span-10 h-11 bg-[#061024] border border-[#1E3D78] rounded-[2px] px-2.5 py-1.5 flex items-center gap-1 overflow-hidden relative">
                  <div className="flex-1 flex items-center justify-between gap-[2px] h-full">
                    {WAVEFORM_BARS.map((height, i) => {
                      const barPct = ((i + 0.5) / WAVEFORM_BARS.length) * 100;
                      const played = barPct <= progressPct;
                      return (
                        <span
                          key={i}
                          className={`flex-1 rounded-[1px] transition-colors duration-150 ${
                            played ? "bg-[#F58C1F]" : "bg-[#1E3D78]"
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Active Cut Footer Details */}
          <div className="p-3.5 bg-[#061024] border border-[#1E3D78] rounded-[2px] flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                Active Sequence Marker · {activeCut?.label}
              </p>
              <p className="text-xs text-[#D8D9E6]">
                {activeCut?.trackNote} — {reel.note}
              </p>
            </div>
            <Link
              href="/contact?service=VIDEO%20EDITING"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#102652] hover:bg-[#F58C1F] hover:text-[#0A1936] text-[#F7F7FA] text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] border border-[#1E3D78] transition-colors shrink-0"
            >
              <span>Book Post-Production</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
