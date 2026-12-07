export type ProjectCategory =
  | "Cafe"
  | "Automotive"
  | "Wedding Decor"
  | "Event Planner"
  | "Clothing & Fashion"
  | "Events & Parties";

export type ProjectFormatGroup = "9:16 Reels" | "16:9 & Multi";

export const PORTFOLIO_DRIVE_URL =
  "https://drive.google.com/drive/folders/1uN1Q-pw2O0dwyPAkUen3eZVK9lYWOFbt";

export const PORTFOLIO_RIGHTS_NOTICE =
  "Post-production & editing showcase. Videos displayed below were edited on commissioning studio or planner assignments; original footage, venue and brand rights remain with the commissioning studio, featured brands and clients. For attribution updates or immediate removal, email studio@maximumpixel.online.";

export interface ProjectItem {
  slug: string;
  archiveOrder: number;
  title: string;
  category: ProjectCategory;
  formatGroup: ProjectFormatGroup;
  serviceLine: string;
  startingPrice: string;
  enquiryService: string;
  projectStatus: string;
  isPlaceholder: boolean;
  clientName?: string;
  year: string;
  durationSec: number;
  durationOrFormat: string;
  thumbnailUrl: string;
  videoUrl?: string;
  previewVideoUrl?: string;
  previewPosterUrl?: string;
  featured: boolean;
  shortDescription: string;
  overview: string;
  requirements: string[];
  creativeApproach: string;
  productionProcess: string[];
  deliverables: string[];
  btsImages: { src?: string; caption: string }[];
  credits: string;
}

export const PROJECT_CATEGORIES: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Cafe",
  "Automotive",
  "Wedding Decor",
  "Event Planner",
  "Clothing & Fashion",
  "Events & Parties",
] as const;

export const PORTFOLIO_CATEGORY_DESCRIPTIONS: Record<ProjectCategory, string> = {
  Cafe: "Hospitality atmosphere, interior lighting and table-service social reels edited & colour-graded for cafe clients.",
  Automotive: "Rolling detail cuts, dramatic contrast grading and speed-ramped automotive edits.",
  "Wedding Decor": "Architectural mandap, floral staging, haldi, mehandi and sangeet decor edits focusing purely on venue design.",
  "Event Planner": "Anniversary setups, behind-the-scenes staging transformations and event planner showcase reels.",
  "Clothing & Fashion": "Editorial textile movement, lookbook pacing and ethnic-wear campaign edits.",
  "Events & Parties": "Festive Diwali coverage and celebration recap edits delivered for studio assignments.",
};

interface CategoryBlueprint {
  serviceLine: string;
  startingPrice: string;
  enquiryService: string;
  requirements: string[];
  productionProcess: string[];
  deliverables: string[];
}

