import { PROJECTS, getProjectBySlug } from "@/data/projects";

export interface TimelineCutSegment {
  id: string;
  label: string;
  trackNote: string;
  startSec: number;
  endSec: number;
  track: "V1" | "V2" | "V3";
}

export interface TimelineAudioCue {
  id: string;
  label: string;
  startSec: number;
  endSec: number;
}

export interface TimelineReelSpec {
  slug: string;
  id: string;
  title: string;
  category: string;
  durationSec: number;
  aspectLabel: string;
  videoUrl: string;
  posterUrl: string;
  note: string;
  gradeLabel: string;
  rawLabel: string;
  cuts: TimelineCutSegment[];
  audioCues: TimelineAudioCue[];
}

export function formatTimecode(seconds: number): string {
  const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const frames = Math.floor((safe - Math.floor(safe)) * 25);
  return `00:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
}

export const TIMELINE_REELS: TimelineReelSpec[] = [
  {
    slug: "01-cafe-skyfall-ambience-reel",
    id: "01",
    title: "Cafe Skyfall Ambience",
    category: "Cafe",
    durationSec: 20.6,
    aspectLabel: "9:16 · 00:21",
    videoUrl: "/videos/portfolio/01-cafe-skyfall-ambience-reel.mp4",
    posterUrl: "/images/portfolio/01-cafe-skyfall-ambience-reel.jpg",
    note: "Edited & colour-graded under studio assignment for Cafe Skyfall · Rights with commissioning studio & brand",
    gradeLabel: "Warm Hospitality Grade",
    rawLabel: "Camera Log Base",
    cuts: [
      {
        id: "c1",
        label: "01 Rooftop Reveal",
        trackNote: "Gimbal Approach · Twilight Terrace",
        startSec: 0,
        endSec: 6.2,
        track: "V1",
      },
      {
        id: "c2",
        label: "02 Table Craft",
        trackNote: "Close-Up Service · Lighting Glow",
        startSec: 6.2,
        endSec: 13.8,
        track: "V2",
      },
      {
        id: "c3",
        label: "03 Ambience Resolve",
        trackNote: "Wide Silhouette · Brand Lockup",
        startSec: 13.8,
        endSec: 20.6,
        track: "V3",
      },
    ],
    audioCues: [
      { id: "a1", label: "Evening Terrace Atmos", startSec: 0, endSec: 6.8 },
      { id: "a2", label: "Glass & Pour Foley", startSec: 6.8, endSec: 14.2 },
      { id: "a3", label: "Warm Acoustic Out", startSec: 14.2, endSec: 20.6 },
    ],
  },
  {
    slug: "02-automotive-cinematic-edit-01",
    id: "02",
    title: "Automotive Velocity Cut",
    category: "Automotive",
    durationSec: 22.4,
    aspectLabel: "9:16 · 00:22",
    videoUrl: "/videos/portfolio/02-automotive-cinematic-edit-01.mp4",
    posterUrl: "/images/portfolio/02-automotive-cinematic-edit-01.jpg",
    note: "Low-angle metallic grade & optical-flow speed ramps · Studio assignment post-production",
    gradeLabel: "Obsidian Contrast Grade",
    rawLabel: "Neutral Profile Base",
    cuts: [
      {
        id: "m1",
        label: "01 Ignition Hook",
        trackNote: "LED Light Reveal · Tight Detail",
        startSec: 0,
        endSec: 6.8,
        track: "V1",
      },
      {
        id: "m2",
        label: "02 Speed Ramp Run",
        trackNote: "Whip Match Cut · Body Contour",
        startSec: 6.8,
        endSec: 15.2,
        track: "V2",
      },
      {
        id: "m3",
        label: "03 Stance Resolve",
        trackNote: "Specular Highlight · Bass Hold",
        startSec: 15.2,
        endSec: 22.4,
        track: "V3",
      },
    ],
    audioCues: [
      { id: "ma1", label: "Sub-Bass Impact Hit", startSec: 0, endSec: 7.0 },
      { id: "ma2", label: "Exhaust & Whoosh Sync", startSec: 7.0, endSec: 15.5 },
      { id: "ma3", label: "Crisp Beat Outro", startSec: 15.5, endSec: 22.4 },
    ],
  },
  {
    slug: "27-fashion-rang-rajasthan-model-shoot-01",
    id: "03",
    title: "Rang Rajasthan Shoot",
    category: "Clothing & Fashion",
    durationSec: 20.3,
    aspectLabel: "9:16 · 00:20",
    videoUrl: "/videos/portfolio/27-fashion-rang-rajasthan-model-shoot-01.mp4",
    posterUrl: "/images/portfolio/27-fashion-rang-rajasthan-model-shoot-01.jpg",
    note: "Edited & colour-graded under studio assignment for Rang Rajasthan · Rights with commissioning studio & brand",
    gradeLabel: "Heritage Textile Grade",
    rawLabel: "Flat Log Base",
    cuts: [
      {
        id: "f1",
        label: "01 Lookbook Entry",
        trackNote: "Silhouette Reveal · Full Drape",
        startSec: 0,
        endSec: 6.4,
        track: "V1",
      },
      {
        id: "f2",
        label: "02 Craft & Twirl",
        trackNote: "Embroidery Close-Up · Motion Flow",
        startSec: 6.4,
        endSec: 13.8,
        track: "V2",
      },
      {
        id: "f3",
        label: "03 Campaign Lockup",
        trackNote: "Warm Tone Polish · Portrait Frame",
        startSec: 13.8,
        endSec: 20.3,
        track: "V3",
      },
    ],
    audioCues: [
      { id: "fa1", label: "Rhythmic Folk Intro", startSec: 0, endSec: 6.6 },
      { id: "fa2", label: "Silk & Swish Foley", startSec: 6.6, endSec: 14.0 },
      { id: "fa3", label: "Campaign Signature Out", startSec: 14.0, endSec: 20.3 },
    ],
  },
];

export function getTimelineReelBySlug(slug?: string): TimelineReelSpec {
  if (!slug) return TIMELINE_REELS[0];
  const preset = TIMELINE_REELS.find((r) => r.slug === slug);
  if (preset) return preset;

  const project = getProjectBySlug(slug) || PROJECTS[0];
  const d = Math.max(6, project.durationSec || 20);
  const t1 = Number((d * 0.3).toFixed(1));
  const t2 = Number((d * 0.68).toFixed(1));

  return {
    slug: project.slug,
    id: String(project.archiveOrder).padStart(2, "0"),
    title: project.title,
    category: project.category,
    durationSec: d,
    aspectLabel: project.durationOrFormat,
    videoUrl: project.videoUrl || `/videos/portfolio/${project.slug}.mp4`,
    posterUrl: project.thumbnailUrl,
    note: `${project.serviceLine} · ${project.category}`,
    gradeLabel: "Maximum Pixel Colour Grade",
    rawLabel: "Neutral Camera Log",
    cuts: [
      {
        id: `${project.slug}-v1`,
        label: "01 Opening Hook",
        trackNote: `Establishing Frame · ${project.category}`,
        startSec: 0,
        endSec: t1,
        track: "V1",
      },
      {
        id: `${project.slug}-v2`,
        label: "02 Hero Progression",
        trackNote: "Rhythmic Detail Cuts · Subject Motion",
        startSec: t1,
        endSec: t2,
        track: "V2",
      },
      {
        id: `${project.slug}-v3`,
        label: "03 Final Resolve",
        trackNote: "Grade & Sound Polish · Closing Beat",
        startSec: t2,
        endSec: d,
        track: "V3",
      },
    ],
    audioCues: [
      { id: `${project.slug}-a1`, label: "Ambient & Room Bed", startSec: 0, endSec: t1 },
      { id: `${project.slug}-a2`, label: "Transition & Action Foley", startSec: t1, endSec: t2 },
      { id: `${project.slug}-a3`, label: "Beat Resolve & Fade", startSec: t2, endSec: d },
    ],
  };
}
