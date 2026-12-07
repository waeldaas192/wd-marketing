import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { constructionIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/construction",
  description: "SEO for construction companies, quote-first websites for builders and Google Ads for renovation contractors in London and the UK. Real building projects.",
  schemaName: "SEO and Marketing for Construction Companies",
  serviceType: "SEO, Web Design and Google Ads for Builders and Construction Companies",
  eyebrow: "Industries / Construction",
  challengeTitle: "Building work is won on trust and clarity.",
  challengeIntro: "Customers compare several builders before a site visit. The ones who explain the work clearly and show real projects get the call.",
  approachKicker: "How it works for builders",
  approachTitle: "SEO and websites for construction companies.",
  approachIntro: "The four pieces of work that decide whether a building company appears, gets trusted and gets asked to quote.",
  workTitle: "Real building and home-improvement projects.",
  tradesKicker: "Go deeper",
  tradesTitle: "See the work in detail.",
  tradesIntro: "Full case studies and related pages.",
  faqTitle: "Questions builders ask first.",
  ctaTitle: "Win more of the projects you want.",
  ctaCopy: "Tell us which projects you want more of and the areas you cover. We will look at your current visibility before recommending anything.",
};

export const metadata = pageMetadata("SEO for Construction Companies & Builders", copy.description, copy.pathname);

export default function ConstructionPage() {
  return <IndustryLanding industry={constructionIndustry} copy={copy}/>;
}
