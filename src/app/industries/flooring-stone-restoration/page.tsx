import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { floorStoneRestorationIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/flooring-stone-restoration",
  description: "Websites, local SEO and Google Ads for marble restoration, stone polishing and floor grinding companies in London and the UK. Calls and WhatsApp tracked.",
  schemaName: "Marketing for Floor and Stone Restoration Companies",
  serviceType: "SEO, Web Design and Google Ads for Floor and Stone Restoration Companies",
  eyebrow: "Industries / Floor & stone restoration",
  challengeTitle: "Restoration work is won on proof and speed.",
  challengeIntro: "Customers send a photo of a damaged floor to two or three companies. The ones they found first, who show real results and reply quickly, get the job.",
  approachKicker: "How it works for restoration companies",
  approachTitle: "SEO, websites and Google Ads for floor and stone restoration.",
  approachIntro: "The four pieces of work that decide whether a restoration company appears, gets trusted and gets the call.",
  workTitle: "Real restoration businesses we run.",
  tradesKicker: "Go deeper",
  tradesTitle: "See the restoration work in detail.",
  tradesIntro: "Full case studies and related pages.",
  faqTitle: "Questions restoration companies ask first.",
  ctaTitle: "Get more of the restoration jobs you want.",
  ctaCopy: "Tell us which surfaces and treatments you want more of and the areas you cover. We will look at your current visibility before recommending anything.",
};

export const metadata = pageMetadata("Marketing for Stone pageMetadata("Floor & Stone Restoration Marketing | SEO & Ads", Floor Restoration Firms", copy.description, copy.pathname);

export default function FloorStoneRestorationPage() {
  return <IndustryLanding industry={floorStoneRestorationIndustry} copy={copy}/>;
}
