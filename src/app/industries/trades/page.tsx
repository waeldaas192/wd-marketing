import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { tradesIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/trades",
  description: "Marketing for tradesmen in London and across the UK. Compare local SEO, web design and advertising with examples from painters, builders, roofers and fitters.",
  schemaName: "SEO, Web Design and Advertising for Tradespeople",
  serviceType: "SEO, Web Design and Digital Advertising for Trades",
  eyebrow: "Industries / Trades & contractors",
  challengeTitle: "Where do suitable jobs slip away?",
  challengeIntro: "Start with the last few enquiries you turned down. The reasons often point to a change you can make before paying for more leads.",
  approachKicker: "Local marketing for tradespeople",
  approachTitle: "How we plan around your diary.",
  approachIntro: "A decorator filling a gap next week needs a different plan from a contractor booking refurbishments for next spring.",
  workTitle: "From the first enquiry to the estimate.",
  tradesKicker: "By trade",
  tradesTitle: "Find work like yours.",
  tradesIntro: "Explore the approach for your trade or see what happens after a customer asks for a quote.",
  faqTitle: "Choosing a marketing agency for your trade.",
  ctaTitle: "What would you put in the diary?",
  ctaCopy: "Give us your trade, the area you cover and an example of work you’d like to win again. We’ll look at how a customer can find you and get a quote.",
  focus: {
    href: "/contact",
    action: "Plan my marketing",
    project: "See Prestige Painters",
    workIntro: "See how a London decorator presents finished rooms, a builder invites quote requests and a kitchen team keeps track of its conversations.",
    servicesTitle: "Marketing services for trades.",
    servicesIntro: "We can work on your existing site, help people find you locally or review the jobs your advertising brings in.",
  },
};

export const metadata = pageMetadata("Marketing for Tradesmen | SEO & Web Design UK", copy.description, copy.pathname);

export default function TradesPage() {
  return <IndustryLanding industry={tradesIndustry} copy={copy}/>;
}
