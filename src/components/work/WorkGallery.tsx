"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownUp, ArrowUpRight, ExternalLink, Film, LayoutGrid, List, Play, ShieldCheck } from "lucide-react";
import {
  PORTFOLIO_CATEGORY_DESCRIPTIONS,
  PORTFOLIO_DRIVE_URL,
  PORTFOLIO_RIGHTS_NOTICE,
  PROJECT_CATEGORIES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  getCategoryCountMap,
} from "@/data/projects";
import { COMPANY_INFO } from "@/data/company";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ScreeningModal } from "@/components/work/ScreeningModal";

type SortMode =
  | "category-grouped"
  | "category-az"
  | "archive-asc"
  | "newest-desc"
  | "duration-asc";

type ViewMode = "grid" | "index";

const SORT_OPTIONS: { id: SortMode; label: string }[] = [
  { id: "category-grouped", label: "Category Wise (Grouped)" },
  { id: "category-az", label: "Category (A → Z)" },
  { id: "archive-asc", label: "Archive Order" },
  { id: "newest-desc", label: "Latest First" },
  { id: "duration-asc", label: "Duration (Short → Long)" },
];

const ORDERED_CATEGORIES = PROJECT_CATEGORIES.filter(
  (c): c is ProjectCategory => c !== "All"
);

