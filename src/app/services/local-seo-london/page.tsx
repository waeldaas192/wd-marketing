import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import { ArrowIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroCentralLondonMap } from "@/components/seo/HeroCentralLondonMap";
import { site } from "@/data/site";
import base from "../seo/seo.module.css";
import styles from "./local-seo.module.css";

const description = "Local SEO services in London for trades and service businesses. Get a Google Maps and Business Profile review focused on the jobs and areas you serve.";
export const metadata = pageMetadata("Local SEO London | Google Maps & Local Search", description, "/services/local-seo-london");

const checks = [
  { title: "What do you want to be found for?", copy: "We compare the categories and services on your Google Business Profile with the work you want to quote for." },
  { title: "Can you take the job?", copy: "We check your opening hours, contact details and service areas against where and when your team can attend." },
  { title: "Where does the website link lead?", copy: "On a phone, we follow the link from Maps. We look for a relevant job, clear coverage and a way to call or request a quote." },
  { title: "Which enquiries are worth quoting?", copy: "Where you have records, we compare recent enquiries by service and postcode with the jobs you accepted or declined." },
];

const deliverables = [
  { title: "Google Business Profile optimisation", copy: "With your approval, we correct the business details, choose categories that describe your work and organise services, hours, photos and website links.", output: "A record of changes and any items that still need your confirmation." },
  { title: "Local services and coverage", copy: "We match searches to pages you already have. If a separate location page would help a customer decide, we use examples of work there, travel limits or practical booking details.", output: "A list of pages to improve, combine or create, with a reason for each." },
  { title: "Reviews and local listings", copy: "We check key directories for conflicting phone numbers, trading names or opening hours. We help your team ask customers for honest reviews after a job.", output: "Listing corrections and a review request your team can use." },
  { title: "Website fixes", copy: "We repair broken links, check that Google can reach the right pages and make the call or quote option easy to use on a phone.", output: "Agreed website changes tested on mobile and desktop." },
  { title: "Calls, quotes and booked work", copy: "We separate profile interactions from submitted forms. When your team records job outcomes, we can compare qualified enquiries, quotes and bookings by service and area.", output: "A report showing what customers did and which jobs to investigate next." },
];

const questions = [
  { question: "Can I use Google Maps if I visit customers at their homes?", answer: "If you visit customers in person and do not serve them at your business address, use a service-area profile and keep your address hidden. We check eligibility and the areas you actually cover before suggesting changes." },
  { question: "Do I need a Google Business Profile before I contact you?", answer: "No. Send your business name, the service you want more of and the areas you cover. If you already have a listing, its public Google Maps link helps us find the right one." },
  { question: "Can you guarantee a top three position on Google Maps?", answer: "No. Results vary with the search, the customer’s distance from your business and how well known the business is. Adding a borough to your service area cannot guarantee a position there." },
  { question: "Do I need a page for every London borough?", answer: "Usually one strong service page is enough to start. A separate page can make sense when customers need different information, such as access restrictions, an area-specific service or a nearby project they can inspect." },
  { question: "Can you work with my existing website?", answer: "Yes. We check the current pages, links and forms first. We agree who will make each change and what access is needed. You keep control of your profile and website." },
  { question: "How do you count calls from Google Maps?", answer: "The calls figure in Business Profile performance counts taps on the call button. A tap cannot tell us whether anyone answered or booked a job. Where records are available, we check call outcomes and report submitted quote forms separately." },
  { question: "How long does local SEO take?", answer: "We record where you start and agree review dates. We can test a corrected phone link straight away. Changes in local visibility and enquiry quality take longer to assess and depend on competition, location and the number of enquiries." },
  { question: "What affects the cost of local SEO?", answer: "A review of one profile and one service page is a smaller job than correcting listings for several premises or rebuilding enquiry forms. We agree the pages, profile work, tracking and responsibilities before quoting." },
];

const emailHref = `mailto:${site.email}?subject=${encodeURIComponent("Local SEO London project enquiry — WD Marketing")}&body=${encodeURIComponent("Hello Wael,\n\nService I want to grow: \nAreas I cover: \nWebsite or public Google Maps link (optional): \nWhat I would like to improve: \n\nName: \nCompany: \n")}`;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span className={diagonal ? base.diagonalArrow : base.arrow} aria-hidden="true"><ArrowIcon /></span>;
}

