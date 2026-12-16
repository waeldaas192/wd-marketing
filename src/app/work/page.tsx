import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
export const metadata=pageMetadata("Web Design & SEO Case Studies","WD Marketing case studies across web design, SEO, conversion, ecommerce and growth systems.","/work");
export default function WorkPage(){return <><Breadcrumbs items={[{label:"Work",href:"/work"}]}/><PageHero eyebrow="Selected work" title="Websites, shops" accent="and the work behind them." intro="From a parts catalogue to a kitchen company’s sales desk, see the websites and tools we built for UK businesses. Project screens are shown against illustrative backgrounds."/><section className="section" aria-label="Specialist sectors"><div className="container"><Link href="/industries/stone-worktops" className="button button-ghost">Explore stone & worktop projects</Link> <Link href="/industries/trades" className="button button-ghost">Explore trade & contractor projects</Link> <Link href="/industries/kitchens-bathrooms" className="button button-ghost">Kitchen & bathroom projects</Link> <Link href="/industries/construction" className="button button-ghost">Construction projects</Link></div></section><SelectedWork/></>;}
