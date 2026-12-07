import { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/company";
import { PROJECTS } from "@/data/projects";
import { JAIPUR_SEO_PAGES } from "@/data/seoLandings";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = COMPANY_INFO.siteUrl;
  const updated = new Date("2026-12-03T00:00:00.000Z");
  const sequelNoIndex = new Set([3, 5, 6, 28, 30]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/work`,
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: updated,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: updated,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: updated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: updated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const projectRoutes: MetadataRoute.Sitemap = PROJECTS.filter(
    (project) => !sequelNoIndex.has(project.archiveOrder)
  ).map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const jaipurRoutes: MetadataRoute.Sitemap = JAIPUR_SEO_PAGES.map((page) => ({
    url: `${baseUrl}/jaipur/${page.slug}`,
    lastModified: updated,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...jaipurRoutes, ...projectRoutes];
}
