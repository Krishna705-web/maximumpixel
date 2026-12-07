export interface PricingRow {
  service: string;
  mode: "Edit Only" | "Shoot Only" | "Shoot + Edit";
  included: string;
  range: string;
}

export interface CategoryPricingGroup {
  id: string;
  title: string;
  subtitle: string;
  contactCategory: string;
  rows: PricingRow[];
}

export interface RetainerTrack {
  name: "Starter" | "Growth" | "Pro";
  cadence: string;
  shootScope?: string;
  idealFor: string;
  rangeHint: string;
  highlights: string[];
}

export const PRICING_META = {
  currencyNote: "All indicative starting ranges in INR (₹).",
  flexibilityNote:
    "Ranges below are flexible starting ideas built so you only pay for what you need—final quotes are confirmed after discussing shoot hours, locations and edit style.",
  quotationValidity: "Written custom quotations remain valid for 15 days from date of issue.",
};

export const STARTING_RANGE_HIGHLIGHTS = [
  {
    label: "Video Editing Only",
    range: "Starts ₹1,000 – ₹3,000+",
    note: "Per edit · Clean cuts, colour & SFX from your clips",
    href: "#estimator",
  },
  {
    label: "On-Location Shoots",
    range: "Starts ₹2,500 – ₹9,000+",
    note: "2h quick shoot (₹2,500) · Half-day (₹4,500) · Full-day (₹8,000+)",
    href: "#estimator",
  },
  {
    label: "Complete Shoot + Edit",
    range: "Starts ₹3,000 – ₹14,500+",
    note: "1 Hero reel (₹3,000+) or multi-reel half/full-day bundles",
    href: "#estimator",
  },
  {
    label: "Monthly Retainers",
    range: "Starts ₹8,500 – ₹24,000+",
    note: "Consistent monthly reels + scheduled Jaipur shoot windows",
    href: "#pricing",
  },
] as const;

export const COMMON_BASIC_GROUP: CategoryPricingGroup = {
  id: "common-basic",
  title: "Common & Basic Starting Rates",
  subtitle: "Simple universal baselines—pick a category tab above for Wedding, Planner, or Cafe specifics",
  contactCategory: "Complete Shoot + Edit",
  rows: [
    {
      service: "Reel Editing Only (Basic to Dynamic)",
      mode: "Edit Only",
      included: "Clean cuts, music sync, colour polish & 1 revision from your clips",
      range: "₹1,000 – ₹3,000+",
    },
    {
      service: "Quick Location Shoot (Up to 2 hrs)",
      mode: "Shoot Only",
      included: "Jaipur on-location filming & organized raw clips handover",
      range: "₹2,500",
    },
    {
      service: "Quick Shoot + Basic Edit (1 Reel)",
      mode: "Shoot + Edit",
      included: "2-hr shoot + 1 finished 9:16 vertical reel with colour & sound mix",
      range: "₹3,000 – ₹3,800",
    },
    {
      service: "Half-Day / Full-Day Raw Shoot",
      mode: "Shoot Only",
      included: "Half-day 4 hrs (₹4,500) or Full-day 8 hrs (₹8,000–₹9,000) raw coverage",
      range: "₹4,500 – ₹9,000",
    },
    {
      service: "Half-Day Shoot + 3–4 Finished Reels",
      mode: "Shoot + Edit",
      included: "4-hr Jaipur shoot producing 3–4 colour-graded reels (best value)",
      range: "₹7,000 – ₹9,500",
    },
  ],
};

