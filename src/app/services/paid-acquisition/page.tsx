import Link from "next/link";
import { ServicePage, type ServicePageData } from "@/components/ui/ServicePage";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { servicePages } from "@/data/servicePages";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import styles from "./paid-acquisition.module.css";
import { ArrowIcon } from "@/components/ui/Icons";

const description="Founder-led PPC agency in London. Google Ads management, remarketing and Meta lead campaigns, connected to landing pages, conversion tracking and lead quality.";
export const metadata=pageMetadata("Google Ads Agency London | PPC Management",description,"/services/paid-acquisition");

const paidPageData = {
  ...servicePages.paid,
  title: "Google Ads & PPC management in London.",
  intro: "WD Marketing is a founder-led PPC agency in London. We manage Google Ads and Meta campaigns for service businesses and specialist trades, connecting campaign structure, search intent, landing pages and conversion measurement so budget decisions are based on qualified enquiries, not clicks alone.",
  proof: {
    eyebrow: "Recorded campaign evidence",
    title: "Paid campaigns we have actually run.",
    copy: "Figures below are historical, platform-reported metrics from specific client campaigns. Form leads are not confirmed sales, and past campaigns are not a forecast for another advertiser.",
    points: [
      { label: "London quartz worktops (Meta lead ads): 344 recorded form leads at £6.06 per lead", href: "/services/meta-ads#real-results" },
      { label: "Prime Stone Worktops (Meta lead ads): 161 recorded form leads at £8.37 per lead", href: "/services/meta-ads#real-results" },
      { label: "Classic Kitchens & Bathrooms: Meta lead ads delivered straight into a custom CRM with WhatsApp, calls and follow-ups", href: "/work/classic-kitchens-bathrooms-crm" },
    ],
  },
  related: {
    eyebrow: "Improve the traffic you already pay for",
    title: "Paid acquisition and conversion optimisation should share the same landing-page evidence.",
    links: [
      { label: "Conversion Rate Optimisation Agency London", href: "/services/conversion-rate-optimisation" },
      { label: "Fix the landing page before buying more clicks", href: "/insights/landing-page-before-more-ad-spend" },
    ],
  },
} satisfies ServicePageData;

export default function Page(){return <><JsonLd data={serviceSchema({name:"Google Ads & PPC Management",description,pathname:"/services/paid-acquisition",serviceType:"Pay-per-click advertising management"})}/><Breadcrumbs items={[{label:"Services",href:"/services"},{label:"Google Ads & PPC",href:"/services/paid-acquisition"}]}/><aside className={styles.metaBridge}><div className="container"><div><span>Facebook &amp; Instagram specialist service</span><strong>Need a dedicated Meta lead-generation system?</strong></div><Link href="/services/meta-ads">Explore Meta Ads<ArrowIcon size={16}/></Link></div></aside><ServicePage data={paidPageData}/></>;}
