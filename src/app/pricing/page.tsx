import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowIcon } from "@/components/ui/Icons";
import { pageMetadata } from "@/lib/metadata";
import industry from "@/components/industries/industry.module.css";
import styles from "./page.module.css";

const description = "Website and marketing prices from WD Marketing in London: websites from £350 or £40 a month, Google Ads from £400 and Meta Ads from £350 a month.";

export const metadata = pageMetadata("Web Design & Marketing Prices | London", description, "/pricing");

type Plan = { name: string; price: string; unit?: string; from?: boolean; summary: string; includes: string[]; href: string; featured?: boolean };

const websitePlans: Plan[] = [
  { name: "Five-page website", price: "£350", unit: "one-off", summary: "A small-business website designed and built for you, paid once.", includes: ["Up to five pages", "Designed and built by WD Marketing"], href: "/services/web-conversion" },
  { name: "Website Care", price: "£40", unit: "/month", summary: "Your website designed and maintained for a monthly fee.", includes: ["Website design", "Ongoing maintenance", "Small edits (not structural changes)", "Hosting not included"], href: "/services/web-conversion" },
  { name: "Website Growth", price: "£120", unit: "/month", featured: true, summary: "For businesses whose website needs to keep changing and growing.", includes: ["Website design and maintenance", "Major edits and structural changes", "Continuous publishing of new content"], href: "/services/web-conversion" },
];

const marketingPlans: Plan[] = [
  { name: "Google Ads management", price: "£400", unit: "/month", summary: "Your Google Ads campaigns managed for a fixed monthly fee.", includes: ["Google Ads campaign management", "Ad spend paid separately to Google"], href: "/services/paid-acquisition" },
  { name: "Meta Ads management", price: "£350", unit: "/month", from: true, summary: "Facebook and Instagram ad campaigns managed for you.", includes: ["Facebook and Instagram ads management", "Ad spend paid separately to Meta"], href: "/services/meta-ads" },
  { name: "Social media management", price: "£450", unit: "/month", from: true, summary: "Your social media accounts managed for you each month.", includes: ["Social media management"], href: "/services/meta-ads" },
];

function PlanCard({ plan }: { plan: Plan }) {
  return <article className={`${styles.plan} ${plan.featured ? styles.featured : ""}`}>
    {plan.featured && <p className={styles.tag}>Bigger plan</p>}
    <h3>{plan.name}</h3>
    <p className={styles.price}>{plan.from && <span className={styles.from}>from </span>}{plan.price}{plan.unit && <small>{plan.unit}</small>}</p>
    <p className={styles.summary}>{plan.summary}</p>
    <ul>{plan.includes.map(item => <li key={item}>{item}</li>)}</ul>
    <Link className={`${industry.inlineLink} ${styles.cta}`} href={plan.href}>See the service <ArrowIcon size={16}/></Link>
  </article>;
}

const faqs = [
  { question: "Is advertising spend included?", answer: "No. Management fees cover the work on your campaigns. Ad spend is paid directly to Google or Meta from your own account, so you always see exactly what is spent." },
  { question: "Can I combine a website with ads or social media?", answer: "Yes. Many businesses start with a website plan and add Google Ads or Meta Ads once the pages are ready. Tell us what you need and you receive one written proposal." },
  { question: "What happens before work starts?", answer: "A short call about your business and goals, then a written scope and price. Nothing starts until you have agreed it." },
];

export default function PricingPage() {
  return <>
    <Breadcrumbs items={[{ label: "Pricing", href: "/pricing" }]}/>
    <PageHero eyebrow="Pricing" title="Clear prices." accent="Agreed before we start." intro="Starting prices for websites and monthly marketing management in London and across the UK. Every project gets a written scope before any work begins."/>

    <section className="section" aria-labelledby="pricing-websites">
      <div className={`container ${styles.group}`}>
        <SectionHeading id="pricing-websites" kicker="Websites" title="Website design prices." intro="Pay once for a five-page site, or spread the cost with a monthly plan that keeps it maintained."/>
        <div className={styles.grid}>{websitePlans.map(plan => <PlanCard key={plan.name} plan={plan}/>)}</div>
      </div>
    </section>

    <section className="section" aria-labelledby="pricing-marketing">
      <div className={`container ${styles.group}`}>
        <SectionHeading id="pricing-marketing" kicker="Monthly management" title="Ads and social media management." intro="Monthly management for Google Ads, Meta Ads and social media. Prices exclude ad spend, which you pay directly to Google or Meta."/>
        <div className={styles.grid}>{marketingPlans.map(plan => <PlanCard key={plan.name} plan={plan}/>)}</div>
        <p className={styles.note}>Need SEO, tracking or a larger build? These are scoped individually. See <Link href="/services/seo">SEO</Link> and <Link href="/services/growth-infrastructure">tracking and growth infrastructure</Link>.</p>
      </div>
    </section>

    <section className="section" aria-labelledby="pricing-questions">
      <div className="container">
        <SectionHeading id="pricing-questions" kicker="Before we begin" title="Pricing questions."/>
        <div className={industry.faq}>{faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </div>
    </section>

    <section className="section" aria-labelledby="pricing-cta">
      <div className={`container ${industry.cta}`}>
        <div>
          <p className="eyebrow">Get a written quote</p>
          <h2 id="pricing-cta">Tell us what you need. We will confirm the price in writing.</h2>
          <p>Share your business, the service you are interested in and your timeline.</p>
        </div>
        <Link href="/contact" className="button button-primary">Start a project <ArrowIcon/></Link>
      </div>
    </section>
  </>;
}
