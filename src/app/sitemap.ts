import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { insights } from "@/data/insights";
import { site } from "@/data/site";

export const dynamic = "force-static";

const coreRoutes = [
  "/",
  "/services",
  "/pricing",
  "/website-cost-calculator",
  "/services/web-conversion",
  "/services/ecommerce-web-design",
  "/services/seo",
  "/services/local-seo-london",
  "/services/technical-seo-london",
  "/services/paid-acquisition",
  "/services/meta-ads",
  "/services/social-media-management",
  "/services/conversion-rate-optimisation",
  "/services/growth-infrastructure",
  "/work",
  "/industries/stone-worktops",
  "/industries/trades",
  "/industries/roofing",
  "/industries/kitchens-bathrooms",
  "/industries/construction",
  "/industries/flooring-stone-restoration",
  "/about",
  "/insights",
  "/contact",
] as const;

const legalRoutes = ["/privacy", "/terms", "/cookies"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // Group commercial/core URLs first for maintenance clarity. Search engines do
  // not need fabricated XML priority/changefreq values to understand importance.
  const routes = [
    ...coreRoutes,
    ...projects.map(item => `/work/${item.slug}`),
    ...insights.map(item => `/insights/${item.slug}`),
    ...legalRoutes,
  ];

  // Editorial lastmod uses genuine publication/update dates, never build timestamps.
  const insightDates = new Map(insights.map(item => [`/insights/${item.slug}`, item.modified ?? item.date]));
  return routes.map(route => {
    const lastModified = insightDates.get(route);
    return { url: new URL(route, site.url).toString(), ...(lastModified ? { lastModified } : {}) };
  });
}
