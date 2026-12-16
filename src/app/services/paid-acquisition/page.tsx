import { LeadReport } from "@/components/portfolio/LeadReport";
import { ProjectStage } from "@/components/portfolio/ProjectStage";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import { getProject } from "@/data/projects";
import { marketingPlans } from "@/data/pricing";
import { site } from "@/data/site";
import { industries } from "@/data/industryLinks";
import seo from "../seo/seo.module.css";
import pricing from "@/components/pricing/pricing.module.css";
import styles from "./paid-acquisition.module.css";

// URL stays /services/paid-acquisition: it is indexed and linked across the site.
// This page targets "google ads agency london" and "ppc agency/management london".
const description = "Google Ads management in London for UK service businesses. £400 a month plus ad spend. Review search terms, landing pages and enquiry tracking with Wael.";
export const metadata = pageMetadata("Google Ads Agency London | PPC Management", description, "/services/paid-acquisition");

const project = getProject("marble-stone-polishing");
const plans = marketingPlans
  .filter(plan => plan.href === "/services/paid-acquisition" || plan.href === "/services/meta-ads")
  .map(plan => plan.href === "/services/paid-acquisition" ? { ...plan, href: "/contact?service=google-ads", cta: "Request a Google Ads review" } : { ...plan, cta: "See Meta Ads" });

const managed = [
  { title: "Search campaign structure", copy: "Campaigns and ad groups split by service and intent, so an emergency repair search and a research search do not share one advert or one budget.", output: "Campaign and ad-group plan" },
  { title: "Keywords and negative keywords", copy: "We choose the searches worth paying for and keep excluding the ones that are not: jobs, DIY, free, wrong services and wrong areas. Search terms are reviewed as the account runs.", output: "Keyword and negative keyword lists" },
  { title: "Adverts and assets", copy: "Responsive search ads, sitelinks, callouts and call assets written around your real offer, prices where you publish them and the areas you cover.", output: "Adverts and assets per ad group" },
  { title: "Landing pages that match the ad", copy: "Each ad group points at the page that answers that search. Where the page is weak, we fix it or build a focused landing page, so the click is not wasted.", output: "Matched landing pages" },
  { title: "Conversion tracking you can trust", copy: "Calls, forms and WhatsApp taps tracked as separate actions through GA4 and Google Tag Manager, with form conversions counted once, after the enquiry is actually delivered.", output: "Tested conversion setup" },
  { title: "Remarketing and Performance Max", copy: "Used when your tracking, creative and budget make them sensible, not as a default replacement for controlled search campaigns.", output: "Clear role for each campaign type" },
];

const steps = [
  { title: "Account and economics review", copy: "We look at your current account or plan a new one, check the tracking, and agree what a qualified enquiry is worth to you." },
  { title: "Structure and build", copy: "Map services and searches to campaigns, adverts, landing pages and exclusions. Fix the tracking before any money is spent." },
  { title: "Launch and verify", copy: "Test form submissions and call tracking separately, then check for duplicates and missed events before increasing spend." },
  { title: "Manage and improve", copy: "Review search terms, costs and lead quality, cut wasted spend and move budget towards what brings real enquiries." },
];

const questions = [
  { question: "Who owns my Google Ads account?", answer: "Keep your business as the account administrator and pay Google directly. Invite me with appropriate access when we agree the scope. You never need to share a password." },
  { question: "How do you assess call quality?", answer: "A tap indicates interest. To assess quality, we compare confirmed calls with your team’s notes on the job, postcode and whether you offered a quote." },
  { question: "Does management cover a new website or CRM?", answer: "Search terms, adverts, campaign settings and conversion checks are part of management. A new page, a website build or a CRM integration gets a separate written scope." },
  { question: "How much does Google Ads management cost?", answer: "Google Ads management is £400 a month. Your ad spend is separate and paid directly to Google, so you can see exactly what the clicks cost. The scope is agreed in writing before we start." },
  { question: "What advertising budget do I need?", answer: "There is no responsible universal figure. We look at search demand, likely click costs, the areas you cover, your margins and how many jobs you can take before recommending a starting range." },
  { question: "Do you guarantee a number of leads?", answer: "No. We control the campaign work, targeting, adverts, landing pages and tracking. Demand, competition, Google's auction and your follow-up remain variable, so we report what happens rather than promise a number." },
  { question: "Can you take over an existing Google Ads account?", answer: "Yes. We review access, conversion tracking, campaign structure, search terms, settings, change history and landing pages before deciding what to keep, repair or rebuild." },
  { question: "Is Google Ads or SEO better for my business?", answer: "They do different jobs. Google Ads can bring enquiries within days but stops when the budget stops. SEO takes longer to build but keeps working. Many service businesses use ads while their organic visibility grows." },
  { question: "Do you also run Facebook and Instagram ads?", answer: "Yes, as a separate service from £350 a month. Meta lead ads often suit visual work such as kitchens, worktops and renovations, while Google Ads catches people already searching." },
  { question: "How do you report performance?", answer: "Reporting follows the goal agreed at the start: spend, search quality, calls, forms and qualified enquiries, plus sales outcomes where your CRM makes them available. A click or a call tap is not reported as a lead." },
];

