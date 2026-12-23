const primaryPaths = new Set(["/", "/about", "/contact", "/work", "/insights", "/services", "/pricing", "/website-cost-calculator", "/privacy", "/terms", "/cookies",
  "/industries/stone-worktops", "/industries/trades", "/industries/roofing", "/industries/kitchens-bathrooms", "/industries/construction", "/industries/flooring-stone-restoration",
  "/services/ecommerce-web-design", "/services/web-conversion", "/services/seo", "/services/local-seo-london", "/services/technical-seo-london", "/services/paid-acquisition", "/services/meta-ads", "/services/social-media-management", "/services/conversion-rate-optimisation", "/services/growth-infrastructure",
  "/work/bunyan-london",
  "/work/classic-kitchens-bathrooms-crm",
  "/work/sma-marble",
  "/work/stone-pro-worktops",
  "/work/mb-legacy-roofing",
  "/work/exp-auto-parts",
  "/work/marble-stone-polishing",
  "/work/amici-executive-assistants",
  "/work/km-capital-roofing",
  "/work/tim-paints-tiles",
  "/work/prestige-painters",
  "/work/naranj-glasgow",
  "/work/london-marble-stone",
  "/work/floor-care-london",
  "/insights/website-cost-uk",
  "/insights/google-ads-management-cost-uk",
  "/insights/wordpress-vs-custom-coded-websites",
  "/insights/ecommerce-website-cost-uk",
  "/insights/google-ads-vs-meta-ads-uk",
  "/insights/technical-seo-audit-checklist-london",
  "/insights/why-google-is-not-indexing-my-website",
  "/insights/canonical-tags-duplicate-urls",
  "/insights/core-web-vitals-website-speed-seo",
  "/insights/seo-that-generates-leads",
  "/insights/landing-page-before-more-ad-spend",
  "/insights/growth-stack-for-local-services"]);
// Unknown paths are grouped instead of sending arbitrary text from a URL.
export function safePath(path: string) {
  if (primaryPaths.has(path)) return path;
  return "/other";
}
export function safePageLocation(path: string, search: string) {
  const url = new URL(safePath(path), "https://wdmarketing.co.uk");
  const query = new URLSearchParams(search);
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_id"]) {
    const value = query.get(key);
    if (value && /^[a-zA-Z][a-zA-Z0-9_-]{0,79}$/.test(value) && !/\d{7}/.test(value)) url.searchParams.set(key, value);
  }
  return url.toString();
}

export const placements = ["header","hero","pricing","case_study","footer","service","closing","navigation","mobile_bar","other"] as const;
export function placement(value:unknown) {
  return placements.find(x=>x===value) || "other";
}
const referrals = ["google","bing","facebook","instagram","linkedin","partner","other","unknown"];
export function referral(origin:string) {
  if (!origin) return "unknown";
  try {
    const host=new URL(origin).hostname;
    if (/(^|\.)google\.(co\.uk|com)$/.test(host)) return "google";
    for (const source of ["bing","facebook","instagram","linkedin"]) {
      if (host===source+".com" || host.endsWith("."+source+".com")) return source;
    }
    if (["bunyanlondon.co.uk","floorcarelondon.co.uk"].includes(host.replace(/^www\./,""))) return "partner";
  } catch { return "unknown"; }
  return "other";
}
export type Attribution = {
  landing:string; referral:string; ctaPage?:string; placement?:string;
  utm_source?:string; utm_medium?:string; utm_campaign?:string; utm_id?:string;
};
// Validate at both ends. Never keep arbitrary URLs, free text or click IDs.
export function cleanAttribution(raw:unknown):Attribution|null {
  if (!raw || typeof raw !== "object") return null;
  const input=raw as Record<string,unknown>;
  if (typeof input.landing !== "string") return null;
  const result:Attribution={landing:safePath(input.landing),referral:referrals.find(v=>input.referral===v)||"unknown"};
  if (typeof input.ctaPage==="string") {
    result.ctaPage=safePath(input.ctaPage);
    result.placement=placement(input.placement);
  }
  for (const key of ["utm_source","utm_medium","utm_campaign","utm_id"] as const) {
    const value=input[key];
    if(typeof value==="string" && /^[a-zA-Z][a-zA-Z0-9_-]{0,79}$/.test(value) && !/\d{7}/.test(value)) result[key]=value;
  }
  return result;
}
