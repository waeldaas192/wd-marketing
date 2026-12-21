import { IndustryLanding, type IndustryLandingCopy } from "@/components/industries/IndustryLanding";
import { pageMetadata } from "@/lib/metadata";
import { stoneWorktopsIndustry } from "@/data/industries";

const copy: IndustryLandingCopy = {
  pathname: "/industries/stone-worktops",
  description: "SEO, websites and Meta ads for UK worktop suppliers and fabricators. See how two London firms connect slab colours and kitchen plans to fitted quotes.",
  schemaName: "Digital Marketing for Stone and Worktop Companies",
  serviceType: "Web Design, SEO and Advertising for Worktop Suppliers and Fabricators",
  eyebrow: "Industries / Stone & worktops",
  challengeTitle: "What happens after someone picks a slab?",
  challengeIntro: "A customer may have a colour in mind, a kitchen drawing or just a photograph. Each gives your team a different starting point.",
  approachKicker: "Web design and lead generation",
  approachTitle: "From a colour search to a fitted quote.",
  approachIntro: "We plan the catalogue around what your customers compare and what your estimators need before they can price the job.",
  workTitle: "Two London worktop catalogues.",
  campaignsTitle: "What two worktop campaigns cost.",
  campaignsIntro: "These figures come from Meta Ads Manager. The next question for a fabricator is how many of those enquiries reached the templating diary.",
  tradesKicker: "Further reading",
  tradesTitle: "Where do quote requests drop off?",
  tradesIntro: "Check how customers find a material, compare advertising channels or plan the next call.",
  faqTitle: "Marketing a worktop business.",
  ctaTitle: "Can we try your quote form?",
  ctaCopy: "Send us a link to a colour you sell and tell us what your estimator needs. We’ll trace the steps from choosing that colour to requesting a fitted price.",
  focus: {
    href: "/contact",
    action: "Review my quote process",
    project: "See Stone Pro Worktops",
    workIntro: "At Stone Pro Worktops, customers can compare colours from ten suppliers. At SMA Marble, the selected slab travels with the quote request.",
    servicesTitle: "Support for worktop suppliers.",
    servicesIntro: "Start with the part of the job that takes up most of your sales team’s time.",
  },
};

export const metadata = pageMetadata("Digital Marketing for Stone & Worktop Companies", copy.description, copy.pathname);

export default function StoneWorktopsPage() {
  return <IndustryLanding industry={stoneWorktopsIndustry} copy={copy}/>;
}
