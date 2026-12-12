import { ProjectCategory } from "./projects";

export interface BudgetTierSeo {
  id: string;
  label: string;
  amountNum: number;
  range: string;
  bestMode: string;
  whatYouGet: string;
  idealFor: string;
}

export interface IndustryNicheSeo {
  id: string;
  name: string;
  landingSlug: string;
  keywords: string;
  reelIdeas: string;
  startingHint: string;
}

export interface JaipurSeoLanding {
  slug: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  targetKeywords: string[];
  popularFormats: { name: string; detail: string; range: string }[];
  showBudgetGrid?: boolean;
  reelIdeas?: { title: string; hook: string }[];
  nicheFaq?: { q: string; a: string }[];
  relatedCategories: ProjectCategory[];
  jaipurAreas: string;
  defaultService: string;
  defaultBudget: string;
}

export const BUDGET_SHOOT_TIERS: BudgetTierSeo[] = [
  {
    id: "under-2000",
    label: "Under ₹2,000",
    amountNum: 2000,
    range: "₹1,000 – ₹2,000",
    bestMode: "Edit Only (Your Clips)",
    whatYouGet:
      "1–2 crisp 9:16 vertical reels edited, colour-graded, sound-mixed & captioned from clips you send.",
    idealFor: "Cafes, salons, gyms & event planners with existing phone or camera footage",
  },
  {
    id: "under-3000",
    label: "Under ₹3,000",
    amountNum: 3000,
    range: "₹2,500 – ₹3,000",
    bestMode: "2-Hr Shoot or Starter Shoot+Edit",
    whatYouGet:
      "Up to 2-hr Jaipur location shoot (₹2,500 raw) OR 1 focused shoot + basic edited vertical reel (₹3,000).",
    idealFor: "Local Jaipur salons, gyms, boutiques & cafes testing their first reel",
  },
  {
    id: "under-4000",
    label: "Under ₹4,000",
    amountNum: 4000,
    range: "₹3,200 – ₹4,000",
    bestMode: "1 Hero Reel (Shoot + Edit)",
    whatYouGet:
      "2–3 hr Jaipur shoot + 1 polished hero reel with custom colour LUT, transitions & 1 revision round.",
    idealFor: "Restaurants, wedding decor showcases, anniversary planners & product launches",
  },
  {
    id: "under-5000",
    label: "Under ₹5,000",
    amountNum: 5000,
    range: "₹4,200 – ₹5,000",
    bestMode: "Half-Day Shoot (4h) or 2 Reels",
    whatYouGet:
      "4-hr half-day Jaipur raw shoot (₹4,500) OR 2-hr shoot delivering 2 quick edited social reels.",
    idealFor: "Multi-dish menu shoots, fitness transformations & event coverage",
  },
  {
    id: "under-6000-7000",
    label: "Under ₹6,000 – ₹7,000",
    amountNum: 7000,
    range: "₹5,500 – ₹7,000",
    bestMode: "Half-Day Shoot + 2–3 Finished Reels",
    whatYouGet:
      "Half-day Jaipur filming window + 2 to 3 finished colour-graded reels & supporting photo stills.",
    idealFor: "Hotels, lounges, salons, event companies & growing D2C brands",
  },
  {
    id: "above-8500",
    label: "₹8,500 – ₹14,500+",
    amountNum: 9500,
    range: "₹8,500 – ₹14,500+",
    bestMode: "Campaign / Multi-Reel / Retainer",
    whatYouGet:
      "Full half-day or full-day production yielding 3–6 master reels, or starter monthly content retainers.",
    idealFor: "Wedding house packs, ongoing hotel/restaurant calendars & fashion lookbooks",
  },
];