const CATEGORY_DEFAULTS: Record<ProjectCategory, CategoryBlueprint> = {
  Cafe: {
    serviceLine: "Post-Production · Cafe Edit",
    startingPrice: "Edits ₹900 – ₹1,800+",
    enquiryService: "Video Editing & Grading",
    requirements: [
      "Warm ambient pacing suited for Instagram Reels & venue discovery",
      "Clean rhythm uniting interior lighting, beverage pours and spatial plates",
      "Balanced skin tones alongside warm tungsten hospitality highlights",
    ],
    productionProcess: [
      "Dailies ingest & best-take curation from studio camera cards",
      "Stabilized beat-synced assembly pairing wide reveals and table details",
      "Warm hospitality colour grade & layered ambient sound mix",
    ],
    deliverables: ["9:16 Vertical Master Reel (H.264)", "Custom Hospitality LUT Grade", "Clean Stereo Audio Mix"],
  },
  Automotive: {
    serviceLine: "Post-Production · Automotive Edit",
    startingPrice: "Edits ₹1,200 – ₹2,800+",
    enquiryService: "Video Editing & Grading",
    requirements: [
      "Dynamic speed ramping locked tightly to bass transients",
      "Reflection & contrast polish across dark metallic surfaces",
      "Sharp whip match cuts designed for mobile retention",
    ],
    productionProcess: [
      "Transient beat mapping across hero rolling & detail shots",
      "Optical-flow velocity ramping between low-angle passes",
      "Specular contrast grading & layered whoosh/engine SFX",
    ],
    deliverables: ["9:16 Vertical Automotive Cut", "Speed-Ramped Master Timeline", "Layered SFX & Grade"],
  },
  "Wedding Decor": {
    serviceLine: "Post-Production · Decor Edit",
    startingPrice: "Edits ₹1,000 – ₹2,200+",
    enquiryService: "Video Editing & Grading",
    requirements: [
      "Highlight floral palettes, mandap symmetry and lighting rigs cleanly",
      "Smooth wide-to-macro pacing for wedding decorators & planners",
      "True-to-palette colour reproduction across mixed venue fixtures",
    ],
    productionProcess: [
      "Architectural & macro clip selection from venue walkthrough footage",
      "Warp/optical stabilization paired with bar-synced transitions",
      "True-tone colour balance & social-ready vertical master export",
    ],
    deliverables: ["9:16 Decor Showcase Edit", "Venue-Accurate Colour Grade", "Vertical Web & Social Master"],
  },
  "Event Planner": {
    serviceLine: "Post-Production · Planner Reel",
    startingPrice: "Edits ₹1,000 – ₹2,200+",
    enquiryService: "Video Editing & Grading",
    requirements: [
      "Connect behind-the-scenes setup effort seamlessly with final decor reveals",
      "Showcase table details, floral framing and ambient celebration lighting",
      "Pacing tailored for anniversary & event planners' Instagram portfolios",
    ],
    productionProcess: [
      "Curate setup BTS clips alongside polished anniversary decor walkthroughs",
      "Match-cut assembly bridging preparation energy into finished styling",
      "Balanced interior colour grade & crisp vertical master delivery",
    ],
    deliverables: ["9:16 Planner Showcase Edit", "BTS-to-Reveal Sequence Cut", "Warm Interior Colour Grade"],
  },
  "Clothing & Fashion": {
    serviceLine: "Post-Production · Fashion Edit",
    startingPrice: "Edits ₹1,200 – ₹2,800+",
    enquiryService: "Video Editing & Grading",
    requirements: [
      "Showcase garment silhouette, embroidery craft and fabric drape cleanly",
      "Cohesive pacing suited for designer launch drops and reels",
      "Accurate fabric dye calibration paired with natural skin tones",
    ],
    productionProcess: [
      "Best-stride & twirl take curation prioritizing garment motion",
      "Rhythmic editorial assembly between wide lookbook & detail plates",
      "True-fabric colour grading & crisp transition polish",
    ],
    deliverables: ["9:16 Fashion Campaign Edit", "True-Fabric Colour Profile", "Lookbook Social Master"],
  },
  "Events & Parties": {
    serviceLine: "Post-Production · Event Edit",
    startingPrice: "Edits ₹1,200 – ₹2,800+",
    enquiryService: "Video Editing & Grading",
    requirements: [
      "Condense evening venue energy and celebration beats into one flow",
      "Preserve vibrant festive lighting cleanly without clipping",
      "Blend ambient crowd energy with music seamlessly",
    ],
    productionProcess: [
      "Event card review and highlight arc structuring",
      "Beat-aligned montage pacing across arrivals, toasts and lights",
      "Low-light noise cleanup & social vertical export",
    ],
    deliverables: ["9:16 Event Recap Edit", "Low-Light Colour Polish", "Social Ready MP4 Master"],
  },
};

interface RawReelSeed {
  order: number;
  slug: string;
  title: string;
  category: ProjectCategory;
  durationSec: number;
  featured?: boolean;
  shortDescription: string;
  overview: string;
  creativeApproach: string;
  clientName?: string;
}

