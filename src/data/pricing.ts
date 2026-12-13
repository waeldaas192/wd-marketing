import type { Plan } from "@/components/pricing/PricingPlans";

// Single source for published website prices: used by /pricing and /services/web-conversion.
export const websitePlans: Plan[] = [
  { name: "Five-page website", icon: "pages", price: "£350", unit: "one-off", summary: "A small-business website designed and built for you, paid once.", includes: ["Up to five pages", "Designed and built by WD Marketing"], href: "/services/web-conversion" },
  { name: "Website Care", icon: "care", price: "£40", unit: "/month", summary: "Your website designed and maintained for a monthly fee.", includes: ["Website design", "Ongoing maintenance", "Small edits (not structural changes)"], notes: ["Hosting not included"], href: "/services/web-conversion" },
  { name: "Website Growth", icon: "growth", price: "£120", unit: "/month", featured: true, summary: "For businesses whose website needs to keep changing and growing.", includes: ["Website design and maintenance", "Major edits and structural changes", "Continuous publishing of new content"], href: "/services/web-conversion" },
];
