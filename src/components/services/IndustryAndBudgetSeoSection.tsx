"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BUDGET_SHOOT_TIERS, INDUSTRY_NICHES } from "@/data/seoLandings";

type DirectoryTab = "budget" | "industry";

export const IndustryAndBudgetSeoSection: React.FC = () => {
  const [tab, setTab] = useState<DirectoryTab>("budget");

  return (
    <div className="space-y-8 pt-6 border-t border-[#D8D9E6]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="editorial-label text-[#C96810]">04 / Jaipur Local Guides</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.025em] text-[#0A1936]">
            SEARCH BY BUDGET OR BUSINESS TYPE.
          </h2>
        </div>

        <div className="inline-flex bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] p-0.5 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setTab("budget")}
            aria-pressed={tab === "budget"}
            className={`px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer ${
              tab === "budget"
                ? "bg-[#0A1936] text-[#F58C1F]"
                : "text-[#555873] hover:text-[#0A1936]"
            }`}
          >
            By Budget (₹2k – ₹7k+)
          </button>
          <button
            type="button"
            onClick={() => setTab("industry")}
            aria-pressed={tab === "industry"}
            className={`px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.12em] rounded-[2px] transition-colors cursor-pointer ${
              tab === "industry"
                ? "bg-[#0A1936] text-[#F58C1F]"
                : "text-[#555873] hover:text-[#0A1936]"
            }`}
          >
            By Industry (Cafe · Salon · Gym · Event)
          </button>
        </div>
      </div>

      {tab === "budget" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BUDGET_SHOOT_TIERS.map((tier) => (
            <Link
              key={tier.id}
              href={`/contact?service=${encodeURIComponent(
                tier.amountNum <= 2000 ? "Video Editing" : "Complete Shoot + Edit"
              )}&budget=${encodeURIComponent(tier.range)}&estimate=${encodeURIComponent(
                `Jaipur ${tier.label} (${tier.bestMode})`
              )}`}
              className="group p-5 bg-[#F7F7FA] hover:bg-[#FFFFFF] border border-[#D8D9E6] hover:border-[#0A1936] rounded-[2px] transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#C96810]">
                    {tier.label}
                  </span>
                  <span className="text-xs font-semibold text-[#0A1936]">{tier.range}</span>
                </div>
                <p className="font-display font-semibold text-base text-[#0A1936] group-hover:text-[#C96810] transition-colors">
                  {tier.bestMode}
                </p>
                <p className="text-xs text-[#555873] leading-relaxed">{tier.whatYouGet}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#0A1936] pt-2 border-t border-[#D8D9E6]">
                <span>Book {tier.label} Scope</span>
                <ArrowUpRight className="w-3 h-3 text-[#C96810]" />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INDUSTRY_NICHES.map((niche) => (
            <Link
              key={niche.id}
              href={`/jaipur/${niche.landingSlug}`}
              className="group p-5 bg-[#F7F7FA] hover:bg-[#FFFFFF] border border-[#D8D9E6] hover:border-[#0A1936] rounded-[2px] transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#C96810]">
                  {niche.startingHint}
                </p>
                <h3 className="font-display font-semibold text-base text-[#0A1936] group-hover:text-[#C96810] transition-colors">
                  {niche.name}
                </h3>
                <p className="text-xs text-[#555873] leading-relaxed">{niche.reelIdeas}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#0A1936] pt-2 border-t border-[#D8D9E6]">
                <span>View Jaipur Guide</span>
                <ArrowUpRight className="w-3 h-3 text-[#C96810]" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
