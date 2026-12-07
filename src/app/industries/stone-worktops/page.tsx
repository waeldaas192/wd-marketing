import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { stoneWorktopsIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/stone-worktops",
  description: "Web design, SEO, Google and Meta Ads for stone and worktop companies, with real projects covering material catalogues and quote journeys.",
  schemaName: "Websites, SEO and Advertising for Stone & Worktop Companies",
  serviceType: "Web Design, SEO and Digital Advertising",
  eyebrow: "Industries / Stone & worktops",
  challengeTitle: "Make material discovery lead somewhere useful.",
  challengeIntro: "A polished gallery matters, but customers also need to understand what is available, where you work and how to request an accurate quote.",
  approachKicker: "How it works for stone and worktop companies",
  approachTitle: "Catalogues, lead ads and follow-up, built together.",
  approachIntro: "Most WD Marketing work sits in this sector. These are the four pieces that decide whether a worktop company gets the template visit.",
  workTitle: "Projects in stone, surfaces and restoration.",
  campaignsTitle: "Worktop campaigns we have actually managed.",
  campaignsIntro: "No fabricated ROAS and no invented customer numbers. These are recorded Meta Ads Manager figures from stone and worktop campaigns.",
  tradesKicker: "Go deeper",
  tradesTitle: "See the stone work in detail.",
  tradesIntro: "Full case studies and related pages.",
  faqTitle: "Questions stone and worktop companies ask first.",
  ctaTitle: "Make your products easier to discover — and enquire about.",
  ctaCopy: "Tell us about your current website, material catalogue or lead generation challenge. We will discuss the scope before recommending a solution.",
};

export const metadata = pageMetadata("Marketing for Stone & Worktop Companies", copy.description, copy.pathname);

export default function StoneWorktopsPage() {
  return <IndustryLanding industry={stoneWorktopsIndustry} copy={copy}/>;
}