const RAW_REELS: RawReelSeed[] = [
  {
    order: 1,
    slug: "01-cafe-skyfall-ambience-reel",
    title: "Cafe Skyfall Ambience Reel",
    category: "Cafe",
    durationSec: 20.6,
    featured: true,
    clientName: "Cafe Skyfall (Studio Assignment)",
    shortDescription:
      "Moody rooftop dining ambience, warm pendant reflections and table-side pacing edited for Cafe Skyfall.",
    overview:
      "Edited and colour-graded on a commissioning studio assignment for Cafe Skyfall, weaving twilight seating plates, warm tungsten glow and beverage highlights inside a 21-second vertical cut.",
    creativeApproach:
      "Alternates gliding architecture plates with tight glass-and-garnish reveals, grading shadows cool indigo while keeping table highlights warm amber.",
  },
  {
    order: 2,
    slug: "02-automotive-cinematic-edit-01",
    title: "Automotive Cinematic Edit 01",
    category: "Automotive",
    durationSec: 22.4,
    featured: true,
    shortDescription:
      "Aggressive low-angle metal lines, speed-ramped transitions and dark contrast polish built for social impact.",
    overview:
      "High-tempo vertical automotive edit emphasizing headlight signatures, alloy motion and sculpted bodywork through crisp rhythmic cuts.",
    creativeApproach:
      "Assembled around hard musical hits with whip match cuts and deep matte shadows so metallic reflections pop cleanly on mobile screens.",
  },
  {
    order: 3,
    slug: "03-automotive-cinematic-edit-02",
    title: "Automotive Cinematic Edit 02",
    category: "Automotive",
    durationSec: 36.6,
    shortDescription:
      "Extended 37-second automotive sequence blending rolling exterior reveals, cockpit cues and sculpted stance.",
    overview:
      "Longer-arc automotive edit pacing cleanly between calm dramatic anticipation holds and rapid multi-cut exterior/detail escalations.",
    creativeApproach:
      "Balances slower teaser holds at the opening with tight velocity ramps and steel-blue shadows into the climax.",
  },
  {
    order: 4,
    slug: "04-wedding-decor-showcase-01",
    title: "Wedding Decor Showcase 01",
    category: "Wedding Decor",
    durationSec: 25.8,
    featured: true,
    shortDescription:
      "Architectural venue staging edit tracking floral arches, ambient uplighting and layered mandap symmetry.",
    overview:
      "Edited on a commissioning studio assignment to spotlight grand entrance aisles, layered botanicals and ceiling drapery.",
    creativeApproach:
      "Clean stabilizer pacing preserves spatial scale before cutting smoothly into crystal and floral macro details.",
  },
  {
    order: 5,
    slug: "05-wedding-decor-showcase-02",
    title: "Wedding Decor Showcase 02",
    category: "Wedding Decor",
    durationSec: 27.0,
    shortDescription:
      "Evening banquet and chandelier staging cut highlighting depth, symmetry and warm brass accents.",
    overview:
      "Architectural wedding decor edit showcasing twilight venue illumination, seating vignettes and floral backdrops.",
    creativeApproach:
      "Balances cool dusk highlights with warm tungsten interior glow, keeping floral pastels natural throughout.",
  },
  {
    order: 6,
    slug: "06-wedding-decor-highlight-01",
    title: "Wedding Decor Highlight 01",
    category: "Wedding Decor",
    durationSec: 25.2,
    shortDescription:
      "Crisp 25-second decor highlight reel edited for rapid planner portfolio browsing and venue discovery.",
    overview:
      "Fast-reading post-production cut pairing wide venue establishing reveals with tabletop styling and suspended light fixtures.",
    creativeApproach:
      "Cut cleanly on musical bar changes so each shot presents a distinct decor zone without repetition.",
  },
  {
    order: 7,
    slug: "07-wedding-decor-details",
    title: "Wedding Decor Details",
    category: "Wedding Decor",
    durationSec: 16.1,
    shortDescription:
      "Focused 16-second tactile detail edit spotlighting tableware textures, candles and custom signage.",
    overview:
      "Punchy short-form detail study edited tightly around cutlery shine, pastel petals, candle flicker and bespoke table stationery.",
    creativeApproach:
      "Fluid cross-dissolves and gentle speed smoothing give the 16-second cut an unhurried luxury lookbook cadence.",
  },
  {
    order: 9,
    slug: "09-wedding-haldi-decor",
    title: "Haldi Decor Reel",
    category: "Wedding Decor",
    durationSec: 19.1,
    shortDescription:
      "Sunlit marigold yellows, cane accents and vibrant daytime ceremony styling edited in 19 seconds.",
    overview:
      "Bright outdoor Haldi setup edit spotlighting traditional marigold garlands, brass urli bowls and festive seating decor.",
    creativeApproach:
      "Highlight-protected colour grade keeps bright marigold yellows rich and saturated without clipping petals.",
  },
  {
    order: 10,
    slug: "10-wedding-mehandi-decor",
    title: "Mehandi Decor Reel",
    category: "Wedding Decor",
    durationSec: 27.0,
    shortDescription:
      "Playful afternoon courtyard palette edit uniting emerald botanicals, colourful tassels and lounge vignettes.",
    overview:
      "Decor highlight edit featuring bespoke Mehandi carnival styling—colourful cushions, cane swings, floral arches and shaded seating.",
    creativeApproach:
      "Upbeat rhythm pairs wide courtyard movements with energetic whip transitions across vibrant textile hues.",
  },
  {
    order: 11,
    slug: "11-wedding-sangeet-decor",
    title: "Sangeet Decor Reel",
    category: "Wedding Decor",
    durationSec: 31.1,
    shortDescription:
      "Dramatic stage trusses, crystal chandelier styling and dancefloor scale edited prior to showtime.",
    overview:
      "Nighttime Sangeet venue edit spotlighting LED stage depth, light tunnels and cocktail lounge staging.",
    creativeApproach:
      "Dynamic-range recovery retains bright stage bulbs cleanly while keeping deep nighttime backdrop contrast intact.",
  },
  {
    order: 27,
    slug: "27-fashion-rang-rajasthan-model-shoot-01",
    title: "Rang Rajasthan Model Shoot 01",
    category: "Clothing & Fashion",
    durationSec: 20.3,
    featured: true,
    clientName: "Rang Rajasthan (Studio Assignment)",
    shortDescription:
      "Ethnic apparel lookbook edited for Rang Rajasthan celebrating handcrafted print motion and heritage silhouettes.",
    overview:
      "Commercial fashion reel edited and colour-graded on studio assignment for Rang Rajasthan, showcasing flowing silhouettes and artisanal embroidery.",
    creativeApproach:
      "Controlled pacing keeps garment craft legible while warm heritage grading elevates fabric tones cleanly.",
  },
  {
    order: 28,
    slug: "28-fashion-rang-rajasthan-model-shoot-02",
    title: "Rang Rajasthan Model Shoot 02",
    category: "Clothing & Fashion",
    durationSec: 20.3,
    clientName: "Rang Rajasthan (Studio Assignment)",
    shortDescription:
      "Companion Rang Rajasthan fashion edit spotlighting textured drapes, jewellery details and confident styling.",
    overview:
      "Second campaign edit prepared on studio assignment for Rang Rajasthan social launch drops and collection previews.",
    creativeApproach:
      "Blends mid-stride wardrobe reveals with tactile threadwork close-ups and smooth slow-motion resolves.",
  },
  {
    order: 29,
    slug: "29-events-diwali-celebration-01",
    title: "Diwali Celebration Film 01",
    category: "Events & Parties",
    durationSec: 21.3,
    shortDescription:
      "Golden diya glow, festive sparkle and warm gathering highlights edited for Diwali night.",
    overview:
      "Evening Diwali event recap edited on studio assignment capturing sparklers, festive attire and lantern glow.",
    creativeApproach:
      "Balanced warm exposure preserves candle and sparkler highlights alongside clean skin tones.",
  },
  {
    order: 30,
    slug: "30-events-diwali-celebration-02",
    title: "Diwali Celebration Film 02",
    category: "Events & Parties",
    durationSec: 23.4,
    shortDescription:
      "Vibrant Diwali evening reel edited around decorative lights, toasts and festive momentum.",
    overview:
      "Companion festive recap edit spotlighting evening decor luminescence, candid laughter and upbeat pacing.",
    creativeApproach:
      "Clean low-light grade retains golden bokeh light trails without sacrificing shadow cleanliness.",
  },
  {
    order: 31,
    slug: "31-events-kitty-party-highlights",
    title: "Kitty Party Highlights",
    category: "Events & Parties",
    durationSec: 60.6,
    shortDescription:
      "Full 60-second social celebration aftermovie edited from studio event coverage.",
    overview:
      "One-minute vertical event recap edited cleanly across themed activities, toast moments and celebration highlights.",
    creativeApproach:
      "Chapters the afternoon smoothly from arrivals through spirited games and joyful group finales.",
  },
  {
    order: 32,
    slug: "32-event-planner-mridul-bts-decor",
    title: "Anniversary BTS & Decor",
    category: "Event Planner",
    durationSec: 29.2,
    clientName: "Anniversary Event Planner (Edited Showcase)",
    shortDescription:
      "Behind-the-scenes setup progression cut smoothly into the finished anniversary decor showcase.",
    overview:
      "Edited for an anniversary event planner, bridging raw venue preparation and crew staging straight into warm celebratory lighting and final decor framing.",
    creativeApproach:
      "Fast rhythmic BTS cuts escalate into serene gimbal reveals so prospective clients experience both the craft behind the scenes and the final setup.",
  },
  {
    order: 33,
    slug: "33-event-planner-mridul-decor",
    title: "Anniversary Decor Showcase",
    category: "Event Planner",
    durationSec: 27.2,
    clientName: "Anniversary Event Planner (Edited Showcase)",
    shortDescription:
      "Clean architectural anniversary styling edit highlighting table accents, candles and floral symmetry.",
    overview:
      "Focused 27-second decor walkthrough reel edited for an anniversary planner to present table aesthetics, lighting mood and bespoke props on Instagram.",
    creativeApproach:
      "Protects warm ambient candle glow and delicate pastel highlights while cutting cleanly across spatial focal points.",
  },
  {
    order: 34,
    slug: "34-event-planner-mridul-anniversary-reel",
    title: "Anniversary Planner Reel 02",
    category: "Event Planner",
    durationSec: 32.4,
    clientName: "Anniversary Event Planner (Edited Showcase)",
    shortDescription:
      "Extended 32-second anniversary celebration styling and venue atmosphere edit for an event planner.",
    overview:
      "Full-arc anniversary planner edit combining wide room staging reveals, decorative detail close-ups and upbeat musical flow.",
    creativeApproach:
      "Transitions fluidly on tempo shifts from detail plates into sweeping room reveals with balanced warm contrast.",
  },
];

