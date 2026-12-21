import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { roofingIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/roofing",
  description: "Roofing SEO services for UK roofers. Review local visibility, repair and replacement pages and survey requests. See two London roofing websites by WD Marketing.",
  schemaName: "SEO and Website Design for Roofing Companies",
  serviceType: "SEO, Web Design and Google Ads for Roofers",
  eyebrow: "Industries / Roofing",
  challengeTitle: "Repair, replace or arrange a survey?",
  challengeIntro: "The search term is a clue to what the homeowner needs next. The page should help them decide whether to call now or arrange a survey.",
  approachKicker: "Roofing SEO services",
  approachTitle: "What a roofing SEO agency checks.",
  approachIntro: "We start with the types of work you want and the distance your crews can travel, then follow the route from search to survey.",
  workTitle: "Two London roofing websites.",
  tradesKicker: "Related work",
  tradesTitle: "Planning a change to your website?",
  tradesIntro: "Check the risks of a migration, improve a survey form or explore how other contractors present their work.",
  faqTitle: "Choosing a roofing marketing agency.",
  ctaTitle: "Repairs, replacements or both?",
  ctaCopy: "Tell us which roofing jobs you want, the postcodes your team covers and where enquiries come from now. We’ll review the route from a local search to a survey.",
  focus: {
    href: "/contact?service=seo",
    action: "Discuss roofing SEO",
    project: "See MB Legacy Roofing",
    workIntro: "MB Legacy Roofing needed a new website that retained useful pages. K&A Capital Roofing needed a clear choice between calling about a repair and booking a free survey.",
    servicesTitle: "Support for your roofing business.",
    servicesIntro: "Your starting point depends on whether customers struggle to find you, reach you or arrange a visit.",
  },
};

export const metadata = pageMetadata("Roofing SEO Agency UK | SEO for Roofers", copy.description, copy.pathname);

export default function RoofingPage() {
  return <IndustryLanding industry={roofingIndustry} copy={copy}/>;
}