export const INDUSTRY_NICHES: IndustryNicheSeo[] = [
  {
    id: "cafe",
    name: "Cafes & Coffee Bars",
    landingSlug: "cafe-restaurant-hotel-reels",
    keywords: "Cafe reel shoot Jaipur · Coffee & ambience reels",
    reelIdeas: "Latte art slow-motion, twilight rooftop ambience, chef plating & cozy seating reveals.",
    startingHint: "Edits ₹900+ · Shoot+Edit ₹3,000+",
  },
  {
    id: "restro",
    name: "Restaurants & Lounges",
    landingSlug: "cafe-restaurant-hotel-reels",
    keywords: "Restaurant video shoot Jaipur · Restro promo reels",
    reelIdeas: "Sizzling dish drops, mocktail pours, weekend vibe recaps & dining hall walkthroughs.",
    startingHint: "Edits ₹900+ · Batch ₹7,000+",
  },
  {
    id: "hotel",
    name: "Hotels & Heritage Stays",
    landingSlug: "cafe-restaurant-hotel-reels",
    keywords: "Hotel video production Jaipur · Resort & stay reels",
    reelIdeas: "Suite tours, poolside golden-hour reels, heritage courtyard walkthroughs & guest experiences.",
    startingHint: "Half-Day Batch ₹7,000 – ₹12,500+",
  },
  {
    id: "salon",
    name: "Salons & Beauty Studios",
    landingSlug: "salon-gym-fitness-reels",
    keywords: "Salon reel shoot Jaipur · Hair & makeup reels",
    reelIdeas: "Before-and-after hair/makeup reveals, bridal transformations, studio tours & trending transitions.",
    startingHint: "Edits ₹1,000+ · Shoot+Edit ₹3,000+",
  },
  {
    id: "gym",
    name: "Gyms & Fitness Studios",
    landingSlug: "salon-gym-fitness-reels",
    keywords: "Gym reel shoot Jaipur · Fitness video editor",
    reelIdeas: "High-energy workout montages, trainer intros, transformation reels & equipment highlights.",
    startingHint: "Edits ₹1,000+ · Shoot+Edit ₹3,000+",
  },
  {
    id: "event-company",
    name: "Event Companies & Planners",
    landingSlug: "event-company-wedding-reels",
    keywords: "Event company video shoot Jaipur · Planner reels",
    reelIdeas: "BTS setup-to-reveal reels, corporate/social gala highlights, stage lighting & anniversary decor.",
    startingHint: "Edits ₹1,000+ · Decor Pack ₹7,000+",
  },
  {
    id: "wedding",
    name: "Wedding Houses & Families",
    landingSlug: "event-company-wedding-reels",
    keywords: "Wedding reel editor Jaipur · Couple entry & funny reels",
    reelIdeas: "Couple entry hype cuts, funny family trend reels, Haldi/Mayra/Sangeet highlights & varmala moments.",
    startingHint: "Edits ₹1,200+ · Family Pack ₹8,000+",
  },
  {
    id: "fashion-auto",
    name: "Fashion, Boutiques & Auto",
    landingSlug: "budget-video-shoot-edit",
    keywords: "Fashion lookbook shoot Jaipur · Automotive reel edit",
    reelIdeas: "Ethnic textile motion, boutique drops, rolling car passes & bass-synced speed ramps.",
    startingHint: "Edits ₹1,200+ · Shoot+Edit ₹3,500+",
  },
];