export const CATEGORY_PRICING_GROUPS: CategoryPricingGroup[] = [
  {
    id: "wedding-houses",
    title: "Wedding Houses & Families",
    subtitle: "Funny trend reels, couple entry hype cuts, emotional moments, Haldi, Mayra & Sangeet",
    contactCategory: "Complete Shoot + Edit",
    rows: [
      {
        service: "Single Wedding Reel (Funny / Entry / Emotional)",
        mode: "Edit Only",
        included: "Edited from family or photographer clips, beat sync, colour polish & 1 revision",
        range: "₹1,200 – ₹2,500",
      },
      {
        service: "Multi-Ceremony Reel Pack (3–5 Reels)",
        mode: "Edit Only",
        included: "Mix of Couple Entry, Funny Family Trend, Emotional Highlight & Sangeet cuts",
        range: "₹3,500 – ₹7,000",
      },
      {
        service: "Ceremony / Function Reel Coverage",
        mode: "Shoot Only",
        included: "Dedicated reel-shooter (2–4 hrs ₹2,500–₹4,500 · Full day 8 hrs ₹8,000–₹9,000)",
        range: "₹2,500 – ₹9,000",
      },
      {
        service: "1 Function Shoot + Hero Reel",
        mode: "Shoot + Edit",
        included: "2–3 hr Jaipur shoot + 1 finished Couple Entry / Funny / Ceremony reel",
        range: "₹3,500 – ₹5,000",
      },
      {
        service: "Multi-Reel Wedding House Pack (3–5 Reels)",
        mode: "Shoot + Edit",
        included: "Half/full-function coverage + 3–5 edited vertical reels delivered in 3–5 days",
        range: "₹8,000 – ₹14,500",
      },
    ],
  },
  {
    id: "event-planners",
    title: "Event Planners & Decorators",
    subtitle: "Mandap & floral walkthroughs, BTS-to-reveal reels, anniversary & stage styling",
    contactCategory: "Complete Shoot + Edit",
    rows: [
      {
        service: "Single Decor / BTS Showcase Cut",
        mode: "Edit Only",
        included: "True-tone floral & lighting grade, smooth transitions & 1 revision round",
        range: "₹1,000 – ₹2,200",
      },
      {
        service: "3-Reel Planner Bundle (BTS + Reveal + Details)",
        mode: "Edit Only",
        included: "Cohesive portfolio trio edited from your venue walkthrough & setup clips",
        range: "₹2,800 – ₹4,800",
      },
      {
        service: "Pre-Event Decor Filming Window",
        mode: "Shoot Only",
        included: "Stabilized architectural & detail capture before guests enter (2h ₹2,500 · 4h ₹4,500)",
        range: "₹2,500 – ₹4,500",
      },
      {
        service: "1 Decor Showcase (Shoot + Edit)",
        mode: "Shoot + Edit",
        included: "2-hr pre-event shoot + 1 colour-graded 9:16 planner portfolio reel",
        range: "₹3,200 – ₹4,200",
      },
      {
        service: "Full Event Decor Package (3–4 Reels)",
        mode: "Shoot + Edit",
        included: "Half-day multi-zone decor shoot + BTS, main reveal & detail reels",
        range: "₹7,000 – ₹12,500",
      },
    ],
  },
  {
    id: "cafes-hospitality",
    title: "Cafes, Restaurants & Hospitality",
    subtitle: "Twilight ambience, coffee/drink pours, plating close-ups & spatial discovery reels",
    contactCategory: "Complete Shoot + Edit",
    rows: [
      {
        service: "Cafe / Dish Showcase Reel",
        mode: "Edit Only",
        included: "Warm hospitality colour grade, ambient SFX & rhythmic pacing from your clips",
        range: "₹900 – ₹1,800",
      },
      {
        service: "Location Shoot Window (2h / 4h)",
        mode: "Shoot Only",
        included: "2-hr golden/evening shoot (₹2,500) or 4-hr half-day menu shoot (₹4,500)",
        range: "₹2,500 – ₹4,500",
      },
      {
        service: "1 Hero Ambience Reel (Shoot + Edit)",
        mode: "Shoot + Edit",
        included: "2-hr Jaipur location shoot + 1 finished 9:16 cafe reel",
        range: "₹3,000 – ₹3,800",
      },
      {
        service: "Half-Day Menu & Space Batch (3–4 Reels)",
        mode: "Shoot + Edit",
        included: "4-hr shoot producing 3–4 finished reels + 5–6 edited food/space stills",
        range: "₹7,000 – ₹9,500",
      },
    ],
  },
  {
    id: "events-fashion-auto",
    title: "Events, Parties, Fashion & Automotive",
    subtitle: "Diwali & private celebrations, ethnic lookbooks & velocity-ramped automotive cuts",
    contactCategory: "Video Editing",
    rows: [
      {
        service: "Dynamic Automotive / Lookbook / Party Cut",
        mode: "Edit Only",
        included: "Speed ramps, whip transitions, custom SFX & colour grade from your footage",
        range: "₹1,200 – ₹2,800",
      },
      {
        service: "On-Location Coverage (2h / 4h / 8h)",
        mode: "Shoot Only",
        included: "2h slot (₹2,500) · Half-day 4h (₹4,500) · Full-day 8h (₹8,000–₹9,000)",
        range: "₹2,500 – ₹9,000",
      },
      {
        service: "Single Event Aftermovie / Lookbook Reel",
        mode: "Shoot + Edit",
        included: "2–3 hr shoot + 1 colour-graded hero reel or 30–60s party recap",
        range: "₹3,500 – ₹5,500",
      },
      {
        service: "Half-Day Campaign / Multi-Look Batch (3–4 Reels)",
        mode: "Shoot + Edit",
        included: "4–5 hr shoot + 3–4 finished reels + teaser cutdowns",
        range: "₹7,500 – ₹13,000",
      },
    ],
  },
];