function formatDurationBadge(seconds: number): string {
  const rounded = Math.max(1, Math.round(seconds));
  const mins = Math.floor(rounded / 60);
  const secs = rounded % 60;
  return `9:16 Vertical · ${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export const PROJECTS: ProjectItem[] = RAW_REELS.map((seed) => {
  const blueprint = CATEGORY_DEFAULTS[seed.category];
  return {
    slug: seed.slug,
    archiveOrder: seed.order,
    title: seed.title,
    category: seed.category,
    formatGroup: "9:16 Reels",
    serviceLine: blueprint.serviceLine,
    startingPrice: blueprint.startingPrice,
    enquiryService: blueprint.enquiryService,
    projectStatus: "Post-Production · Studio Edit",
    isPlaceholder: false,
    clientName: seed.clientName || "Commissioned Studio Assignment",
    year: "2026",
    durationSec: seed.durationSec,
    durationOrFormat: formatDurationBadge(seed.durationSec),
    thumbnailUrl: `/images/portfolio/${seed.slug}.jpg`,
    videoUrl: `/videos/portfolio/${seed.slug}.mp4`,
    featured: Boolean(seed.featured),
    shortDescription: seed.shortDescription,
    overview: seed.overview,
    requirements: blueprint.requirements,
    creativeApproach: seed.creativeApproach,
    productionProcess: blueprint.productionProcess,
    deliverables: blueprint.deliverables,
    btsImages: [],
    credits:
      "Edited & colour-graded by Maximum Pixel under commissioning studio or planner assignment. Original footage & rights belong to the commissioning studio, featured brands and clients.",
  };
});

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getRelatedProjects(currentSlug: string, limit = 2): ProjectItem[] {
  const current = getProjectBySlug(currentSlug);
  const others = PROJECTS.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((p) => p.category === current.category);
  const diffCategory = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...diffCategory].slice(0, limit);
}

export function getCategoryCountMap(): Record<"All" | ProjectCategory, number> {
  const map: Record<"All" | ProjectCategory, number> = {
    All: PROJECTS.length,
    Cafe: 0,
    Automotive: 0,
    "Wedding Decor": 0,
    "Event Planner": 0,
    "Clothing & Fashion": 0,
    "Events & Parties": 0,
  };
  for (const p of PROJECTS) {
    map[p.category] += 1;
  }
  return map;
}