function ReviewLink({ position }: { position: "hero" | "service" | "closing" }) {
  return <Link className={base.primaryButton} href="/contact?service=local-seo" data-cta-position={position}>Request a local SEO review <Arrow /></Link>;
}

export default function LocalSeoLondonPage() {
  return (
    <div className={`${base.page} ${base.designPage}`}>
      <JsonLd data={serviceSchema({ name: "Local SEO London", description, pathname: "/services/local-seo-london", serviceType: "Local SEO" })} />
      <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: "SEO services", href: "/services/seo" }, { label: "Local SEO London", href: "/services/local-seo-london" }]} />

      <section className={base.hero} id="local-seo-content" aria-labelledby="local-seo-title">
        <div className="container">
          <div className={base.heroTopline}>
            <span>Local SEO / London</span>
            <span>Google Maps &amp; Google Business Profile</span>
          </div>
          <div className={base.heroGrid}>
            <div className={base.heroCopy}>
              <h1 id="local-seo-title"><span>Local SEO London.</span>Help nearby customers find you on Google Maps.</h1>
              <p className={base.intro}>We help London trades and service businesses get enquiries for jobs they can take on. We check what customers see on your Google Business Profile, where the website link takes them and how easily they can ask for a quote.</p>
              <div className={base.actions}>
                <ReviewLink position="hero" />
                <a className={base.textLink} href="#local-seo-work">See our London projects <Arrow diagonal /></a>
              </div>
              <p className={base.heroNote}>Start with one service and the area you cover. A profile link is optional.</p>
            </div>
            <div className={`${base.heroVisual} ${styles.map}`}>
              <HeroCentralLondonMap />
              <div className={base.heroCaption}><span>Central London</span><p>Illustrative map of nearby areas.</p></div>
            </div>
          </div>
          <nav className={`${base.sectionNav} ${styles.nav}`} aria-label="On this page">
            <a href="#local-seo-system"><span>01</span> Maps review</a>
            <a href="#local-seo-work"><span>02</span> London work</a>
            <a href="#local-seo-deliverables"><span>03</span> Services</a>
            <a href="#local-seo-faq"><span>04</span> Questions</a>
          </nav>
        </div>
      </section>

      <section className={base.section} id="local-seo-system" aria-labelledby="review-title">
        <div className={`container ${styles.review}`}>
          <div className={styles.reviewIntro}>
            <p className={base.eyebrow}>Your Google Maps review</p>
            <h2 id="review-title">Why are calls coming from <span>the wrong areas?</span></h2>
            <p>Suppose you repair roofs in Ealing and most callers need work outside your patch. We would compare the area on your profile with the coverage on your repair page and the postcodes in recent enquiries.</p>
            <p>We’ll show you the first change we recommend, why it matters and how to check whether it helped.</p>
            <ReviewLink position="service" />
          </div>
          <ol className={styles.checks}>
            {checks.map((check, index) => <li key={check.title}>
              <span aria-hidden="true">0{index + 1}</span>
              <div><h3>{check.title}</h3><p>{check.copy}</p></div>
            </li>)}
          </ol>
        </div>
      </section>

      <section className={`${base.section} ${styles.work}`} id="local-seo-work" aria-labelledby="work-title">
        <div className="container">
          <p className={base.eyebrow}>London projects</p>
          <h2 id="work-title">Show customers a job <span>near them.</span></h2>
          <article className={styles.feature}>
            <Image src="/images/projects/london-marble-stone/details.webp" alt="London Marble Stone project gallery showing concrete polishing at 3 Hanover Square and The Post Building" width={1800} height={1200} sizes="(max-width: 760px) 100vw, (max-width: 1280px) 54vw, 690px" />
            <div>
              <p className={base.projectMeta}>Stone restoration · London</p>
              <h3>London Marble Stone</h3>
              <p>A facilities manager choosing a concrete polishing contractor can see work at 3 Hanover Square and The Post Building before requesting a quote.</p>
              <p>We replaced placeholder text on area pages with local guidance and made completed projects easier to find. We also recorded quote requests separately from phone and WhatsApp taps.</p>
              <div className={styles.links}>
                <Link className={base.textLink} href="/work/london-marble-stone">Read the case study <Arrow /></Link>
                <a className={base.textLink} href="https://londonmarblestone.co.uk/" target="_blank" rel="noopener noreferrer">Visit the website <Arrow diagonal /></a>
              </div>
            </div>
          </article>
          <div className={styles.related}>
            <article>
              <h3>MB Legacy Roofing</h3>
              <p>We connected roofing services with the London areas the team covers and preserved useful links when the old website moved.</p>
              <Link className={base.textLink} href="/work/mb-legacy-roofing">Explore the roofing project <Arrow /></Link>
            </article>
            <article>
              <h3>SMA Marble</h3>
              <p>London homeowners can choose a slab in the gallery. Its colour, product code and image travel with the quote request so the installer knows which surface to price.</p>
              <Link className={base.textLink} href="/work/sma-marble">Explore the worktop project <Arrow /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className={base.section} id="local-seo-deliverables" aria-labelledby="deliverables-title">
        <div className="container">
          <div className={base.sharedHeading}>
            <SectionHeading id="deliverables-title" kicker="What we deliver" title={<>Local SEO services in London</>} intro="We agree which changes your business needs after the review. A mobile tradesperson and a showroom with visiting customers need different information on Maps." />
          </div>
          <div className={base.deliverables}>
            {deliverables.map((item, index) => <article key={item.title}>
              <span className={base.rowNumber}>0{index + 1}</span>
              <h3>{item.title}</h3>
              <div><p>{item.copy}</p><p className={base.output}><span>Output</span>{item.output}</p></div>
            </article>)}
          </div>
          <div className={styles.links}>
            <Link className={base.textLink} href="/insights/growth-stack-for-local-services#local-discovery">Connect Maps to your enquiry process <Arrow diagonal /></Link>
            <Link className={base.textLink} href="/services/growth-infrastructure">Track enquiries and bookings <Arrow diagonal /></Link>
          </div>
        </div>
      </section>

      <section className={base.perspective} aria-labelledby="london-title">
        <div className={`container ${base.perspectiveGrid}`}>
          <div>
            <p className={base.eyebrow}>Based in Greenford</p>
            <h2 id="london-title">Do customers visit you, <span>or do you visit them?</span></h2>
          </div>
          <div>
            <p>A worktop fitter who only visits customers should keep the business address hidden and list the areas they serve. A staffed showroom that welcomes customers during opening hours can give them directions and visiting times.</p>
            <p>If people can find you on Maps but your service pages rarely appear in search, we can review the website separately.</p>
            <div className={styles.links}>
              <Link className={base.textLink} href="/services/seo#seo-london">SEO services in West London <Arrow diagonal /></Link>
              <Link className={base.textLink} href="/services/technical-seo-london">Indexing and technical SEO <Arrow diagonal /></Link>
              <Link className={base.textLink} href="/services/web-conversion">Website design <Arrow diagonal /></Link>
              <Link className={base.textLink} href="/work">All projects <Arrow diagonal /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={base.section} id="local-seo-faq" aria-labelledby="faq-title">
        <div className={`container ${base.faqGrid}`}>
          <div><p className={base.eyebrow}>Before we begin</p><h2 id="faq-title">Local SEO <span>questions.</span></h2></div>
          <div className={base.faqList}>{questions.map(({ question, answer }) => <details key={question}><summary>{question}<span className={base.disclosureIcon} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section className={base.enquiry} id="local-seo-enquiry" aria-labelledby="enquiry-title">
        <div className={`container ${base.enquiryGrid}`}>
          <div>
            <p className={base.eyebrow}>Your local SEO review</p>
            <h2 id="enquiry-title">Which jobs would you like <span>more of?</span></h2>
            <p>Tell us what you do, the areas you cover and where enquiries fall short. If you have a public Google Maps or website link, you can add it on the next step.</p>
          </div>
          <div className={base.enquiryAction}>
            <ReviewLink position="closing" />
            <a className={base.emailLink} href={emailHref}>Start an email to Wael <Arrow diagonal /></a>
            <p>Opens a draft in your email app. Please leave out passwords and customer details.</p>
            <a className={base.emailLink} href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
