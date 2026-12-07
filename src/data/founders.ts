export interface Founder {
  id: string;
  name: string;
  role: string;
  designation: "Founder" | "Team Member";
  focus: string;
  bio: string;
  initials: string;
}

export const FOUNDERS: Founder[] = [
  {
    id: "krishna",
    name: "Krishna Rajak",
    role: "Founder & Creative Lead",
    designation: "Founder",
    focus: "Direction & Creative Concepts",
    bio: "Leads creative direction, concepts, scripting and on-set storytelling from initial brief through final cut.",
    initials: "KR",
  },
  {
    id: "vishwajeet",
    name: "Vishwajeet Barman",
    role: "Team Member · Visual & Editing Lead",
    designation: "Team Member",
    focus: "Cinematography & Editing",
    bio: "Oversees camera framing, lighting, visual pacing, editing and colour polish across shoots and post-production.",
    initials: "VB",
  },
  {
    id: "rahul",
    name: "Rahul Gyanchandani",
    role: "Team Member · Production & Strategy",
    designation: "Team Member",
    focus: "Production Planning & Client Delivery",
    bio: "Translates brand objectives into clear production schedules, shot plans and structured delivery workflows.",
    initials: "RG",
  },
];

export const STUDIO_STORY = {
  eyebrow: "How We Started",
  heading: "Built in Jaipur to Fix Overpriced, Slow Video Production.",
  paragraphs: [
    "Maximum Pixel started in Jaipur with a simple observation: local cafes, salons, gyms, wedding decorators, and growing businesses either had to pay inflated agency retainers or settle for rushed, ungraded phone clips that failed to hold attention.",
    "What began with one camera, an editing desk, and late nights cutting reels for Jaipur hospitality and event brands grew into an independent production and post-production studio—where shooting, pacing, colour grading, and sound design happen under one roof.",
  ],
};

export const STUDIO_GOAL = {
  eyebrow: "Our Goal & Vision",
  heading: "Studio-Grade Shoots & Sharp Edits Accessible at Every Stage.",
  pillars: [
    {
      label: "01 / Honest Access",
      title: "Transparent Budgets Without Compromising Craft",
      description:
        "From ₹2,000–₹7,000 starter Jaipur shoots and ₹900+ remote edits to full-day commercial productions, every project receives deliberate framing, clean audio, and intentional pacing.",
    },
    {
      label: "02 / Built for Attention",
      title: "Visuals That Serve Real Business Growth",
      description:
        "Our goal isn't just pretty frames—it's helping cafes fill tables, salons book appointments, event planners win inquiries, and Pan-India creators publish consistently.",
    },
    {
      label: "03 / Long-Term Partner",
      title: "One Studio From Jaipur Sets to Remote Post",
      description:
        "Whether we're filming on location across Jaipur or editing raw footage sent from Mumbai, Delhi, or Bengaluru, you work directly with our core team from brief to final export.",
    },
  ],
};

export const STUDIO_PHILOSOPHY = [
  {
    number: "01",
    title: "Purpose Before Camera",
    description:
      "Every shoot begins with clarity on what the visual needs to communicate, who will watch it, and how it fits the brand.",
  },
  {
    number: "02",
    title: "Disciplined Craft",
    description:
      "Attention to framing, natural and controlled lighting, clean audio, deliberate pacing, and cohesive colour finishing.",
  },
  {
    number: "03",
    title: "Direct Collaboration",
    description:
      "Clients work directly with our founder and production team—no middle layers, clear feedback cycles, and transparent timelines.",
  },
];