function getCategorySlug(category: string): string {
  return `cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export const WorkGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const [sortMode, setSortMode] = useState<SortMode>("category-grouped");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [screeningProject, setScreeningProject] = useState<ProjectItem | null>(null);
  const [hoveredIndexProject, setHoveredIndexProject] = useState<ProjectItem>(PROJECTS[0]);
  const monitorVideoRef = useRef<HTMLVideoElement>(null);

  const categoryCounts = useMemo(() => getCategoryCountMap(), []);

  const sortedAndFilteredProjects = useMemo(() => {
    const base =
      selectedCategory === "All"
        ? [...PROJECTS]
        : PROJECTS.filter((project) => project.category === selectedCategory);

    switch (sortMode) {
      case "category-grouped": {
        const orderIndex = (cat: ProjectCategory) => ORDERED_CATEGORIES.indexOf(cat);
        return base.sort(
          (a, b) =>
            orderIndex(a.category) - orderIndex(b.category) ||
            a.archiveOrder - b.archiveOrder
        );
      }
      case "category-az":
        return base.sort(
          (a, b) =>
            a.category.localeCompare(b.category) ||
            a.archiveOrder - b.archiveOrder
        );
      case "archive-asc":
        return base.sort((a, b) => a.archiveOrder - b.archiveOrder);
      case "newest-desc":
        return base.sort((a, b) => b.archiveOrder - a.archiveOrder);
      case "duration-asc":
        return base.sort(
          (a, b) => a.durationSec - b.durationSec || a.archiveOrder - b.archiveOrder
        );
      default:
        return base;
    }
  }, [selectedCategory, sortMode]);

  const categoryGroups = useMemo(() => {
    if (sortMode !== "category-grouped") return [];
    const activeCategories =
      selectedCategory === "All" ? ORDERED_CATEGORIES : [selectedCategory];

    return activeCategories
      .map((cat) => ({
        category: cat,
        description: PORTFOLIO_CATEGORY_DESCRIPTIONS[cat],
        items: sortedAndFilteredProjects.filter((p) => p.category === cat),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, sortMode, sortedAndFilteredProjects]);

  useEffect(() => {
    if (
      sortedAndFilteredProjects.length > 0 &&
      !sortedAndFilteredProjects.some((p) => p.slug === hoveredIndexProject.slug)
    ) {
      setHoveredIndexProject(sortedAndFilteredProjects[0]);
    }
  }, [sortedAndFilteredProjects, hoveredIndexProject.slug]);

  useEffect(() => {
    const v = monitorVideoRef.current;
    if (!v || viewMode !== "index") return;
    v.load();
    v.play().catch(() => {});
  }, [hoveredIndexProject.slug, viewMode]);

  const activeMonitorVideo =
    hoveredIndexProject.videoUrl || hoveredIndexProject.previewVideoUrl;
  const activeMonitorPoster =
    hoveredIndexProject.previewPosterUrl || hoveredIndexProject.thumbnailUrl;

  return (
    <div className="space-y-10">
      {/* Full Drive Archive & Privacy Banner */}
      <div className="bg-[#0A1936] text-[#F7F7FA] border border-[#1E3D78] rounded-[2px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#102652] border border-[#1E3D78] rounded-[2px] text-[10px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Post-Production Portfolio · Client Privacy Protected</span>
            </span>
          </div>
          <h2 className="font-display font-semibold text-lg sm:text-xl tracking-[-0.015em] text-[#F7F7FA]">
            Watch the Complete 31-Video Editing Archive on Google Drive
          </h2>
          <p className="text-xs sm:text-sm text-[#C8CBE0] leading-relaxed">
            Private couple, wedding, Mayra &amp; Sangeet reels are hidden from public pages out of respect for client privacy. Commercial, decor, fashion and festive event edits remain playable below—or open the Google Drive folder to view the full portfolio archive.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={PORTFOLIO_DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F58C1F] hover:bg-[#E07912] text-[#0A1936] text-[11px] font-bold uppercase tracking-[0.13em] rounded-[2px] transition-colors"
          >
            <span>Open Drive Portfolio</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link
            href="/contact?service=Video%20Editing"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 border border-[#1E3D78] hover:border-[#F58C1F] bg-[#102652] text-[#F7F7FA] text-[11px] font-medium uppercase tracking-[0.13em] rounded-[2px] transition-colors"
          >
            <span>Book an Edit</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#F58C1F]" />
          </Link>
        </div>
      </div>

      {/* Studio Controls Toolbar */}
      <div className="space-y-4 pb-6 border-b border-[#D8D9E6]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Category Filter Tabs with Reel Counts */}
          <div
            className="flex flex-wrap items-center gap-2 sm:gap-2.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              const count = categoryCounts[category];
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] rounded-[2px] border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0A1936] text-[#F58C1F] border-[#0A1936]"
                      : "bg-[#F7F7FA] text-[#555873] border-[#D8D9E6] hover:border-[#0A1936] hover:text-[#0A1936]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-[2px] ${
                      isActive
                        ? "bg-[#102652] text-[#F7F7FA]"
                        : "bg-[#EDEDF5] text-[#555873]"
                    }`}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid vs Director Index View Switcher */}
          <div className="inline-flex items-center bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-[#0A1936] text-[#F7F7FA]"
                  : "text-[#555873] hover:text-[#0A1936]"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#F58C1F]" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-pressed={viewMode === "index"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer ${
                viewMode === "index"
                  ? "bg-[#0A1936] text-[#F7F7FA]"
                  : "text-[#555873] hover:text-[#0A1936]"
              }`}
            >
              <List className="w-3.5 h-3.5 text-[#F58C1F]" />
              <span>Director Index</span>
            </button>
          </div>
        </div>

        {/* Category-Wise Sort Bar + Live Reel Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#555873] mr-1">
              <ArrowDownUp className="w-3.5 h-3.5 text-[#C96810]" />
              <span>Sort By:</span>
            </span>
            {SORT_OPTIONS.map((opt) => {
              const active = sortMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortMode(opt.id)}
                  aria-pressed={active}
                  className={`px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.11em] rounded-[2px] border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#17356E] text-[#F7F7FA] border-[#17356E]"
                      : "bg-transparent text-[#555873] border-[#D8D9E6] hover:border-[#0A1936] hover:text-[#0A1936]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#555873]">
            Showing{" "}
            <span className="text-[#0A1936] font-bold">
              {sortedAndFilteredProjects.length}
            </span>{" "}
            {sortedAndFilteredProjects.length === 1 ? "production" : "productions"}
          </p>
        </div>

        {/* Quick Category Jump Strip (when grouped with All active) */}
        {viewMode === "grid" &&
          sortMode === "category-grouped" &&
          selectedCategory === "All" && (
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#D8D9E6]/70">
              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555873] mr-1">
                Jump to Chapter:
              </span>
              {categoryGroups.map((grp, idx) => (
                <a
                  key={grp.category}
                  href={`#${getCategorySlug(grp.category)}`}
                  className="text-[10px] font-medium uppercase tracking-[0.11em] px-2 py-1 bg-[#F7F7FA] hover:bg-[#0A1936] text-[#0A1936] hover:text-[#F58C1F] border border-[#D8D9E6] rounded-[2px] transition-colors"
                >
                  {String(idx + 1).padStart(2, "0")} · {grp.category} ({grp.items.length})
                </a>
              ))}
            </div>
          )}
      </div>

      {/* Empty State */}
      {sortedAndFilteredProjects.length === 0 ? (
        <div className="py-16 border-b border-[#D8D9E6] flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-[#555873]">
            No reels match the selected category filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSortMode("category-grouped");
            }}
            className="px-3.5 py-1.5 bg-[#0A1936] text-[#F7F7FA] text-[10px] font-medium uppercase tracking-[0.14em] rounded-[2px] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === "index" ? (
        /* ════════════════════════════════════════════════════════
           DIRECTOR'S CALL-SHEET INDEX VIEW + PINNED MONITOR
           ════════════════════════════════════════════════════════ */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 divide-y divide-[#D8D9E6] border-t border-b border-[#D8D9E6] bg-[#F7F7FA] rounded-[2px]">
            {sortedAndFilteredProjects.map((project, idx) => {
              const isSelected = hoveredIndexProject.slug === project.slug;
              return (
                <div
                  key={project.slug}
                  onMouseEnter={() => setHoveredIndexProject(project)}
                  className={`p-5 sm:p-6 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isSelected ? "bg-[#0A1936] text-[#F7F7FA]" : "hover:bg-[#EDEDF5]/80"
                  }`}
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.14em]">
                      <span className="text-[#F58C1F] font-mono">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className={isSelected ? "text-[#C8CBE0]" : "text-[#555873]"}>
                        {project.category} · {project.durationOrFormat}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-[2px] border text-[9px] ${
                          isSelected
                            ? "border-[#1E3D78] bg-[#102652] text-[#D8D9E6]"
                            : "border-[#D8D9E6] bg-[#FFFFFF] text-[#555873]"
                        }`}
                      >
                        Archive #{String(project.archiveOrder).padStart(2, "0")}
                      </span>
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      className="block group focus:outline-none"
                    >
                      <h3
                        className={`font-display font-semibold text-lg sm:text-xl tracking-[-0.02em] ${
                          isSelected
                            ? "text-[#F7F7FA] group-hover:text-[#F58C1F]"
                            : "text-[#0A1936] group-hover:text-[#C96810]"
                        } transition-colors`}
                      >
                        {project.title}
                      </h3>
                    </Link>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`text-[10px] font-medium uppercase tracking-[0.12em] ${
                        isSelected ? "text-[#F58C1F]" : "text-[#555873]"
                      }`}
                    >
                      {project.startingPrice}
                    </span>

                    {project.videoUrl && (
                      <button
                        type="button"
                        onClick={() => setScreeningProject(project)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#F58C1F] text-[#0A1936] text-[10px] font-bold uppercase tracking-[0.12em] rounded-[2px] cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>Screen</span>
                      </button>
                    )}

                    <Link
                      href={`/work/${project.slug}`}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 border text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors ${
                        isSelected
                          ? "border-[#1E3D78] bg-[#102652] text-[#F7F7FA] hover:border-[#F58C1F]"
                          : "border-[#D8D9E6] text-[#0A1936] hover:border-[#0A1936]"
                      }`}
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pinned Right Preview Monitor */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-[#061024] text-[#F7F7FA] border border-[#1E3D78] rounded-[2px] p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#1E3D78] pb-3 text-[10px] font-medium uppercase tracking-[0.14em]">
              <span className="text-[#F58C1F] inline-flex items-center gap-2">
                <Film className="w-3.5 h-3.5" />
                <span>Index Preview Monitor</span>
              </span>
              <span className="text-[#969AB8]">{hoveredIndexProject.durationOrFormat}</span>
            </div>

            <div
              className={`relative bg-black rounded-[2px] overflow-hidden border border-[#1E3D78] ${
                hoveredIndexProject.formatGroup === "9:16 Reels"
                  ? "mx-auto w-full max-w-[260px] aspect-[9/16]"
                  : "w-full aspect-[16/10]"
              }`}
            >
              <Image
                src={activeMonitorPoster}
                alt={hoveredIndexProject.title}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              {activeMonitorVideo && (
                <video
                  ref={monitorVideoRef}
                  key={activeMonitorVideo}
                  src={activeMonitorVideo}
                  muted
                  loop
                  playsInline
                  autoPlay
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#061024]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.12em]">
                <span className="text-[#F7F7FA] font-medium truncate">
                  {hoveredIndexProject.category} · {hoveredIndexProject.serviceLine}
                </span>
                <span className="text-[#F58C1F] shrink-0">
                  {hoveredIndexProject.startingPrice}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-display font-semibold text-lg text-[#F7F7FA]">
                {hoveredIndexProject.title}
              </p>
              <p className="text-xs text-[#C8CBE0] leading-relaxed">
                {hoveredIndexProject.shortDescription}
              </p>
            </div>
          </aside>
        </div>
      ) : sortMode === "category-grouped" ? (
        /* ════════════════════════════════════════════════════════
           CATEGORY-WISE GROUPED CHAPTERS VIEW
           ════════════════════════════════════════════════════════ */
        <div className="space-y-16">
          {categoryGroups.map((group, groupIdx) => (
            <section
              key={group.category}
              id={getCategorySlug(group.category)}
              className="scroll-mt-24 space-y-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D8D9E6] pb-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <p className="editorial-label text-[#C96810]">
                      {String(groupIdx + 1).padStart(2, "0")} / Category Chapter
                    </p>
                    <span className="px-2 py-0.5 bg-[#0A1936] text-[#F58C1F] font-mono text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px]">
                      {String(group.items.length).padStart(2, "0")}{" "}
                      {group.items.length === 1 ? "Reel" : "Reels"}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-[#0A1936]">
                    {group.category.toUpperCase()}
                  </h2>
                </div>
                <p className="text-xs text-[#555873] max-w-md">{group.description}</p>
              </div>

              {group.items.length === 1 ? (
                <ProjectCard
                  project={group.items[0]}
                  featuredLead
                  reverseLead={groupIdx % 2 === 1}
                  onScreenProject={setScreeningProject}
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                  {group.items.map((project, idx) => (
                    <ProjectCard
                      key={project.slug}
                      project={project}
                      index={idx}
                      onScreenProject={setScreeningProject}
                    />
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      ) : sortedAndFilteredProjects.length === 1 ? (
        /* Single Match Spotlight */
        <ProjectCard
          project={sortedAndFilteredProjects[0]}
          featuredLead
          onScreenProject={setScreeningProject}
        />
      ) : (
        /* Flat Sorted Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-11">
          {sortedAndFilteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={idx}
              onScreenProject={setScreeningProject}
            />
          ))}
        </div>
      )}

      {/* Rights Attribution & Removal Notice */}
      <div className="pt-8 border-t border-[#D8D9E6]">
        <div className="bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#555873] leading-relaxed max-w-3xl">
            <span className="font-semibold uppercase tracking-[0.12em] text-[#0A1936] mr-2">
              Editing Credit &amp; Rights Notice:
            </span>
            {PORTFOLIO_RIGHTS_NOTICE}
          </p>
          <a
            href={`mailto:${COMPANY_INFO.email}?subject=Portfolio%20Attribution%20or%20Removal%20Request`}
            className="shrink-0 text-[11px] font-medium uppercase tracking-[0.12em] text-[#0A1936] hover:text-[#C96810] border border-[#D8D9E6] px-3 py-2 rounded-[2px] bg-[#FFFFFF] transition-colors"
          >
            Rights / Takedown Email
          </a>
        </div>
      </div>

      {/* Interactive Cinema Screening Modal */}
      <ScreeningModal
        project={screeningProject}
        onClose={() => setScreeningProject(null)}
      />
    </div>
  );
};
