"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { TIMELINE_REELS, formatTimecode } from "@/data/timeline";

export const HeroReelStage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(TIMELINE_REELS[0].durationSec);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeReel = TIMELINE_REELS[activeIndex];
  const effectiveDuration = duration > 0 ? duration : activeReel.durationSec;
  const progressPct = Math.min(100, Math.max(0, (currentTime / effectiveDuration) * 100));

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPaused(false)).catch(() => {});
    } else {
      v.pause();
      setIsPaused(true);
    }
  };

  const jumpToSec = (sec: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = sec;
    setCurrentTime(sec);
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPaused(false)).catch(() => {});
    }
  };

  const handleSelectReel = (idx: number) => {
    setActiveIndex(idx);
    setCurrentTime(0);
    setDuration(TIMELINE_REELS[idx].durationSec);
    setIsPaused(false);
  };

  return (
    <div className="bg-[#061024] text-[#F7F7FA] p-3.5 sm:p-4 rounded-[2px] border border-[#1E3D78]">
      {/* Top Optical Monitor Bar */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#1E3D78] text-[10px] font-medium uppercase tracking-[0.14em]">
        <div className="flex items-center gap-2 text-[#D8D9E6]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F58C1F]" aria-hidden="true" />
          <span>Showreel Monitor · {activeReel.aspectLabel}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline font-mono text-[#F58C1F]">
            {formatTimecode(currentTime)}
          </span>
          <button
            type="button"
            onClick={toggleMute}
            className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#102652] hover:bg-[#16336B] text-[#D8D9E6] rounded-[2px] border border-[#1E3D78] transition-colors cursor-pointer"
            aria-label={isMuted ? "Unmute preview video" : "Mute preview video"}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3 h-3 text-[#F58C1F]" />
                <span>Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3 h-3 text-[#F58C1F]" />
                <span>Audio On</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Vertical-Friendly 4:5 Cinema Frame + Selector Rail */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
        <div className="sm:col-span-8 relative aspect-[4/5] w-full overflow-hidden bg-black rounded-[2px] border border-[#1E3D78]">
          <video
            ref={videoRef}
            key={activeReel.videoUrl}
            src={activeReel.videoUrl}
            poster={activeReel.posterUrl}
            autoPlay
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
            aria-label={activeReel.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />

          {/* Subtle Optical Viewfinder Corner Marks */}
          <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-[#F7F7FA]/50 pointer-events-none" />
          <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-[#F7F7FA]/50 pointer-events-none" />
          <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-[#F7F7FA]/50 pointer-events-none" />
          <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-[#F7F7FA]/50 pointer-events-none" />

          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
            <Link
              href={`/work/${activeReel.slug}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0A1936]/90 hover:bg-[#F58C1F] hover:text-[#0A1936] text-[#F7F7FA] text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors"
            >
              <span>Inspect Case Study</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Side Reel Selector Strip */}
        <div className="sm:col-span-4 flex sm:flex-col gap-2.5 justify-between">
          <div className="flex sm:flex-col gap-2.5 flex-1">
            {TIMELINE_REELS.map((reel, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => handleSelectReel(idx)}
                  className={`group flex-1 text-left p-2 rounded-[2px] border transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                    isSelected
                      ? "bg-[#102652] border-[#F58C1F]"
                      : "bg-[#0A1936] border-[#1E3D78] hover:border-[#555873]"
                  }`}
                >
                  <div className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-black">
                    <Image
                      src={reel.posterUrl}
                      alt={reel.title}
                      fill
                      loading="eager"
                      sizes="160px"
                      className="object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                          isSelected
                            ? "bg-[#F58C1F] text-[#0A1936]"
                            : "bg-[#0A1936]/80 text-[#F7F7FA]"
                        }`}
                      >
                        <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#F58C1F]">
                      Reel {reel.id}
                    </p>
                    <p className="text-[11px] font-medium text-[#F7F7FA] leading-snug line-clamp-2">
                      {reel.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <Link
            href="/work"
            className="hidden sm:flex items-center justify-between px-2.5 py-2 border border-[#1E3D78] hover:border-[#F58C1F] text-[10px] font-medium uppercase tracking-[0.12em] text-[#C8CBE0] hover:text-[#F7F7FA] rounded-[2px] transition-colors"
          >
            <span>All Studies</span>
            <ArrowUpRight className="w-3 h-3 text-[#F58C1F]" />
          </Link>
        </div>
      </div>

      {/* Mini NLE Timeline Scrub Strip */}
      <div className="mt-3 p-2.5 bg-[#0A1936] border border-[#1E3D78] rounded-[2px] space-y-2">
        <div className="flex items-center justify-between gap-2 text-[9px] font-mono uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-1 text-[#F7F7FA] hover:text-[#F58C1F] transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-2.5 h-2.5 fill-current text-[#F58C1F]" />
                <span>Resume Cut</span>
              </>
            ) : (
              <>
                <Pause className="w-2.5 h-2.5 fill-current text-[#F58C1F]" />
                <span>Timeline Live</span>
              </>
            )}
          </button>
          <span className="text-[#969AB8]">V1 CUTS · A1 FOLEY</span>
          <span className="text-[#F58C1F]">{formatTimecode(currentTime)}</span>
        </div>

        {/* Mini Clickable Cut Blocks + Moving Playhead */}
        <div className="relative flex gap-1 h-5">
          {activeReel.cuts.map((cut) => {
            const isCutActive =
              currentTime >= cut.startSec && currentTime < cut.endSec;
            const flexWeight = Math.max(1, cut.endSec - cut.startSec);
            return (
              <button
                key={cut.id}
                type="button"
                onClick={() => jumpToSec(cut.startSec)}
                title={`Jump to ${cut.label}`}
                style={{ flex: flexWeight }}
                className={`h-full rounded-[1px] border px-1.5 text-[8px] font-mono uppercase truncate text-left transition-colors cursor-pointer ${
                  isCutActive
                    ? "bg-[#17356E] border-[#F58C1F] text-[#F7F7FA]"
                    : "bg-[#102652] border-[#1E3D78] text-[#969AB8] hover:text-[#F7F7FA]"
                }`}
              >
                {cut.label}
              </button>
            );
          })}
          {/* Live Orange Playhead Hairline */}
          <span
            className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-[#F58C1F] z-10"
            style={{ left: `calc(${progressPct}% - 1px)` }}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Caption Bar */}
      <div className="pt-3 mt-3 border-t border-[#1E3D78] flex items-center justify-between gap-3 text-[11px] text-[#969AB8]">
        <span className="truncate">{activeReel.note}</span>
        <span className="shrink-0 uppercase tracking-[0.12em] text-[#F58C1F]">
          {activeReel.category}
        </span>
      </div>
    </div>
  );
};
