import Image from "next/image";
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
const description = "Web design in London from £350. Founder-led WordPress and custom-coded websites for small businesses, trades and ecommerce, with SEO foundations built in.";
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
const hero = getProject("bunyan-london");
const classic = getProject("classic-kitchens-bathrooms-crm");

const plans = websiteEnquiries;

const websiteTypes = [
  { title: "Small business websites", copy: "A clear site for a local business or trade: what you do, where you work, proof of past jobs and an easy way to call or ask for a quote. This is where the five-page website starts.", output: "Up to five pages, from £350" },
  { title: "WordPress websites", copy: "For businesses that want to edit pages, add projects or publish news themselves. We build on WordPress when practical content management matters more than custom features.", output: "Editable site with handover" },
  { title: "Custom-coded websites", copy: "Hand-built sites on a modern stack, deployed on Cloudflare, for businesses that need speed, custom features or a client area. This website is built the same way.", output: "Custom-coded site on Cloudflare" },
  { title: "Ecommerce and catalogue sites", copy: "Product, colour and category browsing built around how customers search and compare, whether the next step is checkout or a quote request.", output: "Catalogue and product journeys" },
  { title: "Website redesign & SEO migration", copy: "Rebuilding an existing site without throwing away its search history. We review valuable pages, keep useful URLs where we can, map redirects and check the new site after launch.", output: "Redirect map and launch checks" },
  { title: "Landing pages for ads", copy: "Single pages built for one campaign or one service, so the visitor lands on exactly what the advert promised.", output: "Campaign landing page" },
];

const included = [
  "Mobile-first, responsive design",
  "Page titles, descriptions and headings for search",
  "Clean, crawlable structure and an XML sitemap",
  "Click-to-call and quote or contact form",
  "Fast loading images and pages",
];

const steps = [
  { title: "Brief and scope", copy: "We talk through your business, the customers you want and the pages you need. You get a written scope and price before any work starts." },
  { title: "Structure and content", copy: "We plan each page's job, the services and areas it covers and what proof to show. You supply photos and details; we can write or tidy the copy." },
  { title: "Design and build", copy: "Desktop and mobile are designed and built together. You review the site on a preview link and send changes." },
  { title: "Launch and handover", copy: "We connect the domain, submit the sitemap to Google, test forms and calls, and hand over access. Support continues on a monthly plan if you want it." },
];

const areas = ["Greenford", "Ealing", "Northwood", "Harrow", "Wembley", "Hillingdon & Uxbridge", "Watford", "Kensington & Notting Hill", "Central London"];

const questions = [
  { question: "How much does a website cost in London?", answer: "Our websites start at £350 for up to five pages, paid once. You can also spread the cost at £40 a month for design and maintenance with small edits, or £120 a month if the site needs regular larger changes and new content. Hosting is not included in the monthly plans. Larger sites, ecommerce, migrations and integrations are quoted after a written scope." },
  { question: "How long does it take to build a website?", answer: "It depends on the number of pages, how quickly content and photos are ready and how many rounds of changes are needed. The scope sets out the stages and what we need from you, so the timetable is agreed before work starts rather than guessed." },
  { question: "Do you build WordPress websites?", answer: "Yes. WordPress suits businesses that want to edit pages and add projects themselves. When speed, custom features or a client area matter more, we build a custom-coded site instead and explain why before you decide." },
  { question: "Will my website be set up for Google?", answer: "Every site gets search foundations: page titles and descriptions, a clear heading structure, crawlable navigation, a sitemap and fast-loading pages. Ranking for competitive searches usually needs ongoing SEO work as well, which is a separate service." },
  { question: "Can you redesign my website without damaging SEO?", answer: "We plan the move to avoid unnecessary losses: valuable pages are reviewed, redirects are mapped where URLs change, and the site is checked before and after launch. Rankings can still move after a major rebuild, so we do not promise that every position stays the same." },
  { question: "Will I own the website?", answer: "Ownership, licences and handover are set out in the project agreement. Our normal approach is to leave you with access to your website, domain, hosting and measurement accounts rather than creating unnecessary dependency on WD Marketing." },
  { question: "Who will I work with?", answer: "You work directly with Wael, the founder, from the first call to launch. There is no account manager passing messages to a separate team." },
];

