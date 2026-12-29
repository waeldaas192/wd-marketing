import { ServiceLead } from "@/components/portfolio/ServiceLead";
import { ProjectStage } from "@/components/portfolio/ProjectStage";
import { studio } from "@/data/studio";
import ui from "@/components/portfolio/ServiceLead.module.css";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import { getProject, type Project } from "@/data/projects";
import { websiteEnquiries } from "@/data/pricing";
import { site } from "@/data/site";
import { industries } from "@/data/industryLinks";
import seo from "../seo/seo.module.css";
import styles from "./web-design.module.css";
import pricing from "@/components/pricing/pricing.module.css";

// URL stays /services/web-conversion: it is indexed and linked across the site.
// This page targets "web design london"; conversion work has its own page.
const description = "London web design agency for small businesses and trades. See real projects, compare WordPress and custom builds, and get up to five pages from £350.";
export const metadata = pageMetadata("Web Design London | Websites from £350", description, "/services/web-conversion");

// Real projects only, each with its own case study on this site.
const portfolioSlugs = [
  "stone-pro-worktops",
  "sma-marble",
  "mb-legacy-roofing",
  "exp-auto-parts",
  "london-marble-stone",
  "marble-stone-polishing",
  "prestige-painters",
  "naranj-glasgow",
  "tim-paints-tiles",
] as const;
const portfolio = portfolioSlugs.map(slug => getProject(slug)).filter((project): project is Project => Boolean(project));
const featured = ["bunyan-london", "london-marble-stone", "marble-stone-polishing"] as const;
const classic = getProject("classic-kitchens-bathrooms-crm");

const plans = websiteEnquiries;

const websiteTypes = [
  { title: "Small business websites", copy: "If you run a decorating business, show a finished hallway, list the areas you cover and explain how to send photos for an estimate. A customer can check all three before calling.", output: "Up to five pages, from £350" },
  { title: "WordPress websites", copy: "If you photograph every project and want to publish it yourself, WordPress lets you add the photos, location and job details using the same layout each time.", output: "Editable site with handover" },
  { title: "Custom-coded websites", copy: "For a worktop supplier, a colour name alone tells a customer very little. A custom catalogue can narrow the range by material, finish and supplier before a customer requests a quote.", output: "Custom-coded site on Cloudflare" },
  { title: "Ecommerce and catalogue sites", copy: "Product, colour and category browsing built around how customers search and compare, whether the next step is checkout or a quote request.", output: "Catalogue and product journeys" },
  { title: "Website redesign & SEO migration", copy: "Before changing the design, we check which pages bring people in from Google. We keep useful URLs, map redirects for pages that move and test the enquiry routes after launch.", output: "Redirect map and launch checks" },
  { title: "Landing pages for ads", copy: "A roof repair advert can lead straight to examples of similar repairs, the areas covered and a survey request. The visitor can make a decision without searching the rest of the site.", output: "Campaign landing page" },
];

const included = [
  "Mobile-first, responsive design",
  "Page titles, descriptions and headings for search",
  "Clean, crawlable structure and an XML sitemap",
  "Click-to-call and quote or contact form",
  "Fast loading images and pages",
];

const steps = [
  { title: "Brief and scope", copy: "Send me a link to your existing site or a few examples of jobs you want more of. I’ll map the essential pages and send a written price." },
  { title: "Structure and content", copy: "Choose two or three jobs you can show. I’ll place the brief, photos and finished work beside the relevant service, with a clear way to enquire." },
  { title: "Design and build", copy: "Desktop and mobile are designed and built together. You review the site on a preview link and send changes." },
  { title: "Launch and handover", copy: "We connect the domain, submit the sitemap to Google, test forms and calls, and hand over access. Support continues on a monthly plan if you want it." },
];

const areas = ["Greenford", "Ealing", "Northwood", "Harrow", "Wembley", "Hillingdon & Uxbridge", "Watford", "Kensington & Notting Hill", "Wandsworth", "Central London"];

