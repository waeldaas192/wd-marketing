import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import { ArrowIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";
import { SeoImageSlot } from "@/components/seo/SeoImageSlot";
import { SeoGrowthMotion } from "@/components/seo/SeoGrowthMotion";
import { seoImages } from "@/data/seoImages";
import { site } from "@/data/site";
import { industries } from "@/data/industryLinks";
import styles from "./seo.module.css";

const description = "SEO agency in West London, based in Greenford. We improve service pages, fix technical issues and track which searches lead to quote requests.";
export const metadata = pageMetadata("SEO Agency London | SEO Services in West London", description, "/services/seo");

const deliverables = [
  { title: "Search priorities tied to your services", copy: "We review relevant searches, competitors and your existing pages against the work you want to win. The plan shows what to improve, what to create and where another page would simply repeat one you already have.", output: "Keyword-to-page plan" },
  { title: "Technical fixes in a clear order", copy: "We investigate how important pages are discovered and indexed, alongside problems that affect the visitor experience. Each priority has evidence, an implementation owner and a way to check the change.", output: "Prioritised technical action list" },
  { title: "Pages that answer buying questions", copy: "Your service pages should explain who you help, what is included and why someone should trust you. We bring content, design and development together around a clear next step.", output: "Page content, structure and internal links" },
  { title: "Local visibility that reflects your business", copy: "For eligible local businesses, we review Google Business Profile information alongside your service coverage and website content. The work reflects where you actually operate and what you genuinely offer.", output: "Local search priorities" },
  { title: "Reporting that helps you decide", copy: "We review search visibility and landing-page behaviour alongside valid enquiries. Where suitable tracking and sales information are available, we also examine lead quality and use it to choose the next priority.", output: "Progress review and next actions" },
];
const areas = ["Greenford", "Northwood", "Harrow", "Wembley", "Ealing", "Hillingdon & Uxbridge", "Watford", "Kensington & Notting Hill", "Central London"];
const steps = [
  { title: "Understand the business", copy: "Agree which services, customers and locations matter most. Review your website and available measurement so the starting point is clear." },
  { title: "Pick a page to improve", copy: "Compare the searches reaching each page with the work you want. Check why people might leave before requesting a quote." },
  { title: "Make the agreed changes", copy: "Confirm what WD Marketing will deliver and what needs your team. Agree content, design, development and approval responsibilities before implementation." },
  { title: "Review the enquiries", copy: "Compare clicks and enquiries with the starting figures. If you can share which jobs reached quotation, we use that feedback to choose the next page." },
];
const questions = [
  { question: "Do I need a separate page for every area of West London?", answer: "A service page can cover several areas when the work and the customer’s questions are the same. We consider a dedicated area page when there is something specific to show, such as a local installation, a different fitting radius or a delivery restriction. We check which pages already appear for those searches first." },
  { question: "Who will work on my SEO?", answer: "Wael Daas leads the review from Greenford. We agree which changes WD Marketing will make, what needs your approval and which tasks belong with your developer." },
  { question: "How long will it take to see results?", answer: "There is no single reliable timetable for every website. Your starting point, competition, scope and speed of implementation all matter. We establish a baseline and review progress at agreed intervals. Delivery milestones can be scheduled; rankings and revenue cannot be guaranteed by a date." },
  { question: "What is included in your SEO service?", answer: "Your proposal defines the work. It may include research, technical investigation, page content, implementation, local visibility and reporting. We specify what WD Marketing will deliver and what needs input from your team." },
  { question: "Do I need a new website?", answer: "Not automatically. We first review whether your current site can support the agreed work. If a template, platform or user journey creates a material limitation, we explain the issue and options before recommending a rebuild." },
  { question: "Can you work with our existing developer?", answer: "Yes, the work can be scoped around your existing development team. We agree responsibilities, technical recommendations, approval points and validation at the start, so each task has a clear owner." },
  { question: "How do you measure success?", answer: "We agree measures around your objective: relevant search visibility, useful landing-page visits and valid enquiries. Where your tracking and sales process support it, we connect this with qualified opportunities. A button click alone is not a confirmed lead." },
  { question: "Can you guarantee first place on Google?", answer: "No. Search positions are not under an agency’s control. We can define the work, explain the rationale and measure progress, but we do not promise a particular ranking or number of leads." },
];
const emailHref = `mailto:${site.email}?subject=${encodeURIComponent("SEO project enquiry — WD Marketing")}&body=${encodeURIComponent("Hello Wael,\n\nMy website: \nThe service or products I want to grow: \nMy target locations: \nWhat I would like SEO to achieve: \n\nName: \nCompany: \n")}`;
function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className={diagonal ? styles.diagonalArrow : styles.arrow} aria-hidden="true"><ArrowIcon /></span>;
}

