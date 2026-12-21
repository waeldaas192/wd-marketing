import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { constructionIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/construction",
  description: "SEO for UK construction companies and builders. See how WD Marketing connects local searches, completed projects and quote requests on a London builder’s site.",
  schemaName: "SEO and Marketing for Construction Companies",
  serviceType: "SEO, Web Design and Google Ads for Builders and Construction Companies",
  eyebrow: "Industries / Construction",
  challengeTitle: "How homeowners shortlist a builder.",
  challengeIntro: "A homeowner comparing two building firms is trying to answer three practical questions before picking up the phone.",
  approachKicker: "Construction SEO services",
  approachTitle: "How SEO for construction companies works.",
  approachIntro: "Start with the jobs your team has capacity for. We use that list to decide which pages to improve and what the enquiry form should ask.",
  workTitle: "How two London contractors show their work.",
  tradesKicker: "Related specialisms",
  tradesTitle: "When one trade needs its own search strategy.",
  tradesIntro: "Explore how we approach roofing, fitted interiors and other specialist work.",
  faqTitle: "Choosing a construction marketing agency.",
  ctaTitle: "Which jobs would you like to quote for?",
  ctaCopy: "Share your website, the areas you cover and a recent job you would happily take on again. We’ll use them to review where customers find you.",
  focus: {
    href: "/contact?service=seo",
    action: "Discuss construction SEO",
    project: "See Bunyan London",
    workIntro: "On Bunyan London’s website, a homeowner can start a quote beside the building services. For Prestige Painters, the first choice is between interior and exterior work.",
    servicesTitle: "Marketing services for builders.",
    servicesIntro: "Choose the part of the process you need help with, from finding the right local searches to tracking the estimates you send.",
  },
};

export const metadata = pageMetadata("SEO for Construction Companies & Builders", copy.description, copy.pathname);

export default function ConstructionPage() {
  return <IndustryLanding industry={constructionIndustry} copy={copy}/>;
}
