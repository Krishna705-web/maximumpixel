"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { ProjectItem } from "@/data/projects";
import { formatTimecode } from "@/data/timeline";

interface ScreeningModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ScreeningModal: React.FC<ScreeningModalProps> = ({
  project,
  onClose,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(17);

  useEffect(() => {
    if (!project) return;
    setCurrentTime(0);
    setIsMuted(true);
    setIsPlaying(true);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project || !project.videoUrl) return null;

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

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
    const next = !isMuted;
    setIsMuted(next);
    if (videoRef.current) videoRef.current.muted = next;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Screening room: ${project.title}`}
      className="fixed inset-0 z-50 bg-[#040A18]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#061024] border border-[#1E3D78] rounded-[2px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Screening Bar */}
        <div className="px-4 sm:px-6 py-3 bg-[#0A1936] border-b border-[#1E3D78] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#F58C1F] shrink-0" />
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F7F7FA] truncate">
              Screening Room · {project.title}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline font-mono text-[11px] text-[#F58C1F]">
              {formatTimecode(currentTime)} / {formatTimecode(duration)}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close screening room"
              className="p-1.5 text-[#C8CBE0] hover:text-[#F58C1F] border border-[#1E3D78] rounded-[2px] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cinema Screen */}
        <div className="p-4 sm:p-6 bg-black flex justify-center">
          <div
            className={`relative w-full bg-black rounded-[2px] overflow-hidden border border-[#1E3D78] ${
              project.formatGroup === "16:9 & Multi"
                ? "max-w-2xl aspect-video"
                : "max-w-[300px] max-h-[60vh] aspect-[9/16]"
            }`}
          >
            <video
              ref={videoRef}
              key={project.videoUrl}
              src={project.videoUrl}
              poster={project.thumbnailUrl}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              preload="auto"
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
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Progress + Controls */}
        <div className="px-4 sm:px-6 py-4 bg-[#0A1936] border-t border-[#1E3D78] space-y-3">
          <div className="h-1.5 w-full bg-[#061024] border border-[#1E3D78] rounded-[1px] overflow-hidden">
            <div
              className="h-full bg-[#F58C1F] transition-all duration-100"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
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
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#102652] border border-[#1E3D78] text-[#D8D9E6] text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] cursor-pointer"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3 h-3 text-[#F58C1F]" />
                    <span>Unmute</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3 h-3 text-[#F58C1F]" />
                    <span>Audio On</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/work/${project.slug}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#F58C1F] text-[#F58C1F] hover:bg-[#F58C1F] hover:text-[#0A1936] text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors"
              >
                <span>Open Full NLE Breakdown</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
