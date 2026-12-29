import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { floorStoneRestorationIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/flooring-stone-restoration",
  description: "We build websites and manage SEO and Google Ads for floor and stone restoration companies. See three London projects and how we track survey requests.",
  schemaName: "Marketing for Floor and Stone Restoration Companies",
  serviceType: "SEO, Web Design and Google Ads for Floor and Stone Restoration Companies",
  eyebrow: "Industries / Floor & stone restoration",
  challengeTitle: "Which enquiries are worth a site visit?",
  challengeIntro: "A homeowner with a chipped step and a facilities manager with a worn lobby need different information before they call.",
  approachKicker: "Marketing for restoration contractors",
  approachTitle: "How we market a specialist floor service.",
  approachIntro: "We start with the work your team wants to quote for and review how a prospective customer finds it, checks your experience and requests an assessment.",
  workTitle: "Three London restoration websites.",
  tradesKicker: "Practical guides",
  tradesTitle: "Check the route to a survey.",
  tradesIntro: "Review the landing page, search visibility and follow-up process before expanding a campaign.",
  faqTitle: "Choosing a restoration marketing agency.",
  ctaTitle: "Which surveys would you like to book?",
  ctaCopy: "Tell us which jobs you want, where your crews travel and the page customers see today. We’ll check how easily a suitable customer can request a survey.",
  focus: {
    href: "/contact?service=local-seo",
    action: "Review my local SEO",
    project: "See FloorCare London",
    workIntro: "FloorCare London helps people identify their floor. London Marble Stone needed to retain existing URLs. Marble & Stone Polishing needed a reliable record of quote requests.",
    servicesTitle: "Services for restoration companies.",
    servicesIntro: "Choose the support you need, from planning a rebuild to reviewing the leads a campaign produces.",
  },
};

export const metadata = pageMetadata("SEO & Ads for Floor and Stone Restoration Firms", copy.description, copy.pathname);

export default function FloorStoneRestorationPage() {
  return <IndustryLanding industry={floorStoneRestorationIndustry} copy={copy}/>;
}