const questions = [
  { question: "How much does a website cost in London?", answer: "Our websites start at £350 for up to five pages, paid once. For ongoing support, Website Care covers design, maintenance and small edits at £40 a month (£480 over 12 months). Website Growth includes larger changes and new content at £120 a month (£1,440 over 12 months). Hosting is not included in the monthly plans. Larger sites, ecommerce, migrations and integrations are quoted after a written scope." },
  { question: "How long does it take to build a website?", answer: "It depends on the number of pages, how quickly content and photos are ready and how many rounds of changes are needed. The scope sets out the stages and what we need from you, so we agree a timetable before work starts." },
  { question: "Do you build WordPress websites?", answer: "Yes. WordPress suits businesses that want to edit pages and add projects themselves. When speed, custom features or a client area matter more, we build a custom-coded site instead and explain why before you decide." },
  { question: "Will my website be set up for Google?", answer: "We give each page a title, description and clear headings, and set up crawlable navigation and a sitemap. Ranking for competitive searches usually needs ongoing SEO work as well, which is a separate service." },
  { question: "Can you redesign my website without damaging SEO?", answer: "We review valuable pages, map redirects where URLs change and check the site before and after launch. Rankings can still move after a major rebuild, so we do not promise that every position stays the same." },
  { question: "Will I own the website?", answer: "The project agreement sets out ownership, licences and handover. We normally give you access to the website, domain, hosting and measurement accounts." },
  { question: "Who will I work with?", answer: "You work directly with Wael, the founder, from the first call to launch. You can discuss design decisions with the person building your site." },
];

const emailHref = `mailto:${site.email}?subject=${encodeURIComponent("Website quote — WD Marketing")}&body=${encodeURIComponent("Hello Wael,\n\nMy business: \nCurrent website (if any): \nPages or features I need: \nWhen I would like it live: \n\nName: \nPhone: \n")}`;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className={diagonal ? seo.diagonalArrow : seo.arrow} aria-hidden="true"><ArrowIcon /></span>;
}

