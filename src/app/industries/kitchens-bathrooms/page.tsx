import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { kitchensBathroomsIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/kitchens-bathrooms",
  description: "Digital marketing for kitchen fitters and bathroom companies: Meta lead ads, local SEO, quote-led websites and a lead dashboard. Real kitchen projects.",
  schemaName: "Digital Marketing for Kitchen and Bathroom Fitters",
  serviceType: "Meta Ads, SEO, Web Design and Lead Management for Kitchen and Bathroom Companies",
  eyebrow: "Industries / Kitchens & bathrooms",
  challengeTitle: "Kitchens are sold long before the survey.",
  challengeIntro: "Customers plan for weeks, compare finishes and reviews, and enquire in more than one place. The companies that win follow up fastest.",
  approachKicker: "How it works for kitchen and bathroom fitters",
  approachTitle: "Lead ads, SEO and a dashboard that follows up.",
  approachIntro: "The four pieces of work that decide whether a kitchen or bathroom company gets found, gets trusted and books the survey.",
  workTitle: "Real kitchen, bathroom and worktop projects.",
  tradesKicker: "Go deeper",
  tradesTitle: "See the work in detail.",
  tradesIntro: "Full case studies and related pages.",
  faqTitle: "Questions kitchen and bathroom companies ask first.",
  ctaTitle: "Book more kitchen and bathroom surveys.",
  ctaCopy: "Tell us which projects you want more of, the areas you cover and how leads reach you now. We will review it before recommending anything.",
};

export const metadata = pageMetadata("Digital Marketing for Kitchen Fitters | UK", copy.description, copy.pathname);

export default function KitchensBathroomsPage() {
  return <IndustryLanding industry={kitchensBathroomsIndustry} copy={copy}/>;
}
