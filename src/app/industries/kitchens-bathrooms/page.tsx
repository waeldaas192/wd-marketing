import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { kitchensBathroomsIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/kitchens-bathrooms",
  description: "Marketing for UK kitchen and bathroom fitters. Explore local SEO, Meta ads, project galleries and survey follow-up with examples from two London businesses.",
  schemaName: "Digital Marketing for Kitchen and Bathroom Fitters",
  serviceType: "Meta Ads, SEO, Web Design and Lead Management for Kitchen and Bathroom Companies",
  eyebrow: "Industries / Kitchens & bathrooms",
  challengeTitle: "What does the homeowner need next?",
  challengeIntro: "A gallery can start a conversation. The details around each room help a customer decide whether to ask for a design, a fitting price or a home survey.",
  approachKicker: "Kitchen and bathroom marketing",
  approachTitle: "From a finished room to a booked survey.",
  approachIntro: "We plan the page, advert and follow-up around the work you want to fit and the information your team needs before a visit.",
  workTitle: "How London companies handle enquiries.",
  tradesKicker: "Planning your campaign",
  tradesTitle: "Choose a channel and a landing page.",
  tradesIntro: "Compare ad platforms and check the page customers reach before increasing the budget.",
  faqTitle: "Marketing for kitchen and bathroom companies.",
  ctaTitle: "Which rooms do you want to fit next?",
  ctaCopy: "Tell us what you supply or install, where you work and how customers book a survey. We’ll review what happens between the first enquiry and the quote.",
  focus: {
    href: "/contact",
    action: "Plan my marketing",
    project: "See the Classic Kitchens CRM",
    workIntro: "TIM Paints & Tiles shows bathroom renovation work beside a quote form. At Classic Kitchens & Bathrooms, a private dashboard keeps conversations and quotations together.",
    servicesTitle: "Services for fitters and showrooms.",
    servicesIntro: "Choose where you need help, from promoting completed rooms to following up after a home visit.",
  },
};

export const metadata = pageMetadata("Digital Marketing for Kitchen & Bathroom Fitters", copy.description, copy.pathname);

export default function KitchensBathroomsPage() {
  return <IndustryLanding industry={kitchensBathroomsIndustry} copy={copy}/>;
}