export default function WebDesignPage() {
  return (
    <div className={seo.page+" "+seo.designPage}>
      <JsonLd data={serviceSchema({ name: "Web Design London", description, pathname: "/services/web-conversion", serviceType: "Web design" })} />
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "Web design London", href: "/services/web-conversion" }]} />

      <ServiceLead/>
      <div className="container">
        <nav className={ui.belt} aria-label="On this page">
          <a href="#web-work"><span>01</span> Selected work</a><a href="#web-pricing"><span>02</span> Website prices</a>
          <a href="#ecommerce"><span>03</span> Online shops</a><a href="#web-types"><span>04</span> Build options</a>
          <a href="#web-faq"><span>05</span> Questions</a>
        </nav>
      </div>
      <section className={seo.section} id="web-work" aria-labelledby="work-title">
        <div className="container">
          <div className={seo.sharedHeading}>
            <SectionHeading id="work-title" kicker="Selected websites" title={<>What does your customer<br/><span>need to see first?</span></>} intro="A homeowner choosing a builder wants to see a similar job. Someone searching for stone repairs wants to see what can be restored. Here’s how those decisions shaped three London websites."/>
          </div>
          <div className={ui.featureList}>
            {featured.map(slug => <article key={slug}>
              <Link href={"/work/"+slug} className={ui.preview} aria-label={"View "+studio[slug].title}><ProjectStage slug={slug}/></Link>
              <div className={ui.featureBody}>
                <p className={ui.tag}>{studio[slug].label}</p>
                <h3>{studio[slug].question}</h3>
                <p>{studio[slug].answer}</p>
                <Link href={"/work/"+slug} className={ui.jump}>{studio[slug].title}<ArrowIcon direction="up-right"/></Link>
              </div>
            </article>)}
          </div>
          <p className={styles.pricingNote}>
            See how the <Link href="/work/km-capital-roofing">K&amp;A Capital Roofing website redesign</Link> helps London homeowners find the right roofing service and request a survey.
          </p>
          <details className={ui.extra}><summary>More websites and catalogues</summary>
            <nav aria-label="Other website projects">
              {portfolio.filter(item=>!featured.some(slug=>slug===item.slug)).map(item=><Link className={ui.read} href={"/work/"+item.slug} key={item.slug}>{item.name}</Link>)}
              <Link className={ui.read} href="/work">All projects</Link>
            </nav>
          </details>
        </div>
      </section>

      <section className={seo.approach} id="web-pricing" aria-labelledby="pricing-title">
        <div className="container">
          <div className={seo.sharedHeading}>
            <SectionHeading id="pricing-title" kicker="Web design prices" title={<>One payment or<br /><span>ongoing support?</span></>} intro="A builder’s £350 website could include a homepage, services, recent projects, areas covered and a quote request page. If you need regular edits after launch, compare the monthly plans below." />
            <p className={styles.pricingNote}><Link href="/insights/website-cost-uk">Compare first-year website costs</Link> for a one-off build and both monthly plans.</p>
          </div>
          <div className={pricing.shell} data-cta-position="pricing"><PricingPlans plans={plans} /></div>
          <p className={styles.pricingNote}>Hosting is not included in the monthly plans. Ecommerce, migrations, integrations and sites over five pages are quoted after a written scope. <Link href="/pricing">See all prices</Link> or <Link href="/website-cost-calculator">compare two website quotes</Link>.</p>
        </div>
      </section>

      <section className={seo.section} id="ecommerce" aria-labelledby="shop-heading">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="shop-heading" kicker="Ecommerce website design" title={<>Planning an <span>online shop?</span></>} intro="Tell me what you sell and how customers choose the right product. I’ll scope the catalogue, checkout and any migration before quoting." /></div>
          <div className={ui.featureList}>
            <article>
              <Link href="/services/ecommerce-web-design" className={ui.preview}><ProjectStage slug="exp-auto-parts"/></Link>
              <div className={ui.featureBody}><p className={ui.tag}>EXP Auto Parts</p><h3>Start with the car. Then find the part.</h3>
              <p>Some buyers know the part number. Others only know the vehicle model and year. We designed the <Link className={ui.read} href="/work/exp-auto-parts">EXP Auto Parts catalogue</Link> around both ways of searching.</p>
              <Link className={ui.read} href="/services/ecommerce-web-design">Explore ecommerce website design</Link>
              <div className={seo.actions}><Link className={seo.primaryButton} href="/contact?service=ecommerce">Plan my online shop <Arrow /></Link></div></div>
            </article>
          </div>
        </div>
      </section>

      <section className={seo.section} id="web-types" aria-labelledby="types-title">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="types-title" kicker="Website design services" title={<>The right website<br /><span>for how you sell.</span></>} intro="Who will update the site, and what does a customer need to do before getting in touch? Those two answers help us choose between WordPress, a custom build and a redesign of your current site." /></div>
          <nav className={ui.divider} aria-label="Build decisions"><Link className={ui.read} href="/insights/wordpress-vs-custom-coded-websites">Should I choose WordPress or a custom build?</Link><Link className={ui.read} href="/services/technical-seo-london">Check the SEO risks of a redesign</Link></nav>
          <div className={seo.deliverables}>{websiteTypes.map((item, index) => <article key={item.title}><span className={seo.rowNumber}>0{index + 1}</span><h3>{item.title}</h3><div><p>{item.copy}</p><p className={seo.output}><span>Typical output</span>{item.output}</p></div></article>)}</div>
        </div>
      </section>

      <section className={seo.perspective} aria-labelledby="included-title">
        <div className={`container ${seo.perspectiveGrid}`}>
          <div><p className={seo.eyebrow}>Web design and SEO</p><h2 id="included-title">What’s included<br /><span>at launch?</span></h2></div>
          <div>
            <ul className={styles.included}>{included.map(item => <li key={item}>{item}</li>)}</ul>
            <p>If your current website already brings in enquiries, tell us which pages lead to calls or quotes. We can check what to keep before changing the design. Conversion reviews and ongoing SEO are quoted separately.</p>
            <div className={styles.links}>
              <Link className={seo.textLink} href="/work/mb-legacy-roofing">See the MB Legacy Roofing site migration <Arrow diagonal /></Link>
              <Link className={seo.textLink} href="/services/seo">SEO services in London <Arrow diagonal /></Link>
              <Link className={seo.textLink} href="/services/conversion-rate-optimisation">Conversion rate optimisation <Arrow diagonal /></Link>
              <Link className={seo.textLink} href="/insights/landing-page-before-more-ad-spend">Fix the landing page before buying more clicks <Arrow diagonal /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={seo.approach} aria-labelledby="process-title">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="process-title" kicker="How a website project runs" title={<>From first call<br /><span>to live website.</span></>} intro="Four stages, a written scope at the start and a preview link before anything goes live." /></div>
          <ol className={seo.steps}>{steps.map((step, index) => <li key={step.title}><span className={seo.stepNumber}>0{index + 1}</span><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol>
        </div>
      </section>

      {classic ? <section className={seo.section} aria-labelledby="classic-title">
        <div className="container">
          <article className={seo.featuredProject}>
            <div className={ui.preview}><ProjectStage slug="classic-kitchens-bathrooms-crm"/></div>
            <div className={seo.featuredCopy}>
              <p className={seo.projectMeta}>Featured project · Kitchens &amp; bathrooms · London</p>
              <h2 id="classic-title" className={styles.featureTitle}>A website with its own lead dashboard.</h2>
              <p className={seo.projectService}>{classic.type}</p>
              <p>For Classic Kitchens &amp; Bathrooms, every enquiry from the website and from their Meta lead ads lands in a private CRM built into the company&apos;s own website. The team can check the last conversation and see which enquiries need a quote. The preview uses demonstration data.</p>
              <div className={seo.projectLinks}><Link className={seo.textLink} href={`/work/${classic.slug}`}>Read the Classic Kitchens &amp; Bathrooms case study <Arrow /></Link></div>
            </div>
          </article>
        </div>
      </section> : null}

      <section className={seo.scope} aria-labelledby="london-title">
        <div className={`container ${seo.scopeGrid}`}>
          <div><p className={seo.eyebrow}>Web design across London</p><h2 id="london-title">Based in Greenford.<br /><span>Building for all of London.</span></h2></div>
          <div>
            <p>WD Marketing is a web design agency based in Greenford, West London. We can meet in person in West and North West London. Elsewhere in the UK, we review the site together remotely.</p>
            <p>For <Link className={styles.captionLink} href="/work/stone-pro-worktops">Stone Pro Worktops in Hayes</Link>, we built a colour library that lets homeowners filter by material and supplier, then ask for a quote on a particular finish.</p>
            <p>Areas we cover</p>
            <ul className={seo.areaList}>{areas.map(area => <li key={area}>{area}</li>)}</ul>
            <p>Sectors we work with</p>
            <ul className={seo.areaList}>{industries.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
          </div>
        </div>
      </section>

      <section className={seo.section} id="web-faq" aria-labelledby="faq-title">
        <div className={`container ${seo.faqGrid}`}>
          <div><p className={seo.eyebrow}>Web design questions</p><h2 id="faq-title">Before you<br /><span>get a quote.</span></h2></div>
          <div className={seo.faqList}>{questions.map(({ question, answer }) => <details key={question}><summary>{question}<span className={seo.disclosureIcon} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className={seo.enquiry} id="web-enquiry" data-cta-position="closing" aria-labelledby="enquiry-title">
        <div className={`container ${seo.enquiryGrid}`}>
          <div><p className={seo.eyebrow}>Get a website quote</p><h2 id="enquiry-title">Tell us about<br /><span>the website you need.</span></h2><p>Send your current website if you have one, a job you’d like more of and how customers should get in touch. I’ll suggest the pages you need and confirm the scope and price in writing.</p></div>
          <div className={seo.enquiryAction}>
            <Link className={seo.primaryButton} href="/contact?service=website">Get my website quote <Arrow /></Link>
            <a className={seo.emailLink} href={emailHref}>Or email {site.email}</a>
            <a className={seo.emailLink} href={`tel:${site.phone.e164}`}>Call {site.phone.display}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
