"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calculator, Check, Info } from "lucide-react";

type WorkTrackId =
  | "complete-shoot-edit"
  | "video-editing"
  | "video-production"
  | "wedding-planner"
  | "monthly-retainer";

interface WorkTrackSpec {
  id: WorkTrackId;
  label: string;
  contactService: string;
  startingBandLabel: string;
  floorINR: number;
  typicalMidINR: number;
  turnaroundLabel: string;
}

const WORK_TRACKS: WorkTrackSpec[] = [
  {
    id: "complete-shoot-edit",
    label: "Complete Shoot + Edit",
    contactService: "Complete Shoot + Edit",
    startingBandLabel: "Starts ₹3,000 – ₹14,500+",
    floorINR: 3000,
    typicalMidINR: 7500,
    turnaroundLabel: "3–5 business days after shoot",
  },
  {
    id: "video-editing",
    label: "Video Editing Only",
    contactService: "Video Editing",
    startingBandLabel: "Starts ₹1,000 – ₹3,000+",
    floorINR: 1000,
    typicalMidINR: 2500,
    turnaroundLabel: "2–3 business days after files arrive",
  },
  {
    id: "video-production",
    label: "On-Location Shoot Only",
    contactService: "Video Production",
    startingBandLabel: "Starts ₹2,500 – ₹9,000+",
    floorINR: 2500,
    typicalMidINR: 4500,
    turnaroundLabel: "Clean footage transfer within 24–48 hrs",
  },
  {
    id: "wedding-planner",
    label: "Wedding / Event Planner Reels",
    contactService: "Complete Shoot + Edit",
    startingBandLabel: "Edits ₹1,000+ · Shoot+Edit ₹3,500+",
    floorINR: 1200,
    typicalMidINR: 7000,
    turnaroundLabel: "2–5 business days based on shoot vs edit",
  },
  {
    id: "monthly-retainer",
    label: "Monthly Content Retainer",
    contactService: "Monthly Package",
    startingBandLabel: "Starts ₹8,500 – ₹24,000+ / mo",
    floorINR: 8500,
    typicalMidINR: 15000,
    turnaroundLabel: "Rolling weekly / monthly batch drops",
  },
];

const QUICK_BUDGET_CHIPS = [3000, 5000, 8500, 15000];

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

interface GeneratedProposal {
  tierTitle: string;
  indicativeRange: string;
  belowFloor: boolean;
  suggestedDeliverables: string[];
  notes: string;
}

