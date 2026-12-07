import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, SOCIAL_LINKS } from "@/data/company";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Book a Video Shoot or Edit in Jaipur",
  description:
    "Start a reel shoot, wedding/event edit or brand video in Jaipur or remotely across India. Share your budget on WhatsApp or our project form.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Book a Video Shoot or Edit in Jaipur | Maximum Pixel",
    description:
      "Book a video shoot or editing project with Maximum Pixel in Jaipur or remotely across India via WhatsApp (+91 78787 36798) or email.",
    url: `${COMPANY_INFO.siteUrl}/contact`,
  },
};

const NEXT_STEPS = [
  {
    step: "01",
    title: "Brief Review",
    detail: "We check deliverables, shoot hours and reference links within 24 hours.",
  },
  {
    step: "02",
    title: "Visual Plan & Schedule",
    detail: "Align on shot list, location timing in Jaipur or raw file upload link.",
  },
  {
    step: "03",
    title: "Written Quote (15 Days)",
    detail: "Clear flexible INR quotation tailored to your brief—50% advance single / 100% monthly.",
  },
];

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Maximum Pixel",
    description:
      "Start a video production or editing project with Maximum Pixel in Jaipur, Rajasthan.",
    url: `${COMPANY_INFO.siteUrl}/contact`,
    mainEntity: {
      "@type": ["LocalBusiness", "ProfessionalService"],
      name: COMPANY_INFO.name,
      telephone: "+917878736798",
      email: COMPANY_INFO.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
    },
  };

  const instagram = SOCIAL_LINKS.find((s) => s.name === "Instagram");

  return (
    <div className="bg-[#EDEDF5] text-[#0A1936]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      {/* Dark Studio Header + Availability HUD */}
      <section className="relative overflow-hidden bg-[#0A1936] text-[#F7F7FA] border-b border-[#1E3D78]">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[58%] z-0 overflow-hidden"
          aria-hidden="true"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/capabilities/direction.jpg"
            className="h-full w-full object-cover object-center opacity-[0.22] grayscale-[45%] contrast-[1.08] scale-[1.03]"
          >
            <source src="/videos/process/01-discovery.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#0A1936]/45 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1936]/45 via-[#0A1936]/35 to-[#0A1936]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A1936]/75 via-transparent to-[#0A1936]/90" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 z-[2] studio-hero-depth"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-20 pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <p className="editorial-label text-[#F58C1F]">Start a Project</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.02] text-[#F7F7FA]">
                LET&apos;S CREATE SOMETHING WORTH WATCHING.{" "}
                <span className="block font-sans font-medium text-xs sm:text-sm uppercase tracking-[0.14em] text-[#F58C1F] mt-3">
                  Book a Jaipur Video Shoot or Remote Edit
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#C8CBE0] leading-relaxed max-w-2xl">
                Book a video shoot in Jaipur (Vaishali Nagar, C-Scheme, Malviya Nagar, Mansarovar &amp; Sitapura) or Pan-India remote reel editing. Share your budget and brief—we reply within 24 hours.
              </p>
            </div>

            {/* Studio Booking & Availability HUD */}
            <div className="lg:col-span-5 bg-[#061024]/90 border border-[#1E3D78] rounded-[2px] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#1E3D78] pb-3 text-[10px] font-medium uppercase tracking-[0.14em]">
                <span className="inline-flex items-center gap-2 text-[#F58C1F]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F58C1F]" />
                  <span>Booking Jaipur &amp; Remote Edit</span>
                </span>
                <span className="text-[#969AB8]">Direct Studio</span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#969AB8]">
                    Response Time
                  </p>
                  <p className="font-semibold text-[#F7F7FA] mt-0.5">Within 24 Hours</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#969AB8]">
                    Quote Lock
                  </p>
                  <p className="font-semibold text-[#F58C1F] mt-0.5">15 Days Valid</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#969AB8]">
                    Reel Turnaround
                  </p>
                  <p className="font-semibold text-[#F7F7FA] mt-0.5">2–5 Days</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#969AB8]">
                    Photo Turnaround
                  </p>
                  <p className="font-semibold text-[#F7F7FA] mt-0.5">2–3 Days</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#1E3D78] flex flex-wrap items-center justify-between gap-3 text-[11px]">
                <Link
                  href="/services#estimator"
                  className="inline-flex items-center gap-1.5 font-medium uppercase tracking-[0.12em] text-[#D8D9E6] hover:text-[#F58C1F] transition-colors"
                >
                  <span>Budget Quote Planner</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F58C1F]" />
                </Link>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F58C1F] hover:bg-[#E07912] text-[#0A1936] font-bold uppercase tracking-[0.12em] rounded-[2px] transition-colors"
                >
                  <span>Message WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Channels & Response Timeline */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#D8D9E6] bg-[#F7F7FA] p-6 sm:p-8 rounded-[2px] space-y-6">
              <div className="space-y-1">
                <p className="editorial-label text-[#C96810]">Direct Contact</p>
                <h2 className="font-display font-semibold text-xl text-[#0A1936]">
                  Studio Channels
                </h2>
              </div>

              <div className="divide-y divide-[#D8D9E6] text-sm">
                <div className="py-4 first:pt-0">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#555873] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#C96810]" />
                    <span>WhatsApp &amp; Phone</span>
                  </span>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-[#0A1936] hover:text-[#C96810] transition-colors"
                  >
                    <span>{COMPANY_INFO.phone}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="py-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#555873] flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#C96810]" />
                    <span>Email</span>
                  </span>
                  <div className="mt-1.5 flex flex-col gap-1">
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="font-medium text-[#0A1936] hover:text-[#C96810] transition-colors break-all"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                      className="text-xs text-[#555873] hover:text-[#0A1936] transition-colors break-all"
                    >
                      {COMPANY_INFO.secondaryEmail}
                    </a>
                  </div>
                </div>

                <div className="py-4 last:pb-0">
                  <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#555873] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C96810]" />
                    <span>Location</span>
                  </span>
                  <a
                    href={COMPANY_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 font-medium text-[#0A1936] hover:text-[#C96810] transition-colors"
                  >
                    <span>{COMPANY_INFO.location}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {instagram && (
                <div className="pt-4 border-t border-[#D8D9E6] flex items-center justify-between text-xs">
                  <span className="text-[#555873] uppercase tracking-[0.12em]">Instagram</span>
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0A1936] hover:text-[#C96810]"
                  >
                    <span>{instagram.handle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Structured 3-Step Response Timeline */}
            <div className="border border-[#1E3D78] bg-[#0A1936] text-[#F7F7FA] p-6 sm:p-8 rounded-[2px] space-y-5">
              <div className="space-y-1 border-b border-[#1E3D78] pb-3">
                <p className="editorial-label text-[#F58C1F]">After You Submit</p>
                <p className="font-display font-semibold text-lg">What Happens Next</p>
              </div>
              <ol className="space-y-4">
                {NEXT_STEPS.map((item) => (
                  <li key={item.step} className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-6 h-6 text-[10px] font-mono font-bold bg-[#102652] text-[#F58C1F] border border-[#1E3D78] rounded-[2px] shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F7F7FA]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#C8CBE0] leading-relaxed">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

          {/* Right Form */}
          <div className="lg:col-span-8 border border-[#D8D9E6] bg-[#F7F7FA] p-6 sm:p-10 rounded-[2px] space-y-6">
            <div className="border-b border-[#D8D9E6] pb-5 flex flex-wrap items-end justify-between gap-3">
              <div className="space-y-1">
                <p className="editorial-label text-[#C96810]">Project Brief</p>
                <h2 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em] text-[#0A1936]">
                  Send an Inquiry
                </h2>
              </div>
              <Link
                href="/services#estimator"
                className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#555873] hover:text-[#C96810] transition-colors"
              >
                <span>Need an estimate first?</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C96810]" />
              </Link>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
