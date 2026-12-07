import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms of Use & Quote Guidelines",
  description:
    "Terms of Use, flexible custom quote guidelines, turnaround windows & content usage for Maximum Pixel Studio in Jaipur, India.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="bg-[#EDEDF5] text-[#0A1936]">
      {/* Dark Studio Header */}
      <section className="bg-[#0A1936] studio-hero-depth text-[#F7F7FA] border-b border-[#1E3D78]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16 pb-12 space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#C8CBE0] hover:text-[#F58C1F] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="space-y-3">
            <p className="editorial-label text-[#F58C1F]">Legal · Studio Terms</p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#F7F7FA]">
              Terms of Use
            </h1>
            <p className="text-xs text-[#969AB8]">Last updated: December 2, 2026</p>
          </div>
        </div>
      </section>

      {/* Main Terms Body */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] p-6 sm:p-10 space-y-8 text-sm sm:text-base text-[#555873] leading-relaxed">
          <p className="text-[#0A1936]">
            These Terms govern your use of the {COMPANY_INFO.name} website ({COMPANY_INFO.siteUrl}), operated from {COMPANY_INFO.location}. By accessing this website, you agree to these Terms.
          </p>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">01.</span>
              Inquiries, Estimator &amp; Quotations
            </h2>
              <p>
              Submitting a contact form, entering a budget in our Budget Quote Planner, or reviewing our starting range guide gives an indicative scope idea only and does not create a fixed price or binding production contract. Final project pricing is flexible and confirmed in writing after discussing your brief, shoot hours, locations, and edit complexity (50% advance for single jobs, 100% in advance for monthly retainers). Written custom quotations remain valid for 15 days from the date of issue unless stated otherwise.
            </p>
          </div>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">02.</span>
              Turnaround &amp; Revisions
            </h2>
            <p>
              Standard delivery timelines are typically 3–5 days after Shoot + Edit sessions, and 2–3 days after complete raw files are received for editing-only projects (priority 24–48 hour delivery is scoped flexibly upon request). Each deliverable includes 1 structured revision round; additional revision rounds are scoped transparently per our{" "}
              <Link href="/services#pricing" className="text-[#0A1936] underline hover:text-[#C96810]">
                Services &amp; Scope Guide
              </Link>
              .
            </p>
          </div>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">03.</span>
              Content Ownership &amp; Usage
            </h2>
            <p>
              Unless stated otherwise (such as studio-assignment editing showcases clearly credited on our Work page), website text, branding and studio assets belong to {COMPANY_INFO.name}. For client commissions, clients may use delivered final content across their own social media and websites. Raw footage and working project files are handed over only when separately agreed upon and scoped in writing.
            </p>
          </div>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">04.</span>
              Acceptable Use &amp; Governing Law
            </h2>
            <p>
              You agree not to scrape, copy for commercial redistribution, or disrupt this site. These Terms are governed by the laws of India, with exclusive jurisdiction in the courts of Jaipur, Rajasthan.
            </p>
          </div>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">05.</span>
              Contact
            </h2>
            <p>
              Questions regarding these Terms may be sent to{" "}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#0A1936] underline hover:text-[#C96810]">
                {COMPANY_INFO.email}
              </a>{" "}
              or{" "}
              <a href={`mailto:${COMPANY_INFO.secondaryEmail}`} className="text-[#0A1936] underline hover:text-[#C96810]">
                {COMPANY_INFO.secondaryEmail}
              </a>
              .
            </p>
          </div>

          <div className="pt-6 border-t border-[#D8D9E6] flex flex-wrap items-center justify-between gap-4 text-xs">
            <Link
              href="/privacy-policy"
              className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.12em] text-[#0A1936] hover:text-[#C96810] transition-colors"
            >
              <span>Read Privacy Policy</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C96810]" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.12em] text-[#C96810] hover:text-[#0A1936] transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
