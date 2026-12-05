import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ArrowIcon } from "@/components/ui/Icons";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/structured-data";
import { resolveMedia } from "@/lib/media";
import { projects } from "@/data/projects";
import { tradesIndustry as industry } from "@/data/industries";
import styles from "@/components/industries/industry.module.css";

const pathname = "/industries/trades";
const description = "SEO, websites and Google & Meta Ads for tradesmen: roofers, builders, painters and kitchen fitters. Real London projects, with calls and leads tracked.";
const featuredSlugs = new Set<string>(industry.projectSlugs);
const featuredProjects = projects.filter(project => featuredSlugs.has(project.slug));

export const metadata = pageMetadata("SEO & Web Design for Tradesmen | London & UK", description, pathname);

export default function TradesPage() {
  return <>
    <JsonLd data={serviceSchema({
      name: "SEO, Web Design and Advertising for Tradespeople",
      description,
      pathname,
      serviceType: "SEO, Web Design and Digital Advertising for Trades",
    })}/>
    <Breadcrumbs items={[{ label: "Work", href: "/work" }, { label: industry.name, href: pathname }]}/>
    <PageHero eyebrow="Industries / Trades & contractors" title={industry.title} accent={industry.accent} intro={industry.summary}/>

    <section className="section" aria-labelledby="trades-challenges">
      <div className="container">
        <SectionHeading id="trades-challenges" kicker="The commercial challenge" title="Being good at the job is not enough online." intro="Customers judge a trade business in seconds on their phone. They need to find you, trust you and reach you without friction."/>
        <div className={styles.challengeGrid}>
          {industry.challenges.map((challenge, index) => <article key={challenge.title} className={styles.challenge}>
            <span className={styles.number}>0{index + 1}</span>
            <h3>{challenge.title}</h3><p>{challenge.copy}</p>
          </article>)}
        </div>
      </div>
    </section>

    {industry.approach && <section className="section" aria-labelledby="trades-approach">
      <div className="container">
        <SectionHeading id="trades-approach" kicker="How it works for trades" title="SEO, web design and ads for tradesmen." intro="Four connected pieces of work. Each one is useful alone; together they turn searches into calls you can trace."/>
        <div className={styles.deepDive}>
          {industry.approach.map((item, index) => <article key={item.title}>
            <span className={styles.number}>0{index + 1}</span>
            <h3>{item.title}</h3><p>{item.copy}</p>
          </article>)}
        </div>
      </div>
    </section>}

    <section className="section" aria-labelledby="trades-work">
      <div className="container">
        <SectionHeading id="trades-work" kicker="Selected real work" title="Real projects for trades and contractors." intro="These are genuine WD Marketing project pages, not AI-generated client mockups. We describe the delivered structure and customer experience; numerical outcomes are published only when independently verified."/>
        <div className={styles.projectGrid}>
          {featuredProjects.map(project => {
            const asset = resolveMedia({ src: project.image, alt: project.imageAlt, width: 1800, height: 1200 });
            return <article className={styles.project} key={project.slug}>
              {asset.ready && <div className={styles.projectMedia}><MediaFrame asset={asset} label={project.name} sizes="(max-width: 760px) 100vw, 50vw" contain/></div>}
              <div className={styles.projectCopy}>
                <p className="eyebrow">{project.sector}</p>
                <h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3>
                <p>{project.headline}</p>
                <Link className={styles.inlineLink} href={`/work/${project.slug}`}>View genuine case study <ArrowIcon size={16}/></Link>
              </div>
            </article>;
          })}
        </div>
      </div>
    </section>

    {industry.trades && <section className="section" aria-labelledby="trades-list">
      <div className="container">
        <SectionHeading id="trades-list" kicker="Trades already delivered" title="You will not be the first trade I have worked with." intro="Each link goes to real work in that trade."/>
        <ul className={styles.tradeList}>
          {industry.trades.map(trade => <li key={trade.label}><Link href={trade.href}>{trade.label}<ArrowIcon size={16}/></Link></li>)}
        </ul>
      </div>
    </section>}

    <section className="section" aria-labelledby="trades-services">
      <div className="container">
        <SectionHeading id="trades-services" kicker="Connected capabilities" title="Four services. One clear customer journey." intro="Build useful pages first, bring in the right local traffic, and measure completed enquiries rather than treating every click as a lead."/>
        <div className={styles.services}>
          {industry.services.map((service, index) => <article key={service.href} className={styles.service}>
            <span className={styles.number}>0{index + 1}</span>
            <h3><Link href={service.href}>{service.name}</Link></h3>
            <p>{service.copy}</p>
            <Link className={styles.inlineLink} href={service.href}>Explore service <ArrowIcon size={16}/></Link>
          </article>)}
        </div>
      </div>
    </section>

    {industry.faqs && <section className="section" aria-labelledby="trades-questions">
      <div className="container">
        <SectionHeading id="trades-questions" kicker="Before we begin" title="Questions trades ask first."/>
        <div className={styles.faq}>
          {industry.faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </div>
    </section>}

    <section className="section" aria-labelledby="trades-cta">
      <div className={`container ${styles.cta}`}>
        <div>
          <p className="eyebrow">Discuss your trade</p>
          <h2 id="trades-cta">Get more calls for the jobs you actually want.</h2>
          <p>Tell us your trade, the areas you cover and what is not working today. We will discuss the scope before recommending anything.</p>
        </div>
        <Link href="/contact" className="button button-primary">Start a project <ArrowIcon/></Link>
      </div>
    </section>
  </>;
}