const emailHref = `mailto:${site.email}?subject=${encodeURIComponent("Google Ads enquiry — WD Marketing")}&body=${encodeURIComponent("Hello Wael,\n\nMy business and website: \nServices I want more enquiries for: \nAreas I cover: \nDo I already run Google Ads? \n\nName: \nPhone: \n")}`;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className={diagonal ? seo.diagonalArrow : seo.arrow} aria-hidden="true"><ArrowIcon /></span>;
}

export default function GoogleAdsPage() {
  return (
    <div className={seo.page}>
      <JsonLd data={serviceSchema({ name: "Google Ads & PPC Management London", description, pathname: "/services/paid-acquisition", serviceType: "Pay-per-click advertising management" })} />
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "Google Ads & PPC", href: "/services/paid-acquisition" }]} />

      <section className={seo.hero} aria-labelledby="ppc-title">
        <div className="container">
          <div className={seo.heroTopline}>
            <span>Google Ads / PPC management / London</span>
            <span>Search campaigns for UK service businesses</span>
          </div>
          <div className={seo.heroGrid}>
            <div className={seo.heroCopy}>
              <h1 id="ppc-title">Google Ads management for London service businesses</h1>
              <p className={seo.intro}>Which searches bring in jobs worth quoting? I’ll review what you pay for, where people land and how calls and forms are counted. You work directly with Wael.</p>
              <div className={seo.actions} data-cta-position="hero"><Link className={seo.primaryButton} href="/contact?service=google-ads">Request a Google Ads review <Arrow /></Link><a className={seo.textLink} href="#ppc-managed">What we manage <Arrow diagonal /></a></div>
              <p className={seo.heroNote}>{marketingPlans[0].price} per month for management. You pay Google separately for ad spend.</p>
            </div>
            {project ? <div className={seo.heroVisual}>
              <div className={styles.heroImage}><ProjectStage slug="marble-stone-polishing" priority/></div>
              <div className={seo.heroCaption}><span>{project.name}</span><p><Link href={`/work/${project.slug}`} className={styles.captionLink}>Google Ads landing pages and conversion tracking</Link></p></div>
            </div> : null}
          </div>
          <div className={styles.campaignLinks} data-cta-position="service">
            <Link className={seo.textLink} href="/contact?service=google-ads&campaign=existing">I already run Google Ads <Arrow /></Link>
            <Link className={seo.textLink} href="/contact?service=google-ads&campaign=new">I’m planning my first campaign <Arrow /></Link>
          </div>
          <nav className={seo.sectionNav} aria-label="On this page"><a href="#ppc-managed"><span>01</span> What we manage</a><a href="#ppc-pricing"><span>02</span> Price</a><a href="#ppc-proof"><span>03</span> Our work</a><a href="#ppc-faq"><span>04</span> Questions</a></nav>
        </div>
      </section>

      <section className={seo.section} id="ppc-managed" aria-labelledby="managed-title">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="managed-title" kicker="Google Ads management" title={<>What we manage<br /><span>in your account.</span></>} intro="Most wasted Google Ads budget comes from broad searches, weak landing pages and tracking that counts the wrong things. Each part below closes one of those leaks." /></div>
          <div className={seo.deliverables}>{managed.map((item, index) => <article key={item.title}><span className={seo.rowNumber}>0{index + 1}</span><h3>{item.title}</h3><div><p>{item.copy}</p><p className={seo.output}><span>Output</span>{item.output}</p></div></article>)}</div>
        </div>
      </section>

      <section className={seo.approach} id="ppc-pricing" aria-labelledby="pricing-title">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="pricing-title" kicker="PPC management price" title={<>One fixed monthly fee.<br /><span>Your ad spend stays yours.</span></>} intro="You pay Google directly for the clicks and WD Marketing a fixed fee for the management, so there is no hidden mark-up on your budget." /></div>
          <div className={pricing.shell} data-cta-position="pricing"><PricingPlans plans={plans} /></div>
          <p className={styles.pricingNote}>Prices exclude ad spend, which you pay directly to Google or Meta. Landing pages and website changes are quoted separately if needed. <Link href="/pricing">See all prices</Link>.</p>
        </div>
      </section>

      {project ? <section className={seo.section} id="ppc-proof" aria-labelledby="proof-title">
        <div className="container">
          <article className={seo.featuredProject}>
            <div className={styles.featureImage}><Image src={project.gallery[1]?.src ?? project.image} alt={project.gallery[1]?.alt ?? project.imageAlt} fill sizes="(max-width: 760px) calc(100vw - 28px), 640px" /></div>
            <div className={seo.featuredCopy}>
              <p className={seo.projectMeta}>Google Ads setup · Stone restoration · London</p>
              <h2 id="proof-title" className={styles.featureTitle}>When does an enquiry count?</h2>
              <p className={seo.projectService}>{project.name}</p>
              <p>For this London stone restoration company, the tracking setup uses a server confirmation and a unique transaction ID to distinguish a saved enquiry from another click on the button. Phone, WhatsApp and email taps are tracked as separate actions, and the ad landing pages match the campaign&apos;s ad groups.</p>
              <p className={styles.small}>A homeowner asking for a repair can submit a request once. Tapping a contact link alone does not count as a completed form.</p>
              <div className={seo.projectLinks}><Link className={seo.textLink} href={`/work/${project.slug}`}>Read the {project.name} case study <Arrow /></Link></div>
            </div>
          </article>
          <aside className={seo.projectNote} aria-labelledby="review-example">
            <h3 id="review-example">Three checks before increasing spend</h3>
            <div>
              <p><strong>Search intent.</strong> For example, a kitchen fitter wants local installation enquiries. Job vacancies and DIY instructions can eat into the same budget.</p>
              <p><strong>Landing page.</strong> Does an installation ad lead to fitted kitchens, examples of local work and a way to ask for a quote?</p>
              <p><strong>Measurement.</strong> Does an incomplete form count as a lead? I check what happens when the site rejects a submission.</p>
              <p>I can review public pages from your URL. Search terms and conversion settings need account access later. Keep passwords out of the brief.</p>
              <Link className={styles.inlineLink} href="/services/meta-ads">Explore Facebook and Instagram ads</Link>
            </div>
          </aside>
        </div>
      </section> : null}

      <LeadReport/>

      <section className={seo.approach} aria-labelledby="process-title">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="process-title" kicker="How PPC management works" title={<>Fix the tracking first.<br /><span>Then spend.</span></>} intro="Four stages, with the conversion setup tested before the budget goes live." /></div>
          <ol className={seo.steps}>{steps.map((step, index) => <li key={step.title}><span className={seo.stepNumber}>0{index + 1}</span><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol>
        </div>
      </section>

      <section className={seo.perspective} aria-labelledby="landing-title">
        <div className={`container ${seo.perspectiveGrid}`}>
          <div><p className={seo.eyebrow}>The click is only half the job</p><h2 id="landing-title">A good advert sent<br /><span>to a weak page wastes money.</span></h2></div>
          <div>
            <p>If the landing page does not answer the search, load quickly on a phone and make calling easy, better ads only buy more bounces. We check the page before scaling the budget.</p>
            <div className={styles.links}>
              <Link className={seo.textLink} href="/insights/google-ads-vs-meta-ads-uk">Compare Google and Meta Ads <Arrow diagonal /></Link>
              <Link className={seo.textLink} href="/services/web-conversion">Web design in London <Arrow diagonal /></Link>
              <Link className={seo.textLink} href="/services/conversion-rate-optimisation">Conversion rate optimisation <Arrow diagonal /></Link>
              <Link className={seo.textLink} href="/insights/landing-page-before-more-ad-spend">Fix the landing page before buying more clicks <Arrow diagonal /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={seo.scope} aria-labelledby="who-title">
        <div className={`container ${seo.scopeGrid}`}>
          <div><p className={seo.eyebrow}>PPC for London businesses</p><h2 id="who-title">Built for businesses<br /><span>that sell by enquiry.</span></h2></div>
          <div>
            <p>Google Ads works best for businesses whose customers search when they need the job done: trades, home services, installers and specialist suppliers. We manage campaigns for businesses across London and the wider UK from our base in Greenford, West London.</p>
            <p>Sectors we know well:</p>
            <ul className={seo.areaList}>{industries.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
          </div>
        </div>
      </section>

      <section className={seo.section} id="ppc-faq" aria-labelledby="faq-title">
        <div className={`container ${seo.faqGrid}`}>
          <div><p className={seo.eyebrow}>Google Ads questions</p><h2 id="faq-title">Before you<br /><span>spend a pound.</span></h2></div>
          <div className={seo.faqList}>{questions.map(({ question, answer }) => <details key={question}><summary>{question}<span className={seo.disclosureIcon} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className={seo.enquiry} id="ppc-enquiry" data-cta-position="closing" aria-labelledby="enquiry-title">
        <div className={`container ${seo.enquiryGrid}`}>
          <div><p className={seo.eyebrow}>Get a Google Ads review</p><h2 id="enquiry-title">Tell us what you sell<br /><span>and where.</span></h2><p>Send your website, the services you want more enquiries for and the areas you cover. If you already run Google Ads, say so and we will start with what is in the account.</p></div>
          <div className={seo.enquiryAction}>
            <Link className={seo.primaryButton} href="/contact?service=google-ads">Request a Google Ads review <Arrow /></Link>
            <a className={seo.emailLink} href={emailHref}>Or email {site.email}</a>
            <a className={seo.emailLink} href={`tel:${site.phone.e164}`}>Call {site.phone.display}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
