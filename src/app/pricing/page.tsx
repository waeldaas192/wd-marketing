import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowIcon } from "@/components/ui/Icons";
import { pageMetadata } from "@/lib/metadata";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { websiteEnquiries, marketingEnquiries } from "@/data/pricing";
import styles from "@/components/pricing/pricing.module.css";
import industry from "@/components/industries/industry.module.css";

const description = "Website and marketing prices from WD Marketing in London: websites from £350 or £40 a month, Google Ads from £400 and Meta Ads from £350 a month.";

export const metadata = pageMetadata("Web Design & Marketing Prices | London", description, "/pricing");

const facts = [
  { title: "Written scope first", copy: "Price and scope agreed in writing before work starts.", icon: <path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h4"/> },
  { title: "Your ad account, your spend", copy: "Ad spend is paid directly to Google or Meta.", icon: <path d="M4 7h16v12H4zM4 11h16M8 15h3"/> },
  { title: "Prices in GBP", copy: "Meta Ads and social media prices are starting prices.", icon: <path d="M15 6.5a4 4 0 0 0-7 2.6V19h9M6 13h7"/> },
];

const faqs = [
  { question: "Is advertising spend included?", answer: "No. Management fees cover the work on your campaigns. Ad spend is paid directly to Google or Meta from your own account, so you always see exactly what is spent." },
  { question: "Can I combine a website with ads or social media?", answer: "Yes. You can start with a website plan and add Google Ads, Meta Ads or social media management later, or combine them from the start. Tell us what you need and you receive one written proposal." },
  { question: "What happens before work starts?", answer: "A short call about your business and goals, then a written scope and price. Nothing starts until you have agreed it." },
];

export default function PricingPage() {
  return <>
    <Breadcrumbs items={[{ label: "Pricing", href: "/pricing" }]}/>
    <div className={styles.shell}>
    <PageHero eyebrow="Pricing" title="Clear prices." accent="Agreed before we start." intro="Starting prices for websites and monthly marketing management in London and across the UK. Every project gets a written scope before any work begins."/>
    <div className="container">
      <nav className={styles.jump} aria-label="Pricing sections">
        <a href="#websites">Websites</a>
        <a href="#marketing">Marketing</a>
        <a href="#questions">FAQs</a>
      </nav>
    </div>

    <section className="section" aria-labelledby="pricing-websites">
      <div className={`container ${styles.group}`} id="websites">
        <SectionHeading id="pricing-websites" kicker="Websites" title="Website design prices." intro="Pay once for up to five pages or choose a monthly plan that includes maintenance."/>
        <PricingPlans plans={websiteEnquiries}/>
        <p className={styles.note}><Link href="/website-cost-calculator">Use the UK website cost calculator</Link> to compare two quotes over one, two or three years.</p>
        <p className={styles.note}>See <Link href="/services/web-conversion#web-pricing">what a five-page website can include</Link> or <Link href="/insights/website-cost-uk">compare first-year website costs</Link>. Hosting is separate on both monthly plans.</p>
        <p className={styles.note}>For a larger build, <Link href="/insights/wordpress-vs-custom-coded-websites">compare WordPress and custom websites</Link>. We quote separately for migrations, integrations and <Link href="/services/ecommerce-web-design">ecommerce web design</Link>. <Link href="/contact?service=ecommerce">Plan my online shop</Link>.</p>
      </div>
    </section>

    <section className="section" aria-labelledby="pricing-marketing">
      <div className={`container ${styles.group}`} id="marketing">
        <SectionHeading id="pricing-marketing" kicker="Monthly management" title="Ads and social media management." intro="Monthly management for Google Ads, Meta Ads and social media. Prices exclude ad spend, which you pay directly to Google or Meta."/>
        <PricingPlans plans={marketingEnquiries}/>
        <ul className={styles.facts}>{facts.map(fact => <li key={fact.title}><span className={styles.factIcon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">{fact.icon}</svg></span><span><strong>{fact.title}</strong>{fact.copy}</span></li>)}</ul>
        <p className={styles.note}>For regular posts and content planning, see <Link href="/services/social-media-management">what social media management includes</Link>.</p>
        <p className={styles.note}>Choosing where to spend your budget? <Link href="/insights/google-ads-vs-meta-ads-uk">Compare Google Ads and Meta Ads</Link> or <Link href="/insights/google-ads-management-cost-uk">work out the full cost of Google Ads</Link>.</p>
        <p className={styles.note}>Need SEO, tracking or a larger build? These are scoped individually. See <Link href="/services/seo">SEO</Link> and <Link href="/services/growth-infrastructure">tracking and growth infrastructure</Link>.</p>
      </div>
    </section>

    <section className="section" aria-labelledby="pricing-questions">
      <div className={`container ${styles.group}`} id="questions">
        <SectionHeading id="pricing-questions" kicker="Before we begin" title="Pricing questions."/>
        <div className={industry.faq}>{faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </div>
    </section>

    </div>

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