export const JAIPUR_SEO_PAGES: JaipurSeoLanding[] = [
  {
    slug: "budget-video-shoot-edit",
    title: "Budget Video Shoot & Edit Jaipur (₹2k–₹7k)",
    metaDescription:
      "Affordable video shoot & reel editing in Jaipur under ₹2,000, ₹3,000, ₹4,000, ₹5,000 & ₹7,000 for cafes, salons, gyms, hotels & events.",
    eyebrow: "Jaipur Budget Guide · ₹1,000 to ₹7,000+",
    headline: "BUDGET VIDEO SHOOT & EDIT IN JAIPUR.",
    intro:
      "Looking for a reliable video shoot and edit in Jaipur under ₹2,000, ₹3,000, ₹4,000, ₹5,000, ₹6,000 or ₹7,000? See exactly what fits your budget—no hidden surprises, flexible after our call.",
    targetKeywords: [
      "budget video shoot Jaipur",
      "shoot and edit in Jaipur under 3000",
      "video shoot under 5000 Jaipur",
      "reel editing under 2000 Jaipur",
      "affordable videographer Jaipur",
      "jewellery & handicraft video shoot Jaipur",
      "real estate walkthrough reel Jaipur",
      "paid trial reel edit India",
      "24-48 hour reel editing Jaipur",
    ],
    nicheFaq: [
      {
        q: "Can I get a Jaipur video shoot and edit under ₹3,000 or ₹5,000?",
        a: "Yes. Under ₹3,000 you can book a 2-hour Jaipur location shoot (₹2,500) or a starter shoot + 1 edited vertical reel (₹3,000). Under ₹5,000–₹7,000 covers a 4-hour half-day shoot with 2–3 finished reels.",
      },
      {
        q: "Do you handle jewellery, handicraft & real estate reels in Jaipur?",
        a: "Yes—our budget shoots and remote edits cover Jaipur jewellery & handicraft showcases, fashion boutiques, and stabilized real estate property walkthroughs alongside cafes, salons, gyms, and events.",
      },
      {
        q: "Do you offer a paid trial reel or 24–48 hr edit turnaround?",
        a: "Yes. You can test a single paid trial edit (₹1,000–₹1,800) with Hinglish or English dynamic captions and 24–48 hr turnaround before moving to an 8–20 reel monthly package.",
      },
    ],
    popularFormats: [
      {
        name: "Under ₹2,000 (Edit Only)",
        detail: "Send your clips via Google Drive; get 1–2 colour-graded vertical reels in 2–3 days.",
        range: "₹1,000 – ₹2,000",
      },
      {
        name: "Under ₹3,000 – ₹4,000 (Shoot + Hero Reel)",
        detail: "2-hr Jaipur shoot + 1 finished 9:16 reel (or ₹2,500 shoot-only raw window).",
        range: "₹2,500 – ₹4,000",
      },
      {
        name: "Under ₹5,000 – ₹7,000 (Multi-Reel Bundle)",
        detail: "Half-day 4-hr shoot covering multiple scenes + 2 to 3 edited vertical reels.",
        range: "₹4,500 – ₹7,000",
      },
    ],
    showBudgetGrid: true,
    relatedCategories: ["Cafe", "Automotive", "Clothing & Fashion"],
    jaipurAreas: "Vaishali Nagar, C-Scheme, Malviya Nagar, Mansarovar, Tonk Road, Raja Park & Sitapura",
    defaultService: "Complete Shoot + Edit",
    defaultBudget: "₹3,500 – ₹7,000",
  },
  {
    slug: "cafe-restaurant-hotel-reels",
    title: "Cafe, Restaurant & Hotel Reel Shoot Jaipur",
    metaDescription:
      "Professional cafe, restro & hotel reel shoots and edits in Jaipur. Warm hospitality colour grading from ₹900 edit-only & ₹3,000 shoot+edit.",
    eyebrow: "Hospitality Production · Jaipur",
    headline: "CAFE, RESTRO & HOTEL REELS IN JAIPUR.",
    intro:
      "Capture cozy coffee pours, sizzling plating, rooftop ambience, and hotel suite tours with warm colour grading and crisp rhythm built to drive footfall and bookings across Jaipur.",
    targetKeywords: [
      "cafe reel shoot Jaipur",
      "restaurant video shoot Jaipur",
      "hotel video production Jaipur",
      "hospitality reel maker Jaipur",
      "food reel videographer Jaipur",
    ],
    popularFormats: [
      {
        name: "Cafe / Restro Reel Edit Only",
        detail: "Warm hospitality LUT, drink/food SFX & beat-synced pacing from your existing clips.",
        range: "₹900 – ₹1,800",
      },
      {
        name: "1 Hero Ambience Reel (Shoot + Edit)",
        detail: "2-hr evening or golden-hour shoot at your Jaipur venue + 1 finished vertical reel.",
        range: "₹3,000 – ₹3,800",
      },
      {
        name: "Half-Day Menu & Property Batch",
        detail: "4-hr shoot producing 3–4 finished reels (ambience, dishes, drinks) + 5–6 stills.",
        range: "₹7,000 – ₹9,500",
      },
    ],
    reelIdeas: [
      {
        title: "Twilight Rooftop Ambience Walkthrough",
        hook: "Open on glowing pendant lights, glide past table laughter and resolve on your signature drink.",
      },
      {
        title: "Chef Plating & Sizzle ASMR Cut",
        hook: "Tight close-ups of garnish drops, steam and crisp foley audio synced to a gentle beat.",
      },
      {
        title: "Heritage Courtyard / Room Reveal",
        hook: "Golden-hour architectural sweep showcasing check-in luxury and stay comfort.",
      },
    ],
    nicheFaq: [
      {
        q: "When is the best time to film a cafe or rooftop restaurant in Jaipur?",
        a: "Usually late afternoon through twilight (4:30 PM – 7:30 PM) so you get both golden natural light and warm evening tungsten ambience in one 2–4 hour shoot.",
      },
      {
        q: "Can we send phone clips from our hotel/cafe staff for editing only?",
        a: "Yes—share raw vertical clips via Google Drive and we handle colour grading, audio balancing, stabilization and pacing within 2–3 days.",
      },
    ],
    relatedCategories: ["Cafe", "Events & Parties"],
    jaipurAreas: "C-Scheme, Vaishali Nagar, Malviya Nagar, MI Road, Bani Park & Amer Road",
    defaultService: "Complete Shoot + Edit",
    defaultBudget: "₹3,500 – ₹8,500",
  },
  {
    slug: "salon-gym-fitness-reels",
    title: "Salon, Beauty & Gym Reel Shoot in Jaipur",
    metaDescription:
      "Dynamic salon makeover, beauty studio & gym workout reel shoots and edits in Jaipur. Fast turnaround starting ₹1,000 edit & ₹3,000 shoot+edit.",
    eyebrow: "Beauty & Fitness Reels · Jaipur",
    headline: "SALON, BEAUTY & GYM REEL SHOOTS JAIPUR.",
    intro:
      "Turn daily client transformations, bridal makeovers, intense gym sessions, and trainer hooks into high-retention Instagram reels that bring local walk-ins and memberships.",
    targetKeywords: [
      "salon reel shoot Jaipur",
      "makeup studio video shoot Jaipur",
      "gym reel shoot Jaipur",
      "fitness video editor Jaipur",
      "beauty parlour Instagram reels Jaipur",
    ],
    popularFormats: [
      {
        name: "Transformation / Workout Edit Only",
        detail: "Fast-paced cuts, trending beat sync, speed ramps & clean skin/lighting polish.",
        range: "₹1,000 – ₹2,200",
      },
      {
        name: "2-Hr Studio Shoot + 1 Hero Reel",
        detail: "On-location shoot at your salon or gym + 1 finished high-energy vertical reel.",
        range: "₹3,000 – ₹3,800",
      },
      {
        name: "Half-Day Content Bank (3–4 Reels)",
        detail: "4-hr shoot capturing services, trainers/stylists & space + 3–4 ready-to-post reels.",
        range: "₹6,500 – ₹9,000",
      },
    ],
    reelIdeas: [
      {
        title: "Before & After Bridal / Hair Reveal",
        hook: "Match-cut snap transition from prep chair straight into final hair/makeup glamour.",
      },
      {
        title: "Gym Floor Speed-Ramp Montage",
        hook: "Kinetic camera push-ins synced to bass drops, highlighting trainers and equipment.",
      },
      {
        title: "Studio Tour & First-Visit Hook",
        hook: "Friendly 20-sec founder/trainer walkthrough tailored for local Jaipur discovery.",
      },
    ],
    nicheFaq: [
      {
        q: "How do salons and gyms keep reel costs low every month?",
        a: "Book one 4-hour half-day shoot a month to film 3–4 transformations/workouts in a single batch—cutting per-reel cost significantly.",
      },
      {
        q: "Do you handle trending audio and captions?",
        a: "Yes, every salon and gym reel includes clean kinetic captions, skin-tone protection and trending audio sync.",
      },
    ],
    relatedCategories: ["Clothing & Fashion", "Automotive"],
    jaipurAreas: "Vaishali Nagar, Raja Park, Mansarovar, Malviya Nagar, Shyam Nagar & C-Scheme",
    defaultService: "Complete Shoot + Edit",
    defaultBudget: "₹3,000 – ₹7,000",
  },
  {
    slug: "event-company-wedding-reels",
    title: "Event Company & Wedding Reel Editor Jaipur",
    metaDescription:
      "Dedicated video shoots & fast reel editing for Jaipur event companies, decorators & wedding houses. Funny, entry, decor & BTS reels from ₹1,000+.",
    eyebrow: "Events, Planners & Weddings · Jaipur",
    headline: "EVENT COMPANY & WEDDING REELS IN JAIPUR.",
    intro:
      "Whether you are an event management company needing BTS-to-reveal decor showcases, or a wedding family wanting funny trend reels, couple entries, and emotional highlights delivered in days—we've got you covered.",
    targetKeywords: [
      "event company video shoot Jaipur",
      "event planner video editor Jaipur",
      "wedding reel editor Jaipur",
      "wedding decor reel shoot Jaipur",
      "couple entry reel editor Jaipur",
    ],
    popularFormats: [
      {
        name: "Event / Wedding Reel Edit Only",
        detail: "Funny trend cuts, couple entry hype, decor walkthroughs or emotional moments from your clips.",
        range: "₹1,000 – ₹2,500",
      },
      {
        name: "Single Ceremony / Decor Shoot + Edit",
        detail: "2–3 hr on-site Jaipur capture + 1 finished colour-graded vertical highlight reel.",
        range: "₹3,200 – ₹5,000",
      },
      {
        name: "Full Event / Wedding House Pack (3–5 Reels)",
        detail: "Half/full-function coverage + 3–5 reels (BTS + Decor, Entry, Funny & Emotional).",
        range: "₹7,500 – ₹14,500",
      },
    ],
    reelIdeas: [
      {
        title: "BTS Setup to Final Decor Reveal",
        hook: "Start with empty venue scaffolding and match-cut straight into lit mandaps and floral arches.",
      },
      {
        title: "Funny Family & Friends Wedding Trend",
        hook: "Playful Lip-sync / meme cuts from Haldi and Sangeet rehearsals delivered while celebration hype is fresh.",
      },
      {
        title: "Grand Couple Entry & Varmala Climax",
        hook: "Rhythmic crowd cheers paired with slow-motion sparkles and warm colour harmony.",
      },
    ],
    nicheFaq: [
      {
        q: "How fast can you deliver wedding or event planner reels?",
        a: "Edit-only reels from your footage are delivered in 2–3 business days (with 24-hr priority options so you can post while the event is still fresh).",
      },
      {
        q: "Do you respect family privacy for personal wedding videos?",
        a: "Yes—private couple and family reels are never published on our public website without explicit written permission.",
      },
    ],
    relatedCategories: ["Wedding Decor", "Event Planner"],
    jaipurAreas: "Jaipur Venues, Ajmer Road, Tonk Road, Kukas, Amer Road & Delhi Road Resorts",
    defaultService: "Complete Shoot + Edit",
    defaultBudget: "₹3,500 – ₹12,000",
  },
  {
    slug: "remote-reel-editing-india",
    title: "24–48h Remote Reel Editor India & Jaipur",
    metaDescription:
      "Fast 24–48 hour remote Instagram reel editing across India & Jaipur. Paid trial reel from ₹900, Hinglish/English captions, colour grading & monthly plans.",
    eyebrow: "Pan-India Remote Post-Production · 24–48h Delivery",
    headline: "24–48H REMOTE REEL EDITING ACROSS INDIA.",
    intro:
      "Already shooting clips on your phone or camera? Send raw footage via Google Drive from anywhere in Jaipur, Mumbai, Delhi, Bengaluru, or Pune and receive crisp, retention-paced 9:16 reels with Hinglish/English captions, SFX, and colour polish in 24–48 hours.",
    targetKeywords: [
      "freelance video editor Jaipur",
      "remote Instagram reel editor India",
      "24 to 48 hour reel editing service",
      "paid trial reel edit India",
      "Hinglish captions reel editor",
      "monthly reel editing package India",
    ],
    popularFormats: [
      {
        name: "Single Paid Trial Reel (₹900 – ₹1,200)",
        detail: "Test our pacing, colour LUT, and audio sync on 1 reel before committing to a bundle.",
        range: "₹900 – ₹1,200",
      },
      {
        name: "Dynamic Retention Edit + Captions",
        detail: "Fast hooks, beat-synced transitions, kinetic Hinglish/English subtitles & SFX.",
        range: "₹1,200 – ₹2,500",
      },
      {
        name: "Monthly Retainer (12–20 Reels/Month)",
        detail: "Dedicated editing queue via Google Drive with consistent 24–48h turnaround.",
        range: "₹8,500 – ₹24,000+",
      },
    ],
    reelIdeas: [
      {
        title: "Talking-Head Hook + B-Roll Cutaways",
        hook: "Tighten pauses, punch in on key phrases, and layer animated Hinglish/English captions in the first 2 seconds.",
      },
      {
        title: "Speed-Ramped Montage & Beat Sync",
        hook: "Transform casual phone clips into rhythmic, colour-graded reels synced to trending audio.",
      },
      {
        title: "Multi-Reel Monthly Content Bank",
        hook: "Batch-send raw footage once a week and get ready-to-post vertical exports back in 24–48 hours.",
      },
    ],
    nicheFaq: [
      {
        q: "Can I book one paid trial reel before choosing a monthly package?",
        a: "Yes. New brands, agencies, and creators can test 1 paid trial reel edit (₹900–₹1,200) to review our pacing, captions, and colour grade before booking monthly retainers.",
      },
      {
        q: "How do I send raw footage for remote reel editing?",
        a: "Upload clips to Google Drive (or wetransfer/Dropbox) and share the link—we deliver the edited 9:16 MP4 back via Drive within 24–48 hours.",
      },
      {
        q: "Do you add dynamic Hinglish and English captions?",
        a: "Yes. We customize clean, scroll-stopping English or Hinglish subtitles matched to your brand font and safe zones.",
      },
    ],
    relatedCategories: ["Cafe", "Automotive", "Events & Parties"],
    jaipurAreas: "Jaipur Studio · Remote Delivery for Mumbai, Delhi NCR, Bengaluru, Pune & Pan-India",
    defaultService: "Video Editing",
    defaultBudget: "₹1,000 – ₹2,500",
  },
];

export function getJaipurSeoPage(slug: string): JaipurSeoLanding | undefined {
  return JAIPUR_SEO_PAGES.find((p) => p.slug === slug);
}
