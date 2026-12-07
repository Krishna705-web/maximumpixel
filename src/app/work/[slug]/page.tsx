import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { PROJECTS, PORTFOLIO_DRIVE_URL, PORTFOLIO_RIGHTS_NOTICE, getProjectBySlug, getRelatedProjects } from "@/data/projects";
import { COMPANY_INFO } from "@/data/company";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/work/ProjectCard";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { EditTimelineSuite } from "@/components/video/EditTimelineSuite";

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

const SEQUEL_NOINDEX_ORDERS = new Set([3, 5, 6, 28, 30]);

function truncateAtWord(text: string, maxLen = 155): string {
  if (text.length <= maxLen) return text;
  const trimmed = text.slice(0, maxLen);
  const lastSpace = trimmed.lastIndexOf(" ");
  return lastSpace > 90 ? `${trimmed.slice(0, lastSpace).replace(/[.,;:\s]+$/, "")}.` : trimmed;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const seoDescription = truncateAtWord(
    `${project.shortDescription} Edited in Jaipur (9:16 vertical reel) by Maximum Pixel.`,
    158
  );
  const shouldIndex = !SEQUEL_NOINDEX_ORDERS.has(project.archiveOrder);

  return {
    title: `${project.title} · ${project.category}`,
    description: seoDescription,
    robots: {
      index: shouldIndex,
      follow: true,
    },
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} · ${project.category} | Maximum Pixel`,
      description: seoDescription,
      url: `${COMPANY_INFO.siteUrl}/work/${project.slug}`,
      images: [{ url: project.thumbnailUrl, alt: project.title }],
    },
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project.slug, 2);
  const roundedDuration = Math.max(1, Math.round(project.durationSec));
  const videoSchema = project.videoUrl
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name: `${project.title} — ${project.category} Reel Edit`,
        description: project.overview,
        thumbnailUrl: `${COMPANY_INFO.siteUrl}${project.thumbnailUrl}`,
        contentUrl: `${COMPANY_INFO.siteUrl}${project.videoUrl}`,
        uploadDate: "2026-11-24T10:00:00+05:30",
        duration: `PT${roundedDuration}S`,
        creator: {
          "@type": "Organization",
          name: COMPANY_INFO.name,
          url: COMPANY_INFO.siteUrl,
        },
      }
    : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY_INFO.siteUrl },
      { "@type": "ListItem", position: 2, name: "Work", item: `${COMPANY_INFO.siteUrl}/work` },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `${COMPANY_INFO.siteUrl}/work/${project.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#F7F7FA] text-[#0A1936]">
      {videoSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Breadcrumb & Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 pb-12">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#555873] hover:text-[#0A1936] transition-colors pb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Work</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#D8D9E6] items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="editorial-label text-[#F58C1F]">{project.category}</span>
              <span className="text-[#D8D9E6]">·</span>
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] px-2.5 py-0.5 border border-[#D8D9E6] bg-[#FFFFFF] text-[#0A1936] rounded-[2px]">
                {project.projectStatus}
              </span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.03]">
              {project.title}
            </h1>
            <p className="text-base sm:text-lg text-[#555873] max-w-2xl leading-relaxed">
              {project.overview}
            </p>
          </div>

          <div className="lg:col-span-4 grid grid-cols-2 gap-4 text-xs border-t lg:border-t-0 pt-6 lg:pt-0 border-[#D8D9E6]">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555873]">
                Scope
              </p>
              <p className="text-[#0A1936] font-medium mt-1">{project.serviceLine}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555873]">
                Format
              </p>
              <p className="text-[#0A1936] font-medium mt-1">{project.durationOrFormat}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555873]">
                Client
              </p>
              <p className="text-[#0A1936] font-medium mt-1">
                {project.clientName || "Studio Showcase"}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555873]">
                Year
              </p>
              <p className="text-[#0A1936] font-medium mt-1">{project.year}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Media Showcase */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-16">
        {project.videoUrl ? (
          <div className="space-y-4">
            <EditTimelineSuite
              defaultSlug={project.slug}
              lockedToReel
              compactHeader
            />
            <p className="text-xs text-[#555873] text-center max-w-2xl mx-auto">
              {project.credits}
            </p>
          </div>
        ) : (
          <div className="aspect-[16/9] w-full bg-[#FFFFFF] border border-dashed border-[#F58C1F] rounded-[2px] flex flex-col items-center justify-center p-8 text-center space-y-3">
            <span className="editorial-label text-[#F58C1F]">Concept Showcase</span>
            <p className="font-display font-semibold text-xl sm:text-2xl max-w-lg text-[#0A1936]">
              {project.title}
            </p>
            <p className="text-xs sm:text-sm text-[#555873] max-w-md leading-relaxed">
              {project.credits}
            </p>
          </div>
        )}
      </section>

      {/* Case Study Narrative */}
      <section className="border-t border-[#D8D9E6] bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
            {/* Requirements & Approach */}
            <div className="md:col-span-7 space-y-12">
              <div className="space-y-4">
                <p className="editorial-label text-[#F58C1F]">01 / Project Scope</p>
                <h2 className="font-display font-semibold text-2xl tracking-[-0.02em]">
                  Requirements &amp; Goals
                </h2>
                <ul className="space-y-3 border-t border-[#D8D9E6] pt-4">
                  {project.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#0A1936] leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F58C1F] mt-2.5 shrink-0" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <p className="editorial-label text-[#F58C1F]">02 / Creative Approach</p>
                <h2 className="font-display font-semibold text-2xl tracking-[-0.02em]">
                  Visual Direction &amp; Pacing
                </h2>
                <p className="text-sm sm:text-base text-[#555873] leading-relaxed border-t border-[#D8D9E6] pt-4">
                  {project.creativeApproach}
                </p>
              </div>
            </div>

            {/* Process & Deliverables */}
            <div className="md:col-span-5 space-y-10">
              <div className="p-6 sm:p-8 bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] space-y-4">
                <p className="editorial-label text-[#F58C1F]">03 / Production Process</p>
                <ol className="space-y-3">
                  {project.productionProcess.map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-[#0A1936]">
                      <span className="text-xs font-medium text-[#F58C1F] pt-0.5 shrink-0">
                        0{index + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="p-6 sm:p-8 bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] space-y-4">
                <p className="editorial-label text-[#F58C1F]">04 / Final Deliverables</p>
                <ul className="space-y-2.5">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-[#0A1936]">
                      <Check className="w-4 h-4 text-[#F58C1F] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-[#D8D9E6] space-y-2.5">
                  <Button
                    href={`/contact?service=${encodeURIComponent(project.enquiryService)}&project=${encodeURIComponent(project.title)}`}
                    variant="primary"
                    size="md"
                    fullWidth
                    showArrow
                  >
                    Discuss a Similar Edit
                  </Button>
                  <a
                    href={PORTFOLIO_DRIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 border border-[#D8D9E6] hover:border-[#0A1936] bg-[#FFFFFF] text-[#0A1936] text-[11px] font-medium uppercase tracking-[0.13em] rounded-[2px] transition-colors"
                  >
                    <span>Watch Full Archive on Google Drive</span>
                  </a>
                  <p className="text-[11px] text-[#555873] leading-relaxed pt-1">
                    {PORTFOLIO_RIGHTS_NOTICE}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {project.btsImages.length > 0 && (
            <div className="pt-16 mt-16 border-t border-[#D8D9E6] space-y-6">
              <div className="space-y-2">
                <p className="editorial-label text-[#F58C1F]">Production Archive</p>
                <h2 className="font-display font-semibold text-2xl tracking-[-0.02em]">
                  Behind the Scenes &amp; Stills
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.btsImages.map((bts) => (
                  <figure key={bts.caption} className="space-y-2.5">
                    <div className="aspect-[16/9] w-full bg-[#F7F7FA] border border-dashed border-[#F58C1F] rounded-[2px] flex flex-col items-center justify-center p-6 text-center">
                      <span className="editorial-label text-[#F58C1F]">BTS Frame</span>
                      <p className="text-xs text-[#555873] mt-2 max-w-sm">
                        {bts.caption}
                      </p>
                    </div>
                    <figcaption className="text-xs text-[#555873]">{bts.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related Projects */}
      <section className="border-t border-[#D8D9E6] bg-[#F7F7FA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 space-y-10">
          <div className="flex items-end justify-between gap-4 border-b border-[#D8D9E6] pb-6">
            <div className="space-y-2">
              <p className="editorial-label text-[#F58C1F]">Continue Exploring</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]">
                Related Projects
              </h2>
            </div>
            <Link
              href="/work"
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#0A1936] hover:text-[#F58C1F] transition-colors"
            >
              All Projects
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {relatedProjects.map((rel, idx) => (
              <ProjectCard key={rel.slug} project={rel} index={idx} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
