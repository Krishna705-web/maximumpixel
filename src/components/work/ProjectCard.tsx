"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Film, Play } from "lucide-react";
import { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
  index?: number;
  featuredLead?: boolean;
  reverseLead?: boolean;
  onScreenProject?: (project: ProjectItem) => void;
}

function ConceptTreatmentFrame({ project }: { project: ProjectItem }) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const aspectHint = project.durationOrFormat.split("·")[0]?.trim() || "16:9";

  const onEnter = () => {
    setHovered(true);
    videoRef.current?.play().catch(() => {});
  };

  const onLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="w-full h-full bg-[#0A1936] studio-grid-dark relative p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 group-hover:bg-[#102652] overflow-hidden"
    >
      {/* Subtle hover-to-reveal concept filming footage behind treatment frame */}
      {project.previewPosterUrl && (
        <Image
          src={project.previewPosterUrl}
          alt=""
          fill
          loading="eager"
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover transition-opacity duration-500 grayscale-[35%] ${
            hovered ? "opacity-[0.34]" : "opacity-[0.14]"
          }`}
        />
      )}
      {project.previewVideoUrl && (
        <video
          ref={videoRef}
          src={project.previewVideoUrl}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover grayscale-[35%] transition-opacity duration-300 ${
            hovered ? "opacity-[0.36]" : "opacity-0"
          }`}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1936]/90 via-[#0A1936]/55 to-[#0A1936]/80 pointer-events-none" />

      <div
        className="absolute inset-4 sm:inset-5 border border-[#D8D9E6]/15 pointer-events-none"
        aria-hidden="true"
      >
        <span className="absolute -top-px -left-px w-2.5 h-2.5 border-t border-l border-[#F58C1F]" />
        <span className="absolute -top-px -right-px w-2.5 h-2.5 border-t border-r border-[#F58C1F]" />
        <span className="absolute -bottom-px -left-px w-2.5 h-2.5 border-b border-l border-[#F58C1F]" />
        <span className="absolute -bottom-px -right-px w-2.5 h-2.5 border-b border-r border-[#F58C1F]" />
      </div>

      <div className="relative z-10 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
        <span>{project.serviceLine}</span>
        <span className="text-[#D8D9E6]">{aspectHint}</span>
      </div>

      <div className="relative z-10 my-auto py-4 space-y-2 max-w-md">
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#969AB8]">
          {project.projectStatus}
        </p>
        <p className="font-display font-semibold text-xl sm:text-2xl text-[#F7F7FA] tracking-[-0.02em] leading-snug">
          {project.title}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 pt-3 border-t border-white/10 text-[10px] uppercase tracking-[0.12em] text-[#C8CBE0]">
        <span>Treatment Blueprint · {project.startingPrice}</span>
        <span className="text-[#F58C1F]">{project.year}</span>
      </div>
    </div>
  );
}