function buildAutoQuote(
  track: WorkTrackSpec,
  rawBudget: number,
  options: { urgent: boolean; rawFiles: boolean; multiAspect: boolean; conceptDirection: boolean }
): GeneratedProposal {
  const validBudget = Number.isFinite(rawBudget) && rawBudget > 0 ? rawBudget : 0;
  const belowFloor = validBudget > 0 && validBudget < track.floorINR;

  let priorityFactor = 1;
  if (options.urgent) priorityFactor += 0.2;
  if (options.rawFiles) priorityFactor += 0.12;
  if (options.multiAspect) priorityFactor += 0.1;
  if (options.conceptDirection) priorityFactor += 0.1;

  const anchor = validBudget >= track.floorINR ? validBudget : track.floorINR;
  const lowEstimate = Math.round((anchor * 0.9) / 100) * 100;
  const highEstimate = Math.round((anchor * Math.max(1.15, priorityFactor + 0.1)) / 100) * 100;

  const indicativeRange =
    validBudget === 0
      ? track.startingBandLabel
      : `${formatINR(lowEstimate)} – ${formatINR(highEstimate)}`;

  const effectiveBudget = validBudget || track.typicalMidINR;
  const deliverables: string[] = [];
  let tierTitle = "Custom Scope Idea";
  let notes =
    "Tailored around your typed budget—adjustments can be made openly on our discovery call.";

  if (track.id === "video-editing") {
    if (effectiveBudget < 2000) {
      tierTitle = "Single Reel Edit Only";
      deliverables.push(
        "1 vertical reel edit (20–35 sec) with beat sync & clean cuts",
        "Colour polish, music/SFX balance & 1 structured revision"
      );
    } else if (effectiveBudget < 5500) {
      tierTitle = "2–3 Reel Editing Bundle";
      deliverables.push(
        "2–3 finished vertical reels (speed ramps, decor/event or cafe pacing)",
        "Custom colour grade, transitions & 1 revision round per reel"
      );
    } else {
      tierTitle = "Full Multi-Reel Post Batch";
      deliverables.push(
        "5–8 polished reels edited from your raw footage",
        "Consistent grading, captions, audio mastering & priority turnaround"
      );
    }
  } else if (track.id === "video-production") {
    if (effectiveBudget < 4000) {
      tierTitle = "Quick 2-Hour Shoot Window";
      deliverables.push(
        "Up to 2 hrs Jaipur on-location filming (₹2,500 base slot)",
        "Stabilized A-roll/B-roll & detail clips handed over cleanly"
      );
    } else if (effectiveBudget < 7500) {
      tierTitle = "Half-Day Shoot (Up to 4 Hours)";
      deliverables.push(
        "4-hr Jaipur location shoot (₹4,500 – ₹5,500 window)",
        "Multi-angle footage for multiple reels or event/decor zones"
      );
    } else {
      tierTitle = "Full-Day Shoot (Up to 8 Hours)";
      deliverables.push(
        "Up to 8-hr full-day coverage across setups (₹8,000 – ₹9,000 window)",
        "Comprehensive scenes, lifestyle cutaways & organized footage delivery"
      );
    }
  } else if (track.id === "complete-shoot-edit") {
    if (effectiveBudget < 5500) {
      tierTitle = "Quick 2-Hr Shoot + Basic Edit";
      deliverables.push(
        "2-hr Jaipur shoot + 1 finished vertical hero reel (starts ₹3,000+)",
        "Beat-synced edit, colour polish, captions & 1 revision round"
      );
    } else if (effectiveBudget < 11500) {
      tierTitle = "Half-Day Shoot + 3–4 Finished Reels";
      deliverables.push(
        "4-hr Jaipur shoot + 3–4 edited vertical reels (high-value bundle)",
        "Shot checklist, custom colour grade, SFX & 1 revision per reel"
      );
    } else {
      tierTitle = "Full-Day Production + 5–6 Reels";
      deliverables.push(
        "Full-day Jaipur filming + 5–6 master reels & supporting stills",
        "Concept planning, multi-angle coverage, grading & full sound mix"
      );
    }
  } else if (track.id === "wedding-planner") {
    if (effectiveBudget < 3000) {
      tierTitle = "Wedding / Planner Edit-Only";
      deliverables.push(
        "1–2 vertical reels (Decor Reveal, Couple Entry, Funny or Emotional cut)",
        "Edited from your raw clips with colour harmony & 1 revision"
      );
    } else if (effectiveBudget < 6500) {
      tierTitle = "Single Ceremony / Decor Shoot + Edit";
      deliverables.push(
        "2–3 hr shoot window + 1 hero vertical reel (Decor / Entry / Funny)",
        "True-colour decor/attire grading & quick 2–4 day delivery"
      );
    } else {
      tierTitle = "Multi-Reel Wedding / Planner Bundle";
      deliverables.push(
        "Half-day coverage + 3–5 reels (BTS + Decor, Couple Entry, Funny & Emotional)",
        "Dedicated pacing per reel + consistent celebration colour palette"
      );
    }
  } else {
    if (effectiveBudget < 13000) {
      tierTitle = "Starter Monthly Retainer";
      deliverables.push(
        "4 finished reels / month + 1 half-day Jaipur shoot window",
        "Consistent visual tone, captions & 1 revision per reel"
      );
    } else if (effectiveBudget < 21000) {
      tierTitle = "Growth Monthly Content Engine";
      deliverables.push(
        "8–10 reels / month + 2 planned half-day shoots + photo stills",
        "Creative direction, shot list & priority editing queue"
      );
    } else {
      tierTitle = "Pro Studio Retainer";
      deliverables.push(
        "15+ reels / month across multi-day Jaipur shoot windows",
        "Campaign + BTS reels, multi-format exports & dedicated producer sync"
      );
    }
  }

  if (options.urgent) deliverables.push("Priority rush delivery window (24–48 hrs)");
  if (options.rawFiles) deliverables.push("Organized raw camera files handover option");
  if (options.multiAspect) deliverables.push("Dual 9:16 vertical + 16:9 horizontal master exports");
  if (options.conceptDirection) deliverables.push("Pre-shoot moodboard, shot plan & styling alignment");

  if (belowFloor) {
    notes = `Your entered budget (${formatINR(
      validBudget
    )}) is below the typical baseline (${track.startingBandLabel}) for ${
      track.label
    }. We can still explore a focused edit-only cut on a quick call.`;
  }

  return { tierTitle, indicativeRange, belowFloor, suggestedDeliverables: deliverables, notes };
}

