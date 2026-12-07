import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { tradesIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/trades",
  description: "SEO, websites and Google & Meta Ads for tradesmen: roofers, builders, painters and kitchen fitters. Real London projects, with calls and leads tracked.",
  schemaName: "SEO, Web Design and Advertising for Tradespeople",
  serviceType: "SEO, Web Design and Digital Advertising for Trades",
  eyebrow: "Industries / Trades & contractors",
  challengeTitle: "Being good at the job is not enough online.",
  challengeIntro: "Customers judge a trade business in seconds on their phone. They need to find you, trust you and reach you without friction.",
  approachKicker: "How it works for trades",
  approachTitle: "SEO, web design and ads for tradesmen.",
  approachIntro: "Four connected pieces of work. Each one is useful alone; together they turn searches into calls you can trace.",
  workTitle: "Real projects for trades and contractors.",
  tradesKicker: "Trades already delivered",
  tradesTitle: "You will not be the first trade I have worked with.",
  tradesIntro: "Each link goes to real work in that trade.",
  faqTitle: "Questions trades ask first.",
  ctaTitle: "Get more calls for the jobs you actually want.",
  ctaCopy: "Tell us your trade, the areas you cover and what is not working today. We will discuss the scope before recommending anything.",
};

export const metadata = pageMetadata("SEO & Web Design for Tradesmen | London & UK", copy.description, copy.pathname);

export default function TradesPage() {
  return <IndustryLanding industry={tradesIndustry} copy={copy}/>;
}