function MediaFrame({
  project,
  sizes,
  playLabel,
  priority = false,
}: {
  project: ProjectItem;
  sizes: string;
  playLabel: string;
  priority?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  if (project.isPlaceholder) {
    return <ConceptTreatmentFrame project={project} />;
  }

  return (
    <div
      className="relative w-full h-full"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Image
        src={project.thumbnailUrl}
        alt={`${project.title} — ${project.category}`}
        fill
        priority={priority}
        loading="eager"
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      {project.videoUrl && (
        <video
          ref={videoRef}
          src={project.videoUrl}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />

      {project.videoUrl && (
        <div className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0A1936]/90 text-[#F7F7FA] text-[10px] font-medium uppercase tracking-[0.14em] rounded-[2px]">
          <Play className="w-3 h-3 fill-current text-[#F58C1F]" />
          <span>{playLabel}</span>
        </div>
      )}
    </div>
  );
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  featuredLead = false,
  reverseLead = false,
  onScreenProject,
}) => {
  if (featuredLead) {
    const isVertical = project.formatGroup === "9:16 Reels";
    return (
      <article className="border-b border-[#D8D9E6] pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {isVertical ? (
            <div
              className={`lg:col-span-5 bg-[#061024] studio-grid-dark border border-[#1E3D78] rounded-[2px] p-5 sm:p-7 flex items-center justify-center ${
                reverseLead ? "lg:order-2" : ""
              }`}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group relative w-full max-w-[290px] aspect-[9/16] overflow-hidden bg-black rounded-[2px] border border-[#1E3D78] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58C1F]"
              >
                <MediaFrame
                  project={project}
                  sizes="(max-width: 1024px) 290px, 290px"
                  playLabel="Hover to Preview · Play Case Study"
                  priority
                />
              </Link>
            </div>
          ) : (
            <Link
              href={`/work/${project.slug}`}
              className={`group lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-[#0A1936] rounded-[2px] border border-[#0A1936]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58C1F] ${
                reverseLead ? "lg:order-2" : ""
              }`}
            >
              <MediaFrame
                project={project}
                sizes="(max-width: 1024px) 100vw, 58vw"
                playLabel="Hover to Preview · Play Case Study"
                priority
              />
            </Link>
          )}

          <div
            className={`${isVertical ? "lg:col-span-7" : "lg:col-span-5"} space-y-5 ${
              reverseLead ? "lg:order-1" : ""
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D8D9E6] pb-3">
              <span className="editorial-label text-[#C96810]">{project.category}</span>
              <span className="text-[10px] font-medium uppercase tracking-[0.12em] px-2 py-0.5 border border-[#D8D9E6] bg-[#F7F7FA] text-[#555873] rounded-[2px]">
                {project.projectStatus}
              </span>
            </div>

            <Link
              href={`/work/${project.slug}`}
              className="block group focus:outline-none"
            >
              <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-[-0.025em] text-[#0A1936] group-hover:text-[#C96810] transition-colors leading-[1.08]">
                {project.title}
              </h3>
            </Link>

            <p className="text-sm sm:text-base text-[#555873] leading-relaxed">
              {project.overview}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.deliverables.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 bg-[#F7F7FA] border border-[#D8D9E6] text-[11px] text-[#555873] rounded-[2px]"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              {onScreenProject && project.videoUrl && (
                <button
                  type="button"
                  onClick={() => onScreenProject(project)}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#0A1936] hover:bg-[#17356E] text-[#F7F7FA] text-xs font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer"
                >
                  <Film className="w-3.5 h-3.5 text-[#F58C1F]" />
                  <span>Watch in Screening Room</span>
                </button>
              )}

              <Link
                href={`/contact?service=${encodeURIComponent(project.enquiryService)}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0A1936] hover:text-[#C96810] transition-colors"
              >
                <span>{project.startingPrice}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="border-b border-[#D8D9E6] pb-6 flex flex-col justify-between gap-4">
      <Link
        href={`/work/${project.slug}`}
        className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F58C1F]"
      >
        <div
          className={`relative w-full overflow-hidden bg-[#0A1936] rounded-[2px] border border-[#0A1936]/15 ${
            project.formatGroup === "9:16 Reels" ? "aspect-[9/16]" : "aspect-[16/10]"
          }`}
        >
          <MediaFrame
            project={project}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            playLabel="Live Reel"
          />
        </div>

        <div className="pt-4 space-y-2">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#C96810]">
              {project.category}
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#555873]">
              {project.durationOrFormat}
            </span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] text-[#0A1936] group-hover:text-[#C96810] transition-colors">
              {project.title}
            </h3>
            <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-[#555873] group-hover:text-[#0A1936] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <p className="text-sm text-[#555873] leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>
        </div>
      </Link>

      {/* Optional Footer Action Bar */}
      {onScreenProject && (
        <div className="pt-2 flex items-center justify-between gap-3 text-[11px]">
          <span className="font-medium uppercase tracking-[0.12em] text-[#555873]">
            {project.startingPrice}
          </span>
          {project.videoUrl ? (
            <button
              type="button"
              onClick={() => onScreenProject(project)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0A1936] hover:bg-[#17356E] text-[#F7F7FA] text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer"
            >
              <Play className="w-3 h-3 fill-current text-[#F58C1F]" />
              <span>Screen Reel</span>
            </button>
          ) : (
            <Link
              href={`/contact?service=${encodeURIComponent(project.enquiryService)}`}
              className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#0A1936] hover:text-[#C96810] transition-colors"
            >
              <span>Book This Format</span>
              <ArrowUpRight className="w-3 h-3 text-[#C96810]" />
            </Link>
          )}
        </div>
      )}
    </article>
  );
};
