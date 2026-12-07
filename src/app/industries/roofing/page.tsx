import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { roofingIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/roofing",
  description: "SEO for roofers, fast roofing websites and Google Ads for roofing companies in London and the UK. Real roofing projects, with calls tracked.",
  schemaName: "SEO and Website Design for Roofing Companies",
  serviceType: "SEO, Web Design and Google Ads for Roofers",
  eyebrow: "Industries / Roofing",
  challengeTitle: "Roofing work is won before the phone rings.",
  challengeIntro: "Homeowners with a leak call one of the first roofers they find. Being one of them is a search problem, not a pricing problem.",
  approachKicker: "How it works for roofers",
  approachTitle: "Local SEO and websites for roofing companies.",
  approachIntro: "The four pieces of work that decide whether a roofing company appears, gets trusted and gets the call.",
  workTitle: "Real roofing projects.",
  tradesKicker: "Go deeper",
  tradesTitle: "See the roofing work in detail.",
  tradesIntro: "Full case studies and related services.",
  faqTitle: "Questions roofers ask first.",
  ctaTitle: "Get more roofing jobs from your area.",
  ctaCopy: "Tell us which roofing work you want more of and the areas you cover. We will look at your current visibility before recommending anything.",
};

export const metadata = pageMetadata("SEO for Roofers & Roofing Websites | UK", copy.description, copy.pathname);

export default function RoofingPage() {
  return <IndustryLanding industry={roofingIndustry} copy={copy}/>;
}
