import type { Plan } from "@/components/pricing/PricingPlans";

// Single source for published prices: used by /pricing and the service pages.
export const websitePlans: Plan[] = [
  { name: "Five-page website", icon: "pages", price: "£350", unit: "one-off", summary: "A small-business website designed and built for you, paid once.", includes: ["Up to five pages", "Designed and built by WD Marketing"], href: "/services/web-conversion" },
  { name: "Website Care", icon: "care", price: "£40", unit: "/month", summary: "Your website designed and maintained for a monthly fee.", includes: ["Website design", "Ongoing maintenance", "Small edits (not structural changes)"], notes: ["Hosting not included"], href: "/services/web-conversion" },
  { name: "Website Growth", icon: "growth", price: "£120", unit: "/month", featured: true, summary: "For businesses whose website needs to keep changing and growing.", includes: ["Website design and maintenance", "Major edits and structural changes", "Continuous publishing of new content"], notes: ["Hosting not included"], href: "/services/web-conversion" },
];

export const marketingPlans: Plan[] = [
  { name: "Google Ads management", icon: "search", price: "£400", unit: "/month", summary: "Your Google Ads campaigns managed for a fixed monthly fee.", includes: ["Google Ads campaign management"], notes: ["Ad spend paid separately to Google"], href: "/services/paid-acquisition" },
  { name: "Meta Ads management", icon: "meta", price: "£350", unit: "/month", from: true, summary: "Facebook and Instagram ad campaigns managed for you.", includes: ["Facebook and Instagram ads management"], notes: ["Ad spend paid separately to Meta"], href: "/services/meta-ads" },
  { name: "Social media management", icon: "social", price: "£450", unit: "/month", from: true, summary: "Instagram, Facebook and LinkedIn managed for you each month.", includes: ["20 posts a month", "Reels video editing", "Replies to comments and DMs", "Monthly report"], href: "/services/social-media-management" },
];

export const websiteEnquiries = websitePlans.map(plan => ({
  ...plan,
  href: plan.unit === "one-off" ? "/contact?service=website" : "/contact?service=website&plan=monthly",
  cta: plan.unit === "one-off" ? "Get my website quote" : "Discuss a monthly plan",
}));
export const marketingEnquiries = marketingPlans.map(plan => {
  if (plan.icon === "search") return {...plan, href:"/contact?service=google-ads", cta:"Request a Google Ads review"};
  if (plan.icon === "meta") return {...plan, href:"/contact?service=meta-ads", cta:"Discuss my Meta campaigns"};
  return {...plan, href:"/contact?service=social", cta:"Discuss social media management"};
});
