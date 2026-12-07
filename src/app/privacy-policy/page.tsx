import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy Policy · Jaipur Studio",
  description:
    "Privacy Policy for Maximum Pixel Studio in Jaipur, Rajasthan—covering inquiry data, WhatsApp contact & Pan-India remote video services.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
            <p className="editorial-label text-[#F58C1F]">Legal · Studio Policy</p>
            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] text-[#F7F7FA]">
              Privacy Policy
            </h1>
            <p className="text-xs text-[#969AB8]">Last updated: December 2, 2026</p>
          </div>
        </div>
      </section>

      {/* Main Legal Body */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="bg-[#F7F7FA] border border-[#D8D9E6] rounded-[2px] p-6 sm:p-10 space-y-8 text-sm sm:text-base text-[#555873] leading-relaxed">
          <p className="text-[#0A1936]">
            {COMPANY_INFO.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; &ldquo;our&rdquo;) is a video production and post-production studio based in {COMPANY_INFO.location}. This Privacy Policy explains how we collect, use, store and protect personal data when you visit our website, submit an inquiry, or work with us on a project.
          </p>

          <p className="text-xs bg-[#EDEDF5] text-[#0A1936] p-4 border-l-2 border-[#C96810] rounded-[2px]">
            This Policy is intended to align with the Indian Digital Personal Data Protection Act, 2023 and applicable rules notified thereunder.
          </p>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">01.</span>
              Information We Collect
            </h2>
            <p>Depending on how you interact with us, we may collect:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Contact details: name, business or brand name, email address, phone/WhatsApp number.</li>
              <li>Project information: project type, goals, expected shoot dates, budget range, references and deliverables.</li>
              <li>Communications: messages sent via our website inquiry form, email, WhatsApp or Instagram.</li>
              <li>Production media: video footage and photographs recorded or edited as part of an agreed project.</li>
            </ul>
          </div>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">02.</span>
              Cookies &amp; Interactive Tools
            </h2>
            <p>
              Our website does not run third-party advertising trackers or behavioural profiling cookies. Any package selections or cost estimates made in the interactive Quote Estimator on{" "}
              <Link href="/services#estimator" className="text-[#0A1936] underline hover:text-[#C96810]">
                Services &amp; Rates
              </Link>{" "}
              remain strictly local in your browser session unless you choose to transfer and submit them through our Contact form.
            </p>
          </div>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">03.</span>
              How We Use Personal Data
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Respond to inquiries and prepare project quotations.</li>
              <li>Plan, schedule, film, edit and deliver agreed project files.</li>
              <li>Communicate regarding bookings, revisions, invoices and payments.</li>
              <li>Display completed work in our portfolio only where separate client permission is granted.</li>
            </ul>
          </div>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">04.</span>
              Data Retention &amp; Sharing
            </h2>
            <p>
              We do not sell personal data. We retain inquiry and project records only as long as needed to deliver projects and meet legal or accounting obligations. Limited data may pass through standard infrastructure providers used to run our website, email, cloud file delivery and WhatsApp Business communications.
            </p>
          </div>

          <div className="space-y-2.5 border-t border-[#D8D9E6] pt-6">
            <h2 className="font-display font-semibold text-xl text-[#0A1936]">
              <span className="text-[#C96810] mr-2 font-mono text-sm">05.</span>
              Your Rights &amp; Contact
            </h2>
            <p>
              You may request access to, correction of, or deletion of personal data we hold about you, or withdraw portfolio display permission for future use, by contacting us at{" "}
              <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#0A1936] underline hover:text-[#C96810]">
                {COMPANY_INFO.email}
              </a>{" "}
              or{" "}
              <a href={`mailto:${COMPANY_INFO.secondaryEmail}`} className="text-[#0A1936] underline hover:text-[#C96810]">
                {COMPANY_INFO.secondaryEmail}
              </a>{" "}
              or on WhatsApp at {COMPANY_INFO.phone}.
            </p>
          </div>

          <div className="pt-6 border-t border-[#D8D9E6] flex flex-wrap items-center justify-between gap-4 text-xs">
            <Link
              href="/terms"
              className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.12em] text-[#0A1936] hover:text-[#C96810] transition-colors"
            >
              <span>Read Terms of Use</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C96810]" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.12em] text-[#C96810] hover:text-[#0A1936] transition-colors"
            >
              <span>Contact Studio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
