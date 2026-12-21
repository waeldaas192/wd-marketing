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
const reveal = (order = 0, media = false) => ({ "data-reveal": "", "data-reveal-order": order, "data-reveal-travel": "sm", ...(media ? { "data-reveal-media": "true" } : {}) });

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
  return <section id="journey" className={styles.journey} aria-labelledby="journey-heading">
    <div className={`container ${styles.journeyGrid}`}>
      <div className={styles.journeyCopy} {...reveal(0)}>
        <h2 id="journey-heading" className={styles.display} data-display><span>From search to enquiry.</span></h2>
        <p>Imagine a homeowner looking for a quartz worktop. Follow their search through to a quote, then see how you could trace the job back to the original enquiry.</p>
        <Link className={styles.underline} href="/work/stone-pro-worktops">Explore the Stone Pro website <ArrowIcon direction="up-right"/></Link>
      </div>
      <div id="process" className={styles.engine} {...reveal(1)}><GrowthEngine/></div>
    </div>
  </section>;
}

export function HomeSectors() {
  return <section className={styles.sectors} aria-labelledby="sectors-heading">
    <div className={`container ${styles.sectorsGrid}`}>
      <h2 id="sectors-heading" className={styles.display} data-display {...reveal(0)}><span>Who I work with.</span></h2>
      <dl className={styles.sectorList} {...reveal(1)}>
        <div><dt><Link href="/industries/stone-worktops">Stone and worktops</Link></dt><dd>Choosing a slab is visual. A colour gallery lets customers shortlist finishes before they send dimensions for a quote.</dd></div>
        <div><dt><Link href="/industries/trades">Home services and contractors</Link></dt><dd><Link href="/industries/roofing">Roofing</Link>, <Link href="/industries/construction">building</Link>, <Link href="/industries/kitchens-bathrooms">kitchens and bathrooms</Link>, and <Link href="/industries/flooring-stone-restoration">floor restoration</Link> all rely on local trust. Show nearby work and make the first call easy on a phone.</dd></div>
        <div><dt><Link href="/work/exp-auto-parts">Parts and ecommerce</Link></dt><dd>For EXP Auto Parts, the first question is which car you drive. The catalogue helps buyers narrow the options by make and model.</dd></div>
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
        <h2 id="founder-heading" className={styles.display} data-display><span>Work directly with Wael.</span></h2>
        <p>When we review a campaign, I want to know what happened after the phone rang. Did the customer need a service you offer? Did the job reach the quoting stage? Those answers shape what I change next.</p>
        <p>I’m based in Greenford, West London. You speak to me from the first conversation through to launch and reporting.</p>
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
        <h2 id="faq-heading" className={styles.display} data-display><span>Project questions.</span></h2>
        <Link href="/pricing" className={styles.underline}>Compare services and prices <ArrowIcon/></Link><p>Have a different question? <Link href="/contact">Ask it in the enquiry form.</Link></p>

      </div>
      <div className={styles.accordion} {...reveal(1)}>{items.map((item, index) => <details className="wd-disclosure" key={item.id} open={index === 0}>
        <summary><span>{item.question}</span><i className="wd-disclosure-mark" aria-hidden="true"/></summary>
        <div className="wd-drawer"><p>{item.answer}</p></div>
      </details>)}</div>
      <nav aria-labelledby="insights-label" className={styles.insightLinks}>
        <span id="insights-label">Pricing guides</span>
        {recentInsights.map(item => <Link key={item.slug} href={`/insights/${item.slug}`}>{item.title}<ArrowIcon direction="up-right"/></Link>)}
        <Link href="/insights" className={styles.underline}>All insights <ArrowIcon/></Link>
      </nav>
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