const emailHref = `mailto:${site.email}?subject=${encodeURIComponent("Website quote — WD Marketing")}&body=${encodeURIComponent("Hello Wael,\n\nMy business: \nCurrent website (if any): \nPages or features I need: \nWhen I would like it live: \n\nName: \nPhone: \n")}`;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className={diagonal ? seo.diagonalArrow : seo.arrow} aria-hidden="true"><ArrowIcon /></span>;
}

export default function WebDesignPage() {
  return (
    <div className={seo.page}>
      <JsonLd data={serviceSchema({ name: "Web Design London", description, pathname: "/services/web-conversion", serviceType: "Web design" })} />
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "Web design London", href: "/services/web-conversion" }]} />

      <section className={seo.hero} aria-labelledby="web-title">
        <div className="container">
          <div className={seo.heroTopline}>
            <span>Web design / London</span>
            <span>Founder-led. Prices agreed before we start.</span>
          </div>
          <div className={seo.heroGrid}>
            <div className={seo.heroCopy}>
              <h1 id="web-title"><span>Web design London.</span>Websites that make it easy to get in touch.</h1>
              <p className={seo.intro}>WD Marketing is a web design company based in Greenford, West London. We design and build websites for small businesses, trades and online shops across London and the UK, on WordPress or custom code, with search foundations built in. Websites start from £350.</p>
              <div className={seo.actions}><a className={seo.primaryButton} href="/contact?service=website" data-cta-position="hero">Get my website quote <Arrow /></a><a className={seo.textLink} href="#web-work">See websites we have built <Arrow diagonal /></a></div>
              <p className={seo.heroNote}>Business sites up to five pages from £350 or monthly plans from £40. <a href="#ecommerce"><u>Planning an online shop?</u></a></p>
            </div>
            {hero ? <div className={seo.heroVisual}>
              <div className={styles.heroImage}><Image src={hero.image} alt={hero.imageAlt} fill priority sizes="(max-width: 760px) calc(100vw - 28px), 560px" /></div>
              <div className={seo.heroCaption}><span>{hero.name}</span><p><Link href={`/work/${hero.slug}`} className={styles.captionLink}>{hero.type}</Link></p></div>
            </div> : null}
          </div>
          <nav className={seo.sectionNav} aria-label="On this page"><a href="#web-work"><span>01</span> Websites we built</a><a href="#web-pricing"><span>02</span> Prices</a><a href="#web-types"><span>03</span> What we build</a><a href="#web-faq"><span>04</span> Questions</a></nav>
        </div>
      </section>

      <section className={seo.section} id="web-work" aria-labelledby="work-title">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="work-title" kicker="Our web design work" title={<>Websites built for<br /><span>real businesses.</span></>} intro="Roofers, stone and worktop specialists, painters, a bathroom renovation company, a restaurant and an online parts shop. Each site is shaped around how its own customers search and decide." /></div>
          <ul className={styles.portfolio}>
            {portfolio.map(project => (
              <li key={project.slug}>
                <Link href={`/work/${project.slug}`} className={styles.card}>
                  <div className={styles.cardImage}><Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 760px) calc(100vw - 28px), (max-width: 1024px) 45vw, 400px" /></div>
                  <p className={styles.cardMeta}>{project.sector} · {project.location}</p>
                  <h3>{project.name}</h3>
                  <p className={styles.cardType}>{project.type}</p>
                  <span className={styles.cardLink}>Read the case study <Arrow /></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.workMore}><Link className={seo.textLink} href="/work">See all our work <Arrow diagonal /></Link></p>
        </div>
      </section>

      <section className={seo.approach} id="web-pricing" aria-labelledby="pricing-title">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="pricing-title" kicker="Web design prices" title={<>Clear website prices.<br /><span>Agreed before we start.</span></>} intro="Pay once for a five-page website, or spread the cost with a monthly plan that keeps the site maintained. Bigger projects get a written quote." /></div>
          <p className={styles.pricingNote}>Need a website that brings in quote requests? See how a London contractor presents its work and gives homeowners a clear way to ask for a price. <Link href="/work/bunyan-london">See the Bunyan London project</Link>.</p>
          <div className={pricing.shell} data-cta-position="pricing"><PricingPlans plans={plans} /></div>
          <p className={styles.pricingNote}>Hosting is not included in the monthly plans. Ecommerce, migrations, integrations and sites over five pages are quoted after a written scope. <Link href="/pricing">See all prices</Link>.</p>
        </div>
      </section>

      <section className={seo.section} id="ecommerce" aria-labelledby="shop-heading">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="shop-heading" kicker="Ecommerce website design" title={<>Planning an <span>online shop?</span></>} intro="Tell me what you sell and how customers choose the right product. I’ll scope the catalogue, checkout and any migration before quoting." /></div>
          <div className={styles.shopExamples}>
            <figure><Image src="/images/projects/exp-auto-parts/exp-auto-parts-ecommerce-desktop.webp" width={1800} height={1200} sizes="(max-width:760px) 100vw, 50vw" alt="EXP Auto Parts shop with a vehicle selector above the product range"/><figcaption>Start with the vehicle to narrow the catalogue.</figcaption></figure>
            <figure><Image src="/images/projects/exp-auto-parts/exp-auto-parts-product-catalogue.webp" width={1800} height={1200} sizes="(max-width:760px) 100vw, 50vw" alt="EXP Auto Parts product view showing part details and vehicle compatibility"/><figcaption>Check the part number and compatibility before ordering.</figcaption></figure>
          </div>
          <div className={seo.actions}><Link className={seo.primaryButton} href="/contact?service=ecommerce">Plan my online shop <Arrow /></Link><Link className={seo.textLink} href="/work/exp-auto-parts">Explore the EXP Auto Parts catalogue <Arrow /></Link></div>
        </div>
      </section>

      <section className={seo.section} id="web-types" aria-labelledby="types-title">
        <div className="container">
          <div className={seo.sharedHeading}><SectionHeading id="types-title" kicker="Website design services" title={<>The right website<br /><span>for how you sell.</span></>} intro="A local trade, a product catalogue and a business that edits its own pages need different builds. We choose the platform and structure around the job." /></div>
          <div className={seo.deliverables}>{websiteTypes.map((item, index) => <article key={item.title}><span className={seo.rowNumber}>0{index + 1}</span><h3>{item.title}</h3><div><p>{item.copy}</p><p className={seo.output}><span>Typical output</span>{item.output}</p></div></article>)}</div>
        </div>
      </section>

      <section className={seo.perspective} aria-labelledby="included-title">
        <div className={`container ${seo.perspectiveGrid}`}>
          <div><p className={seo.eyebrow}>Built in from the start</p><h2 id="included-title">A good-looking site<br /><span>that Google can read.</span></h2></div>
          <div>
            <ul className={styles.included}>{included.map(item => <li key={item}>{item}</li>)}</ul>
            <p>Want more enquiries from the visitors you already get, or ongoing search growth? Those are separate services that work with your new site.</p>
            <div className={styles.links}>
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
            <div className={styles.featureImage}><Image src={classic.image} alt={classic.imageAlt} fill sizes="(max-width: 760px) calc(100vw - 28px), 640px" /></div>
            <div className={seo.featuredCopy}>
              <p className={seo.projectMeta}>Featured project · Kitchens &amp; bathrooms · London</p>
              <h2 id="classic-title" className={styles.featureTitle}>A website with its own lead dashboard.</h2>
              <p className={seo.projectService}>{classic.type}</p>
              <p>For Classic Kitchens &amp; Bathrooms, every enquiry from the website and from their Meta lead ads lands in a private CRM built into the company&apos;s own website. Staff follow up by WhatsApp, phone, SMS or email from one profile, with no CRM subscription.</p>
              <div className={seo.projectLinks}><Link className={seo.textLink} href={`/work/${classic.slug}`}>Read the Classic Kitchens &amp; Bathrooms case study <Arrow /></Link></div>
            </div>
          </article>
        </div>
      </section> : null}

      <section className={seo.scope} aria-labelledby="london-title">
        <div className={`container ${seo.scopeGrid}`}>
          <div><p className={seo.eyebrow}>Web design across London</p><h2 id="london-title">Based in Greenford.<br /><span>Building for all of London.</span></h2></div>
          <div>
            <p>WD Marketing is based in Greenford, West London. Most website work is done remotely, so we build for businesses across London and the wider UK, and can meet in person in West and North-West London when it helps.</p>
            <p>Areas we often work in:</p>
            <ul className={seo.areaList}>{areas.map(area => <li key={area}>{area}</li>)}</ul>
            <p>Sectors we know well:</p>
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
          <div><p className={seo.eyebrow}>Get a website quote</p><h2 id="enquiry-title">Tell us about<br /><span>the website you need.</span></h2><p>Send your business name, your current website if you have one and the pages you need. You will get a written scope and price before any work starts.</p></div>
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
