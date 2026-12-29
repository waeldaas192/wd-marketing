import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/sections/SelectedWork.module.css";

export const metadata=pageMetadata("Web Design & SEO Case Studies","WD Marketing case studies across web design, SEO, conversion, ecommerce and growth systems.","/work");

export default function WorkPage(){
  return <>
    <Breadcrumbs items={[{label:"Work",href:"/work"}]}/>
    <PageHero eyebrow="Selected work" title="Websites, shops" accent="and the work behind them." intro="From a parts catalogue to a kitchen company’s sales desk, see the websites and tools we built for UK businesses. Project screens are shown against illustrative backgrounds."/>
    <SelectedWork/>
    <nav className={`container ${styles.sectors}`} aria-label="Specialist sectors">
      <h2>Explore by sector</h2>
      <Link href="/industries/stone-worktops">Explore stone &amp; worktop projects</Link>
      <Link href="/industries/trades">Explore trade &amp; contractor projects</Link>
      <Link href="/industries/kitchens-bathrooms">Kitchen &amp; bathroom projects</Link>
      <Link href="/industries/construction">Construction projects</Link>
      <Link href="/industries/roofing">Roofing projects</Link>
      <Link href="/industries/flooring-stone-restoration">Floor &amp; stone restoration projects</Link>
    </nav>
  </>;
}