export default function SeoPage() {
  return (
    <div className={`${styles.page} ${styles.designPage}`}>
      <JsonLd data={serviceSchema({ name: "SEO & Organic Growth", description, pathname: "/services/seo", serviceType: "SEO & Organic Growth" })} />
      <Breadcrumbs items={[{label:"Services",href:"/services"},{label:"SEO services",href:"/services/seo"}]} />
      <section className={styles.hero} id="seo-content" aria-labelledby="seo-title">
        <div className="container">
          <div className={styles.heroTopline}>
            <span>SEO / Organic growth</span>
            <span>Search strategy. Website delivery.</span>
          </div>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="seo-title"><span>SEO agency London.</span>Built around the work you want to win.</h1>
              <p className={styles.intro}>Our West London SEO agency is based in Greenford. We find the searches that matter to your business, improve the pages customers land on and work with you to identify which enquiries turn into quotes.</p>
              <div className={styles.actions}>
                <Link className={styles.primaryButton} href="/contact?service=seo" data-cta-position="hero">Request an SEO review <Arrow /></Link>
                <a className={styles.textLink} href="#seo-work">See our Hayes project <Arrow diagonal /></a>
              </div>
              <p className={styles.heroNote}>Tell us which service you want to grow and where you offer it.</p>
            </div>
            <div className={styles.heroVisual}>
              <SeoImageSlot asset={seoImages.hero} number="01" priority />
              <div className={styles.heroCaption}><span>Start with the business.</span><p>The services you want to sell.<br />The people you want to reach.</p></div>
            </div>
          </div>
          <nav className={`${styles.sectionNav} ${styles.agencyNav}`} aria-label="On this page">
            <a href="#seo-work"><span>01</span> Selected work</a>
            <a href="#seo-deliverables"><span>02</span> SEO services</a>
            <a href="#seo-london"><span>03</span> West London</a>
            <a href="#seo-approach"><span>04</span> Our approach</a>
            <a href="#seo-faq"><span>05</span> Your questions</a>
          </nav>
        </div>
      </section>

      <section className={styles.section} id="seo-work" aria-labelledby="work-title">
        <div className="container">
          <div className={styles.sharedHeading}>
            <SectionHeading id="work-title" kicker="Selected work" title={<>From a colour search<br /><span>to a fitted quote.</span></>} intro="A homeowner choosing a worktop needs to compare finishes. Someone with measurements wants to know who can supply and fit it. We built a route for each at Stone Pro Worktops." />
          </div>
          <article className={styles.featuredProject} data-reveal="project">
            <SeoImageSlot asset={seoImages.stonePro} number="02" />
            <div className={styles.featuredCopy}>
              <p className={styles.projectMeta}>Hayes · West London</p>
              <h3>Stone Pro Worktops</h3>
              <p className={styles.projectService}>Catalogue structure · SEO · Quote requests</p>
              <p>We brought ten supplier catalogues into one colour library. Customers can filter finishes and request samples. We focused search work on material pages, installation services and the Hayes page, where buyers can request a fitted price.</p>
              <p>We kept similar colour variants available to browse while limiting which ones appeared in the search index.</p>
              <div className={styles.projectLinks}>
                <Link className={styles.textLink} href="/work/stone-pro-worktops">Read the Stone Pro case study <Arrow /></Link>
              </div>
            </div>
          </article>
          <div className={`${styles.projectPair} ${styles.agencyProjects}`} data-reveal="projects">
            <article><SeoImageSlot asset={seoImages.naranj} number="03" /><div className={styles.projectCopy}><p className={styles.projectMeta}>Glasgow · Hospitality</p><h3>Naranj Restaurant</h3><p className={styles.projectService}>Website Design &amp; Local SEO</p><p>We built the site around searches for halal and Middle Eastern dining in Glasgow, linking the menu, directions and reservation request.</p><div className={styles.projectLinks}><Link className={styles.textLink} href="/work/naranj-glasgow">Read the Naranj Restaurant case study <Arrow /></Link><a className={styles.textLink} href="https://naranj.co.uk/" target="_blank" rel="noopener noreferrer" aria-label="Visit Naranj Restaurant website (opens in a new tab)">Visit the website <Arrow diagonal /></a></div></div></article>
            <article><SeoImageSlot asset={seoImages.marble} number="04" /><div className={styles.projectCopy}><p className={styles.projectMeta}>London · Stone restoration</p><h3>London Marble Stone</h3><p className={styles.projectService}>Website Development &amp; SEO</p><p>We built the website and carried out SEO work for this London marble restoration and stone polishing business. Visitors can call, contact the team on WhatsApp or request a quote.</p><div className={styles.projectLinks}><Link className={styles.textLink} href="/work/london-marble-stone">Read the London Marble Stone case study <Arrow /></Link><a className={styles.textLink} href="https://londonmarblestone.co.uk/" target="_blank" rel="noopener noreferrer" aria-label="Visit London Marble Stone website (opens in a new tab)">Visit the website <Arrow diagonal /></a></div></div></article>
            <article><SeoImageSlot asset={seoImages.exp} number="05" /><div className={styles.projectCopy}><p className={styles.projectMeta}>United Kingdom · Automotive ecommerce</p><h3>EXP Auto Parts</h3><p className={styles.projectService}>Ecommerce &amp; Product Search</p><p>A car-parts website project centred on product discoverability and part-number searches, helping connect specific search intent with the relevant products.</p><div className={styles.projectLinks}><Link className={styles.textLink} href="/work/exp-auto-parts">Read the EXP Auto Parts case study <Arrow /></Link><a className={styles.textLink} href="https://expautopart.co.uk/" target="_blank" rel="noopener noreferrer" aria-label="Visit EXP Auto Parts website (opens in a new tab)">Visit the website <Arrow diagonal /></a></div></div></article>
          </div>
          <aside className={styles.projectNote} aria-labelledby="project-scope-note">
            <h3 id="project-scope-note">Which enquiries lead to quotes?</h3>
            <p>A sample request and a request for fitting tell you different things about a buyer. Our <Link className={styles.inlineLink} href="/insights/seo-that-generates-leads#compare-sources">worked example of cost per qualified enquiry</Link> shows how fewer enquiries can still mean more jobs worth quoting for.</p>
          </aside>
        </div>
      </section>

      <section className={styles.perspective} aria-labelledby="perspective-title">
        <div className={`container ${styles.perspectiveGrid}`}>
          <div>
            <p className={styles.eyebrow}>Choosing a service</p>
            <h2 id="perspective-title">Where are you<br /><span>losing customers?</span></h2>
          </div>
          <div>
            <p>If you want to find which searches bring the right work and improve the pages people find, start with an SEO review. For a specific issue, choose the service that fits.</p>
            <div className={styles.serviceLinks}>
              <Link className={styles.textLink} href="/services/local-seo-london">Google Maps and local visibility <Arrow diagonal /></Link>
              <Link className={styles.textLink} href="/services/technical-seo-london">Indexing and migration problems <Arrow diagonal /></Link>
              <Link className={styles.textLink} href="/services/conversion-rate-optimisation">Visitors who leave before enquiring <Arrow diagonal /></Link>
              <Link className={styles.textLink} href="/services/web-conversion">Website design and development <Arrow diagonal /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} id="seo-deliverables" aria-labelledby="deliverables-title"><div className="container"><div className={styles.sharedHeading}><SectionHeading id="deliverables-title" kicker="SEO services, made practical" title={<>What we deliver<br /><span>for your website.</span></>} intro="Your proposal sets out which pages we will work on, who will make the changes and how we will check the results." /></div><div className={styles.deliverables}>{deliverables.map((item, index) => <article key={item.title}><span className={styles.rowNumber}>0{index + 1}</span><h3>{item.title}</h3><div><p>{item.copy}</p><p className={styles.output}><span>Output</span>{item.output}</p></div></article>)}</div></div></section>

      <section className={`${styles.scope} ${styles.westLondon}`} id="seo-london" aria-labelledby="london-title">
        <div className={`container ${styles.scopeGrid}`}>
          <div>
            <p className={styles.eyebrow}>Based in Greenford</p>
            <h2 id="london-title">SEO services in<br /><span>West London.</span></h2>
            <p>Suppose you fit kitchens in Ealing but keep getting enquiries for cabinet repairs. We would check which searches lead to the page, what the page offers and whether the form helps people describe the job.</p>
            <h3>What your initial SEO review covers</h3>
            <ul>
              <li>Which searches reach your main service pages, using Search Console data where available.</li>
              <li>Which pages need clearer coverage, stronger project examples or a technical fix, and what to change first.</li>
              <li>How to compare genuine enquiries with the jobs your team would quote for.</li>
            </ul>
            <Link className={styles.primaryButton} data-cta-position="service" href="/contact?service=seo">Request an SEO review <Arrow /></Link>
          </div>
          <div>
            <h3>Where we work</h3>
            <p>We work with businesses across West and North-West London and elsewhere in the UK. Most reviews take place remotely.</p>
            <ul className={styles.areaList}>{areas.map(area => <li key={area}>{area}</li>)}</ul>
            <h3>SEO for specialist trades and services</h3>
            <ul className={styles.areaList}>{industries.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
            <p>For help with your business listing, see our <Link className={styles.inlineLink} href="/services/local-seo-london">Google Maps and Google Business Profile service</Link>.</p>
          </div>
        </div>
      </section>

      <SeoGrowthMotion />

      <section className={styles.approach} id="seo-approach" aria-labelledby="approach-title"><div className="container"><div className={styles.sharedHeading}><SectionHeading id="approach-title" kicker="Our approach" title={<>Start with a plan<br /><span>you can inspect.</span></>} intro="Your starting point shapes the work. We keep the plan practical, the responsibilities clear and the next decision grounded in evidence." /></div><ol className={styles.steps}>{steps.map((step, index) => <li key={step.title}><span className={styles.stepNumber}>0{index + 1}</span><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol></div></section>

      <section className={styles.section} aria-labelledby="founder-title"><div className={`container ${styles.founderGrid}`} data-reveal="founder"><div className={styles.founderImage}><SeoImageSlot asset={seoImages.founder} number="06" /></div><div className={styles.founderCopy}><p className={styles.eyebrow}>Founder-led, from the start</p><h2 id="founder-title">Who leads your<br /><span>SEO project?</span></h2><p>Wael Daas leads WD Marketing from Greenford. He brings your search data and your website into the same review, so you can see which page he recommends changing and why.</p><p>Bring an example of a job you would take again. It helps us recognise which enquiries matter when we review your searches.</p><div className={styles.founderSignature}><strong>Wael Daas</strong><span>Founder, WD Marketing</span></div><Link className={styles.textLink} href="/about">Meet the founder <Arrow diagonal /></Link></div></div></section>

      <section className={styles.scope} aria-labelledby="scope-title"><div className={`container ${styles.scopeGrid}`}><div><p className={styles.eyebrow}>Scope &amp; investment</p><h2 id="scope-title">What will your<br /><span>SEO project cost?</span></h2></div><div><p>The scope depends on your website, competition, services, locations and the amount of implementation required. A focused service website is different from a large online store.</p><ul><li>Your starting point and technical needs</li><li>The pages and markets that matter</li><li>The implementation and support required</li></ul><p>We’ll clarify the proposed work, responsibilities, fees and terms before you decide whether to proceed.</p><a className={styles.textLink} href="#seo-enquiry">Discuss a suitable scope <Arrow /></a></div></div></section>

      <section className={styles.section} id="seo-faq" aria-labelledby="faq-title"><div className={`container ${styles.faqGrid}`}><div><p className={styles.eyebrow}>Before we begin</p><h2 id="faq-title">Good questions.<br /><span>Clear answers.</span></h2></div><div className={styles.faqList}>{questions.map(({ question, answer }) => <details key={question}><summary>{question}<span className={styles.disclosureIcon} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></div></section>

      <section className={styles.enquiry} id="seo-enquiry" aria-labelledby="enquiry-title"><div className={`container ${styles.enquiryGrid}`} data-reveal="enquiry"><div><p className={styles.eyebrow}>Your next move</p><h2 id="enquiry-title">Tell us about the work<br /><span>you want to win.</span></h2><p>Start with one service and the areas you cover. You can add a website or service page in the second step. Wael will use your brief to discuss what to review first.</p></div><div className={styles.enquiryAction}><Link className={styles.primaryButton} data-cta-position="closing" href="/contact?service=seo">Request an SEO review <Arrow /></Link><a className={styles.emailLink} href={emailHref}>Email my SEO project <Arrow diagonal /></a><p>Opens a draft in your email app.<br />Review your details, then send.</p><a className={styles.emailLink} href={`mailto:${site.email}`}>{site.email}</a></div></div></section>
    </div>
  );
}