export const RETAINER_SHOOT_EDIT_TIERS: RetainerTrack[] = [
  {
    name: "Starter",
    cadence: "4 Reels / month",
    shootScope: "1 half-day Jaipur shoot / month",
    idealFor: "Cafes, decorators & local businesses building steady monthly presence.",
    rangeHint: "Starts ₹8,500 – ₹11,500",
    highlights: ["Pre-shoot shot checklist", "Colour & sound polish", "1 revision per reel"],
  },
  {
    name: "Growth",
    cadence: "8–10 Reels / month",
    shootScope: "2 planned half-day shoots / month",
    idealFor: "Active event planners, clothing labels & hospitality venues scaling reach.",
    rangeHint: "Starts ₹14,000 – ₹19,500",
    highlights: ["Dedicated creative direction", "Mix of reels & photo stills", "Priority edit queue"],
  },
  {
    name: "Pro",
    cadence: "15+ Reels / month",
    shootScope: "2–3 full/half-day shoots / month",
    idealFor: "Multi-outlet brands & high-volume planners needing continuous coverage.",
    rangeHint: "Starts ₹22,000 – ₹32,000+",
    highlights: ["Campaign + BTS coverage", "9:16 & 16:9 exports", "Direct producer sync"],
  },
];

export const ADDONS_ROWS = [
  {
    addon: "Urgent 24–48 hour rush turnaround",
    note: "Scoped flexibly (+20% to +30% depending on cut)",
  },
  {
    addon: "Extra revision rounds beyond included pass",
    note: "Scoped transparently before extra edits",
  },
  {
    addon: "Raw camera footage & editable project file handover",
    note: "Available upon written agreement",
  },
  {
    addon: "Outstation travel, venue permits, drone or voiceover",
    note: "Actuals / custom quoted in advance",
  },
];

export const PRICING_TERMS = [
  {
    label: "Flexible Custom Quotes",
    detail:
      "Every figure on this page is an indicative launch starting idea—final pricing adjusts fairly after discussing shoot hours, venue locations, and edit style.",
  },
  {
    label: "Delivery Windows",
    detail:
      "Typically 3–5 days after Shoot + Edit sessions, and 2–3 days after complete raw files are received for editing-only projects.",
  },
  {
    label: "Revisions",
    detail: "1 structured revision round included per deliverable; extra passes are scoped transparently in advance.",
  },
  {
    label: "Payment Schedule",
    detail: "Monthly retainers billed in advance; single projects follow 50% booking advance and 50% upon master delivery.",
  },
  {
    label: "Client Provides",
    detail:
      "Products, venue access & references for shoots; organized raw clips, logos & music preferences for editing-only work.",
  },
  {
    label: "Quotation Validity",
    detail: "Written custom project proposals remain valid for 15 days from date of issue.",
  },
];

export const STUDIO_GEAR = [
  { category: "Photo editing", tools: "Lightroom" },
  { category: "Graphics", tools: "Canva, Photoshop, plus AI tools" },
  { category: "Video editing", tools: "CapCut and Instagram Edits" },
  { category: "Shoot gear", tools: "iPhone 15, vivo X300, Canon 700D (kit lens only)" },
];