export const QuoteEstimator: React.FC = () => {
  const [trackId, setTrackId] = useState<WorkTrackId>("complete-shoot-edit");
  const [budgetInput, setBudgetInput] = useState<string>("7500");
  const [urgent, setUrgent] = useState(false);
  const [rawFiles, setRawFiles] = useState(false);
  const [multiAspect, setMultiAspect] = useState(false);
  const [conceptDirection, setConceptDirection] = useState(false);

  const selectedTrack = WORK_TRACKS.find((t) => t.id === trackId) || WORK_TRACKS[0];
  const parsedBudget = Number(budgetInput.replace(/[^\d]/g, "")) || 0;

  const proposal = useMemo(
    () =>
      buildAutoQuote(selectedTrack, parsedBudget, {
        urgent,
        rawFiles,
        multiAspect,
        conceptDirection,
      }),
    [selectedTrack, parsedBudget, urgent, rawFiles, multiAspect, conceptDirection]
  );

  const estimateQuery = `${selectedTrack.label} | ${proposal.tierTitle} | Typed Budget: ${
    parsedBudget > 0 ? formatINR(parsedBudget) : "Flexible"
  } | Indicative Quote Idea: ${proposal.indicativeRange}`;

  return (
    <div id="estimator" className="bg-[#0A1936] text-[#F7F7FA] border border-[#1E3D78] rounded-[2px] overflow-hidden">
      {/* Header */}
      <div className="px-6 sm:px-8 py-6 border-b border-[#1E3D78] flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="editorial-label text-[#F58C1F] inline-flex items-center gap-2">
            <Calculator className="w-3.5 h-3.5" />
            <span>Flexible Budget Quote Planner</span>
          </p>
          <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em]">
            ENTER YOUR BUDGET FOR AN AUTO QUOTE IDEA.
          </h3>
        </div>
        <span className="text-xs text-[#C8CBE0]">
          Not a fixed price · Flexible final quote after brief discussion
        </span>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Controls */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-7 border-b lg:border-b-0 lg:border-r border-[#1E3D78]">
          {/* Step 1: Work Type */}
          <div className="space-y-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#969AB8]">
              1. Select Type of Work
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {WORK_TRACKS.map((track) => {
                const active = track.id === trackId;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => setTrackId(track.id)}
                    className={`p-3.5 rounded-[2px] border text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? "bg-[#102652] border-[#F58C1F] text-[#F7F7FA]"
                        : "bg-[#061024] border-[#1E3D78] text-[#D8D9E6] hover:border-[#555873]"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.08em]">
                        {track.label}
                      </p>
                      <p className="text-[11px] text-[#F58C1F] mt-0.5">
                        {track.startingBandLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Type Your Approximate Budget */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="budget-planner-input"
                className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#969AB8]"
              >
                2. Type Your Approximate Budget (INR ₹)
              </label>
              <span className="text-[11px] text-[#C8CBE0]">
                Typical range: <strong className="text-[#F58C1F]">{selectedTrack.startingBandLabel}</strong>
              </span>
            </div>

            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-display font-bold text-lg text-[#F58C1F]">
                ₹
              </span>
              <input
                id="budget-planner-input"
                type="number"
                min={0}
                step={500}
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                placeholder="Type your budget e.g. 7500"
                className="w-full pl-10 pr-4 py-3.5 bg-[#061024] border border-[#1E3D78] focus:border-[#F58C1F] rounded-[2px] text-base font-medium text-[#F7F7FA] placeholder-[#969AB8]/60 focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[10px] uppercase tracking-[0.12em] text-[#969AB8] mr-1">
                Quick Ideas:
              </span>
              {QUICK_BUDGET_CHIPS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setBudgetInput(String(amt))}
                  className={`px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] border transition-colors cursor-pointer ${
                    parsedBudget === amt
                      ? "bg-[#F58C1F] text-[#0A1936] border-[#F58C1F] font-bold"
                      : "bg-[#061024] text-[#D8D9E6] border-[#1E3D78] hover:border-[#F58C1F]/60"
                  }`}
                >
                  {formatINR(amt)}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setBudgetInput("")}
                className="px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] border border-[#1E3D78] text-[#969AB8] hover:text-[#F7F7FA] cursor-pointer"
              >
                Open / Discuss
              </button>
            </div>
          </div>

          {/* Step 3: Optional Scope Priorities */}
          <div className="space-y-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#969AB8]">
              3. Priorities &amp; Additions (Optional)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                {
                  label: "Urgent 24–48h Turnaround",
                  hint: "Priority edit slot",
                  checked: urgent,
                  toggle: () => setUrgent((v) => !v),
                },
                {
                  label: "Creative Direction & Styling",
                  hint: "Concept & prop planning",
                  checked: conceptDirection,
                  toggle: () => setConceptDirection((v) => !v),
                },
                {
                  label: "Multi-Format Exports",
                  hint: "Both 9:16 & 16:9 versions",
                  checked: multiAspect,
                  toggle: () => setMultiAspect((v) => !v),
                },
                {
                  label: "Raw Files Handover",
                  hint: "Original footage archive",
                  checked: rawFiles,
                  toggle: () => setRawFiles((v) => !v),
                },
              ].map((opt) => (
                <button
                  key={opt.label}
                  type="button"
                  onClick={opt.toggle}
                  aria-pressed={opt.checked}
                  className={`p-3 rounded-[2px] border text-left transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                    opt.checked
                      ? "bg-[#102652] border-[#F58C1F] text-[#F7F7FA]"
                      : "bg-[#061024] border-[#1E3D78] text-[#C8CBE0] hover:border-[#555873]"
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium">{opt.label}</p>
                    <p className="text-[10px] text-[#969AB8] mt-0.5">{opt.hint}</p>
                  </div>
                  <span
                    className={`w-4 h-4 rounded-[2px] border flex items-center justify-center shrink-0 mt-0.5 ${
                      opt.checked
                        ? "bg-[#F58C1F] border-[#F58C1F] text-[#0A1936]"
                        : "border-[#1E3D78]"
                    }`}
                  >
                    {opt.checked && <Check className="w-3 h-3" />}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Auto-Generated Indicative Quote */}
        <div className="lg:col-span-5 p-6 sm:p-8 bg-[#061024] flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between border-b border-[#1E3D78] pb-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
                Auto-Generated Quote Idea
              </span>
              <span className="text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 bg-[#102652] border border-[#1E3D78] text-[#D8D9E6] rounded-[2px]">
                Flexible Scope
              </span>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs text-[#969AB8] uppercase tracking-[0.12em]">
                {proposal.tierTitle}
              </p>
              <p
                data-testid="indicative-quote-range"
                className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] text-[#F7F7FA]"
              >
                {proposal.indicativeRange}
              </p>
              <p className="text-[11px] text-[#C8CBE0]">
                Expected timeline: <span className="text-[#F58C1F]">{selectedTrack.turnaroundLabel}</span>
              </p>
            </div>

            <div className="space-y-2 border-t border-[#1E3D78] pt-4">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#969AB8]">
                What Your Budget Can Cover
              </p>
              <ul className="space-y-2 text-xs text-[#D8D9E6]">
                {proposal.suggestedDeliverables.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#F58C1F] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#0A1936] border-l-2 border-[#F58C1F] rounded-[2px] space-y-1.5">
              <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#F58C1F]">
                <Info className="w-3.5 h-3.5" />
                <span>Not a Fixed Price — Idea Only</span>
              </p>
              <p className="text-xs text-[#C8CBE0] leading-relaxed">
                {proposal.notes} Final cost depends on shoot hours, location, edits, and complexity after our call.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href={`/contact?service=${encodeURIComponent(
                selectedTrack.contactService
              )}&budget=${encodeURIComponent(
                parsedBudget > 0 ? formatINR(parsedBudget) : selectedTrack.startingBandLabel
              )}&estimate=${encodeURIComponent(estimateQuery)}`}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#F58C1F] hover:bg-[#E07912] text-[#0A1936] text-xs font-bold uppercase tracking-[0.14em] rounded-[2px] transition-colors"
            >
              <span>Share Budget &amp; Discuss Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <p className="text-[11px] text-[#969AB8] text-center">
              Sends your typed budget and scope idea straight to our team—zero obligation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
