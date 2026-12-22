import { PageHero } from "@/components/ui/PageHero";
import { Services } from "@/components/sections/Services";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Web, SEO & Paid Acquisition Services","Compare website design, SEO, Google Ads, Meta Ads and tracking for London service businesses. Find the right service for the work you want to win.","/services");
export default function ServicesPage(){return <><Breadcrumbs items={[{label:"Services",href:"/services"}]}/><PageHero eyebrow="Capabilities" title="Web design and marketing" accent="for service businesses." intro="If people can’t find you, start with search. If they visit but rarely ask for a quote, look at the website. If your diary is still empty after the enquiries arrive, follow a request through to the first call."/><Services/><FinalCTA/></>;}
