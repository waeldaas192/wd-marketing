import { ProjectStage } from "@/components/portfolio/ProjectStage";
import { isStudio } from "@/data/studio";
import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/data/projects";
import { insights } from "@/data/insights";
import { faqData } from "@/data/faqs";
import { assets } from "@/data/assets";
import { site } from "@/data/site";
import { GrowthEngine } from "@/components/ui/GrowthEngine";
import { ArrowIcon } from "@/components/ui/Icons";
import { HeroStone } from "./HeroStone";
import styles from "./Home.module.css";

/* Scroll reveal hooks for the shared PageMotion controller (content stays visible without JavaScript). */
const reveal = (order = 0, media = false) => ({ "data-reveal": "", "data-reveal-order": order, "data-reveal-travel": "lg", ...(media ? { "data-reveal-media": "true" } : {}) });

export function HomeHero() {
  return <section className={styles.hero} aria-labelledby="home-title" data-home-hero data-cta-position="hero">
    <HeroStone/>
    <div className={["container", styles.showcase].join(" ")}>
      <div>
        <p className={styles.heroKicker}>Be the one they call.</p>
        <h1 id="home-title" className={styles.headline} data-display>Web design, online shops and ads <span>for UK businesses</span></h1>
        <p className={styles.summary}>Work directly with Wael in London. I build websites and online shops, manage Google and Meta Ads, and help you see which enquiries turn into quotes.</p>
        <div className={styles.actions}>
          <Link href="/contact" className={styles.primary}>Start a project <ArrowIcon/></Link>
          <Link href="/work" className={styles.ghost}>See the work</Link>
        </div>
      </div>
      <Link href="/work/bunyan-london" className={styles.spotlight}>
        <div style={{borderRadius:16,overflow:"hidden"}}><ProjectStage slug="bunyan-london" priority/></div>
        <span><strong>Bunyan London</strong><span>View project <ArrowIcon/></span></span>
      </Link>
    </div>
    <div className={styles.shipped}>
      <nav aria-label="Choose a service" className={["container",styles.routes].join(" ")}>
        <div><strong>Manage my ads</strong><span><Link href="/services/paid-acquisition">Google Ads <ArrowIcon/></Link><Link href="/services/meta-ads">Meta Ads <ArrowIcon/></Link></span></div>
        <div><strong>Build a business website</strong><Link href="/services/web-conversion">Web design from £350 <ArrowIcon/></Link></div>
        <div><strong>Build an online shop</strong><Link href="/services/ecommerce-web-design">Explore ecommerce <ArrowIcon/></Link></div>
      </nav>
    </div>
  </section>;
}

const featuredSlug = "classic-kitchens-bathrooms-crm";
const gridSlugs = ["bunyan-london", "exp-auto-parts"];
const bySlug = (slug: string) => projects.find(project => project.slug === slug) as Project;

export function HomeWork() {
  const featured = bySlug(featuredSlug);
  const rest = gridSlugs.map(bySlug).filter(Boolean);
  return <section id="work" className={styles.work} data-cta-position="case_study" aria-labelledby="work-heading">
    <div className="container">
      <div className={styles.head} {...reveal(0)}>
        <h2 id="work-heading" className={styles.display} data-display>From first visit to follow-up.</h2>
        <p>See how three businesses handle different parts of a sale, from finding the right part to following up a kitchen enquiry.</p>
      </div>
      <Link href={`/work/${featured.slug}`} className={styles.feature} {...reveal(1)}>
        <div className={styles.featureMedia}><ProjectStage slug={featuredSlug}/></div>
        <div className={styles.featureCopy}>
          <div>
            <span className={styles.sector}>{featured.sector}, London</span>
            <h3>{featured.name}</h3>
            <p>A kitchen and bathroom team needed to follow enquiries from Meta through to quotes. Explore the workflow with demonstration data.</p>
          </div>
          <span className={styles.readLink}>Read the case study <ArrowIcon/></span>
        </div>
      </Link>
      <div className={styles.workGrid}>{rest.map((project, index) => <Link key={project.slug} href={`/work/${project.slug}`} className={styles.card} {...reveal(index, true)}>
        <div className={styles.cardMedia}>{isStudio(project.slug) ? <ProjectStage slug={project.slug}/> : <Image src={project.image} alt={project.imageAlt} width={1200} height={900} sizes="(max-width: 900px) 100vw, 50vw"/>}</div>
        <span className={styles.sector}>{project.sector}</span>
        <h3>{project.name}</h3>
        <p>{project.slug === "bunyan-london" ? "Help homeowners check a contractor’s previous work and ask for a price." : "Help drivers find a part that fits their vehicle before buying online."}</p>
      </Link>)}</div>
      <Link href="/work" className={styles.underline} {...reveal(0)}>See all projects <ArrowIcon/></Link>
    </div>
  </section>;
}

export function HomeJourney() {
  return <section id="services" className={styles.journey} aria-labelledby="journey-heading">
    <div className={`container ${styles.journeyGrid}`}>
      <div className={styles.journeyCopy} {...reveal(0)}>
        <h2 id="journey-heading" className={styles.display} data-display>How a stranger becomes an enquiry.</h2>
        <p>Choose a stage to see how search, ads and your website work together, and where an enquiry can get lost.</p>
        <ul className={styles.serviceList} aria-label="Services">
          <li><Link href="/services/seo">SEO and organic growth</Link></li>
          <li><Link href="/services/local-seo-london">Local SEO London</Link></li>
          <li><Link href="/services/technical-seo-london">Technical SEO</Link></li>
          <li><Link href="/services/paid-acquisition">Google Ads</Link></li>
          <li><Link href="/services/meta-ads">Meta Ads</Link></li>
          <li><Link href="/services/web-conversion">Web design and build</Link></li>
          <li><Link href="/services/ecommerce-web-design">Ecommerce website design</Link></li>
          <li><Link href="/services/conversion-rate-optimisation">Conversion optimisation</Link></li>
          <li><Link href="/services/growth-infrastructure">Tracking, CRM and automation</Link></li>
        </ul>
      </div>
      <div id="process" className={styles.engine} {...reveal(1)}><GrowthEngine/></div>
    </div>
  </section>;
}

