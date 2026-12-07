"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  PRICING_META,
  STARTING_RANGE_HIGHLIGHTS,
  COMMON_BASIC_GROUP,
  CATEGORY_PRICING_GROUPS,
  RETAINER_SHOOT_EDIT_TIERS,
  ADDONS_ROWS,
  PRICING_TERMS,
  STUDIO_GEAR,
  CategoryPricingGroup,
} from "@/data/pricing";

type ScopeTab =
  | "common"
  | "wedding-houses"
  | "event-planners"
  | "cafes-hospitality"
  | "events-fashion"
  | "monthly";

function CategoryScopeTable({ group }: { group: CategoryPricingGroup }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] text-[#0A1936]">
          {group.title}
        </h3>
        <span className="text-xs text-[#555873]">{group.subtitle}</span>
      </div>

      <div className="overflow-x-auto border border-[#D8D9E6] bg-[#F7F7FA] rounded-[2px]">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-[#17356E] text-[#F7F7FA]">
              <th className="py-3.5 px-4 sm:px-5 text-[11px] font-medium uppercase tracking-[0.14em] w-[26%]">
                Scope
              </th>
              <th className="py-3.5 px-4 sm:px-5 text-[11px] font-medium uppercase tracking-[0.14em] w-[14%]">
                Mode
              </th>
              <th className="py-3.5 px-4 sm:px-5 text-[11px] font-medium uppercase tracking-[0.14em] w-[32%]">
                Included
              </th>
              <th className="py-3.5 px-4 sm:px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-right w-[18%]">
                Starting Range
              </th>
              <th className="py-3.5 px-4 sm:px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-right w-[10%]">
                Quote
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D8D9E6] text-sm">
            {group.rows.map((row) => (
              <tr
                key={`${group.id}-${row.service}-${row.mode}`}
                className="hover:bg-[#EDEDF5]/60 transition-colors align-top"
              >
                <td className="py-4 px-4 sm:px-5 font-medium text-[#0A1936]">
                  {row.service}
                </td>
                <td className="py-4 px-4 sm:px-5 whitespace-nowrap">
                  <span className="inline-block px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.1em] border border-[#D8D9E6] bg-[#FFFFFF] text-[#0A1936] rounded-[2px]">
                    {row.mode}
                  </span>
                </td>
                <td className="py-4 px-4 sm:px-5 text-[#555873] leading-relaxed">
                  {row.included}
                </td>
                <td className="py-4 px-4 sm:px-5 font-semibold text-[#0A1936] text-right whitespace-nowrap">
                  {row.range}
                </td>
                <td className="py-4 px-4 sm:px-5 text-right whitespace-nowrap">
                  <Link
                    href={`/contact?service=${encodeURIComponent(
                      group.contactCategory
                    )}&estimate=${encodeURIComponent(
                      `${group.title} — ${row.service} [${row.mode}] (${row.range} · Flexible)`
                    )}`}
                    className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-[#C96810] hover:text-[#0A1936] transition-colors"
                  >
                    <span>Discuss</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export const PricingTables: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ScopeTab>("common");

  const tabs: { id: ScopeTab; label: string }[] = [
    { id: "common", label: "Common & Basic" },
    { id: "wedding-houses", label: "Wedding Houses" },
    { id: "event-planners", label: "Event Planners & Decor" },
    { id: "cafes-hospitality", label: "Cafes & Hospitality" },
    { id: "events-fashion", label: "Events, Fashion & Auto" },
    { id: "monthly", label: "Monthly & Guidelines" },
  ];

  const weddingGroup = CATEGORY_PRICING_GROUPS.find((g) => g.id === "wedding-houses")!;
  const plannerGroup = CATEGORY_PRICING_GROUPS.find((g) => g.id === "event-planners")!;
  const cafeGroup = CATEGORY_PRICING_GROUPS.find((g) => g.id === "cafes-hospitality")!;
  const eventsFashionGroup = CATEGORY_PRICING_GROUPS.find((g) => g.id === "events-fashion-auto")!;

  return (
    <div className="space-y-10">
      {/* Header + Starting Range Summary Strip */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D8D9E6] pb-6">
          <div className="space-y-2">
            <p className="editorial-label text-[#C96810]">03 / Category Scope &amp; Starting Ranges</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] text-[#0A1936]">
              FLEXIBLE STARTING RANGES BY CATEGORY.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#555873] max-w-md leading-relaxed">
            {PRICING_META.flexibilityNote}
          </p>
        </div>

        {/* Highlight Starting Range Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STARTING_RANGE_HIGHLIGHTS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="p-5 bg-[#F7F7FA] hover:bg-[#FFFFFF] border border-[#D8D9E6] hover:border-[#0A1936] rounded-[2px] transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#C96810]">
                  {item.label}
                </p>
                <p className="font-display font-bold text-xl text-[#0A1936] mt-1">
                  {item.range}
                </p>
              </div>
              <p className="text-xs text-[#555873]">{item.note}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Category Switcher */}
      <div className="space-y-2.5">
        <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#555873]">
          Pick Your Need to View Specific Starting Ranges:
        </p>
        <div
          className="flex flex-wrap gap-2 border-b border-[#D8D9E6] pb-4"
          role="tablist"
          aria-label="Category scope guide filter"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] rounded-[2px] border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0A1936] text-[#F58C1F] border-[#0A1936]"
                    : "bg-[#F7F7FA] text-[#555873] border-[#D8D9E6] hover:border-[#0A1936] hover:text-[#0A1936]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Focused Single-View Content Section */}
      <div>
        {activeTab === "common" && <CategoryScopeTable group={COMMON_BASIC_GROUP} />}

        {activeTab === "wedding-houses" && <CategoryScopeTable group={weddingGroup} />}

        {activeTab === "event-planners" && <CategoryScopeTable group={plannerGroup} />}

        {activeTab === "cafes-hospitality" && <CategoryScopeTable group={cafeGroup} />}

        {activeTab === "events-fashion" && <CategoryScopeTable group={eventsFashionGroup} />}

        {activeTab === "monthly" && (
          <div className="space-y-14">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] text-[#0A1936]">
                  Monthly Content Retainers (Custom Scoped)
                </h3>
                <span className="text-xs text-[#555873]">
                  Flexible monthly retainers built around your reel &amp; shoot cadence
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {RETAINER_SHOOT_EDIT_TIERS.map((tier) => {
                  const isGrowth = tier.name === "Growth";
                  return (
                    <div
                      key={tier.name}
                      className={`p-6 rounded-[2px] border flex flex-col justify-between gap-6 ${
                        isGrowth
                          ? "bg-[#0A1936] text-[#F7F7FA] border-[#F58C1F]"
                          : "bg-[#F7F7FA] text-[#0A1936] border-[#D8D9E6]"
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[11px] font-medium uppercase tracking-[0.14em] ${
                              isGrowth ? "text-[#F58C1F]" : "text-[#C96810]"
                            }`}
                          >
                            {tier.name} Track
                          </span>
                          <span
                            className={`text-[10px] font-medium uppercase tracking-[0.1em] px-2 py-0.5 rounded-[2px] border ${
                              isGrowth
                                ? "border-[#F58C1F]/40 text-[#F58C1F]"
                                : "border-[#D8D9E6] text-[#555873]"
                            }`}
                          >
                            {tier.cadence}
                          </span>
                        </div>

                        <p className="font-display font-bold text-2xl tracking-[-0.02em]">
                          {tier.rangeHint}
                        </p>

                        {tier.shootScope && (
                          <p
                            className={`text-xs font-medium ${
                              isGrowth ? "text-[#F58C1F]" : "text-[#0A1936]"
                            }`}
                          >
                            {tier.shootScope}
                          </p>
                        )}

                        <p className={`text-xs leading-relaxed ${isGrowth ? "text-[#C8CBE0]" : "text-[#555873]"}`}>
                          {tier.idealFor}
                        </p>

                        <ul
                          className={`space-y-1.5 pt-2 border-t text-xs ${
                            isGrowth ? "border-[#1E3D78] text-[#D8D9E6]" : "border-[#D8D9E6] text-[#555873]"
                          }`}
                        >
                          {tier.highlights.map((h) => (
                            <li key={h}>• {h}</li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          "Monthly Package"
                        )}&estimate=${encodeURIComponent(
                          `Monthly ${tier.name} Track (${tier.cadence} · ${tier.rangeHint})`
                        )}`}
                        className={`inline-flex items-center justify-between pt-3 border-t text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
                          isGrowth
                            ? "border-[#1E3D78] text-[#F7F7FA] hover:text-[#F58C1F]"
                            : "border-[#D8D9E6] text-[#0A1936] hover:text-[#C96810]"
                        }`}
                      >
                        <span>Discuss {tier.name} Scope</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] text-[#0A1936]">
                  Optional Add-Ons &amp; Flexibility
                </h3>
                <div className="divide-y divide-[#D8D9E6] border border-[#D8D9E6] bg-[#F7F7FA] rounded-[2px]">
                  {ADDONS_ROWS.map((row) => (
                    <div key={row.addon} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                      <span className="font-medium text-[#0A1936]">{row.addon}</span>
                      <span className="text-xs text-[#C96810] font-medium shrink-0">{row.note}</span>
                    </div>
                  ))}
                </div>

                <div className="p-5 bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] space-y-3">
                  <p className="editorial-label text-[#C96810]">Studio Tools &amp; Workflow</p>
                  <dl className="divide-y divide-[#D8D9E6] text-xs">
                    {STUDIO_GEAR.map((g) => (
                      <div key={g.category} className="py-2 flex justify-between gap-4">
                        <dt className="text-[#555873] font-medium">{g.category}</dt>
                        <dd className="text-[#0A1936] text-right">{g.tools}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] text-[#0A1936]">
                  Working Guidelines &amp; Quote Validity
                </h3>
                <dl className="divide-y divide-[#D8D9E6] border border-[#D8D9E6] bg-[#F7F7FA] rounded-[2px]">
                  {PRICING_TERMS.map((item) => (
                    <div key={item.label} className="p-4 space-y-1 text-sm">
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C96810]">
                        {item.label}
                      </dt>
                      <dd className="text-[#555873] leading-relaxed text-xs sm:text-sm">
                        {item.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
