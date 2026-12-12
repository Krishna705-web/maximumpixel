import React from "react";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { COMPANY_INFO, NAV_ITEMS, SOCIAL_LINKS } from "@/data/company";
import { ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  const instagram = SOCIAL_LINKS.find((s) => s.name === "Instagram");
  const whatsapp = SOCIAL_LINKS.find((s) => s.name === "WhatsApp");

  return (
    <footer className="bg-[#061024] text-[#F7F7FA] border-t border-[#1E3D78]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-10 mb-12 border-b border-[#1E3D78]">
          <p className="font-display font-semibold text-lg sm:text-xl tracking-[-0.02em] text-[#F7F7FA]">
            {COMPANY_INFO.tagline}
          </p>
          <span className="editorial-label text-[#F58C1F]">
            {COMPANY_INFO.supportingLine}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#1E3D78]">
          {/* Col 1: Brand & Studio Description */}
          <div className="md:col-span-4 space-y-4">
            <Logo variant="dark" />
            <p className="text-sm text-[#C8CBE0] leading-relaxed max-w-sm">
              {COMPANY_INFO.shortDesc}
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#F58C1F]">
              {COMPANY_INFO.location}
            </p>
            <p className="text-xs text-[#969AB8] leading-relaxed">
              Vaishali Nagar · C-Scheme · Malviya Nagar · Mansarovar · Sitapura &amp; Pan-India Remote Editing
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#969AB8]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#D8D9E6] hover:text-[#FFFFFF] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Jaipur SEO Guides */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#969AB8]">
              Jaipur Guides
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/jaipur/budget-video-shoot-edit" className="text-[#D8D9E6] hover:text-[#FFFFFF] transition-colors">
                  Budget Shoot &amp; Edit (₹2k–₹7k)
                </Link>
              </li>
              <li>
                <Link href="/jaipur/cafe-restaurant-hotel-reels" className="text-[#D8D9E6] hover:text-[#FFFFFF] transition-colors">
                  Cafe, Restro &amp; Hotel Reels
                </Link>
              </li>
              <li>
                <Link href="/jaipur/salon-gym-fitness-reels" className="text-[#D8D9E6] hover:text-[#FFFFFF] transition-colors">
                  Salon, Beauty &amp; Gym Reels
                </Link>
              </li>
              <li>
                <Link href="/jaipur/event-company-wedding-reels" className="text-[#D8D9E6] hover:text-[#FFFFFF] transition-colors">
                  Event Company &amp; Wedding Reels
                </Link>
              </li>
              <li>
                <Link href="/jaipur/remote-reel-editing-india" className="text-[#D8D9E6] hover:text-[#FFFFFF] transition-colors">
                  24–48h Remote Reel Editing
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Contact & Channels */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#969AB8]">
              Contact &amp; Channels
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[#D8D9E6] hover:text-[#FFFFFF] transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              {whatsapp && (
                <li>
                  <a
                    href={whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#D8D9E6] hover:text-[#FFFFFF] transition-colors"
                  >
                    <span>WhatsApp ({COMPANY_INFO.phone})</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F58C1F]" />
                  </a>
                </li>
              )}
              {instagram && (
                <li>
                  <a
                    href={instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#D8D9E6] hover:text-[#FFFFFF] transition-colors"
                  >
                    <span>Instagram ({instagram.handle})</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F58C1F]" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#969AB8]">
          <p>
            © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#D8D9E6] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#D8D9E6] transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