export function HomeSectors() {
  return <section className={styles.sectors} aria-labelledby="sectors-heading">
    <div className={`container ${styles.sectorsGrid}`}>
      <h2 id="sectors-heading" className={styles.display} data-display {...reveal(0)}>Sectors I already know.</h2>
      <dl className={styles.sectorList} {...reveal(1)}>
        <div><dt><Link href="/industries/stone-worktops">Stone and worktops</Link></dt><dd>Slab catalogues, colour galleries and template-to-fit quote journeys. Most of my work sits here, so you skip the part where an agency learns what quartz is.</dd></div>
        <div><dt><Link href="/industries/trades">Home services and contractors</Link></dt><dd><Link href="/industries/roofing">Roofing</Link>, <Link href="/industries/construction">building</Link>, <Link href="/industries/kitchens-bathrooms">kitchens and bathrooms</Link>, flooring, painting and security: local search, call-first mobile pages and Google Maps visibility across the areas you cover.</dd></div>
        <div><dt>Parts and ecommerce</dt><dd>Large catalogues with vehicle compatibility, product data at scale, and checkout tracking that ties revenue to the campaign behind it.</dd></div>
      </dl>
    </div>
  </section>;
}

export function HomeFounder() {
  const portrait = assets.founder.portrait;
  return <section id="about" className={styles.founder} aria-labelledby="founder-heading">
    <div className={`container ${styles.founderGrid}`}>
      <figure className={styles.portrait} {...reveal(0, true)}>
        <Image src={portrait.src} alt={portrait.alt} width={portrait.width} height={portrait.height} sizes="(max-width: 900px) 100vw, 40vw"/>
        <figcaption><strong>Wael Al-Daas</strong><span>Founder, WD Marketing, London</span></figcaption>
      </figure>
      <div className={styles.founderCopy} {...reveal(1)}>
        <h2 id="founder-heading" className={styles.display} data-display>You deal with the person doing the work.</h2>
        <p>I build the sites, set up the tracking and run the campaigns myself. The person who agrees the plan with you is the one who delivers it, so nothing gets lost between a design agency and an ads agency that never speak.</p>
        <ul className={styles.principles}>
          <li><strong>Strategy first</strong><span>Agree the commercial problem before choosing a channel.</span></li>
          <li><strong>One connected build</strong><span>Site, search, ads and tracking planned as one system.</span></li>
          <li><strong>Evidence over theatre</strong><span>Decisions based on enquiries and revenue, not vanity metrics.</span></li>
        </ul>
        <Link href="/about" className={styles.underline}>More about how I work <ArrowIcon/></Link>
      </div>
    </div>
  </section>;
}

const recentInsights = ["website-cost-uk", "google-ads-management-cost-uk", "ecommerce-website-cost-uk"]
  .map(slug => insights.find(item => item.slug === slug))
  .filter((item): item is (typeof insights)[number] => Boolean(item));

export function HomeFAQ() {
  const items = faqData.rows.flatMap(row => row.faqItems);
  return <section id="faq" className={styles.faq} aria-labelledby="faq-heading" data-faq-section>
    <div className={`container ${styles.faqGrid}`}>
      <div className={styles.faqAside} {...reveal(0)}>
        <h2 id="faq-heading" className={styles.display} data-display>Before you get in touch.</h2>
        <Link href="/pricing" className={styles.underline}>Compare services and prices <ArrowIcon/></Link><p>Something else on your mind? <Link href="/contact">Ask it in the enquiry form.</Link></p>
        <nav aria-labelledby="insights-label" className={styles.insightLinks}>
          <span id="insights-label">Recent insights</span>
          {recentInsights.map(item => <Link key={item.slug} href={`/insights/${item.slug}`}>{item.title}</Link>)}
          <Link href="/insights" className={styles.underline}>All insights <ArrowIcon/></Link>
        </nav>
      </div>
      <div className={styles.accordion} {...reveal(1)}>{items.map((item, index) => <details key={item.id} open={index === 0}>
        <summary><span>{item.question}</span><i aria-hidden="true"/></summary>
        <p>{item.answer}</p>
      </details>)}</div>
    </div>
  </section>;
}

export function HomeCTA() {
  return <section className={styles.cta} aria-labelledby="cta-heading" data-cta-position="closing">
    <HeroStone variant="cta"/>
    <div className={`container ${styles.ctaInner}`} {...reveal(0)}>
      <h2 id="cta-heading" className={styles.ctaTitle} data-display>Tell me what you sell.</h2>
      <p>Send your website and the jobs you want more of. You will get a straight answer on what is holding enquiries back, and what it would take to fix it.</p>
      <div className={styles.actions}>
        <Link href="/contact" className={styles.primary}>Start a project <ArrowIcon/></Link>
        <a href={`mailto:${site.email}`} className={styles.mail}>{site.email}</a>
      </div>
    </div>
  </section>;
}
