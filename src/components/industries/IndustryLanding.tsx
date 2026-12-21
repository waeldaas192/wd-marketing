import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ArrowIcon } from "@/components/ui/Icons";
import { serviceSchema } from "@/lib/structured-data";
import { resolveMedia } from "@/lib/media";
import { projects } from "@/data/projects";
import type { IndustryPageData } from "@/data/industries";
import styles from "@/components/industries/industry.module.css";

export type IndustryLandingCopy = {
  pathname: string;
  description: string;
  schemaName: string;
  serviceType: string;
  eyebrow: string;
  challengeTitle: string;
  challengeIntro: string;
  approachKicker: string;
  approachTitle: string;
  approachIntro: string;
  workTitle: string;
  tradesKicker?: string;
  tradesTitle?: string;
  tradesIntro?: string;
  faqTitle: string;
  campaignsTitle?: string;
  campaignsIntro?: string;
  ctaTitle: string;
  ctaCopy: string;
  focus?: {
    href: "/contact" | "/contact?service=seo";
    action: string;
    project: string;
    workIntro: string;
    servicesTitle: string;
    servicesIntro: string;
  };
};

export function IndustryLanding({ industry, copy }: { industry: IndustryPageData; copy: IndustryLandingCopy }) {
  const { pathname, description, focus } = copy;
  const featuredSlugs = new Set<string>(industry.projectSlugs);
  const featuredProjects = projects.filter(project => featuredSlugs.has(project.slug));
  if (focus) {
    featuredProjects.sort((a, b) => industry.projectSlugs.indexOf(a.slug) - industry.projectSlugs.indexOf(b.slug));
  }
  const id = (part: string) => `${industry.slug}-${part}`;
  return <>
    <JsonLd data={serviceSchema({
      name: copy.schemaName,
      description,
      pathname,
      serviceType: copy.serviceType,
    })}/>
    <Breadcrumbs items={[{ label: "Work", href: "/work" }, { label: industry.name, href: pathname }]}/>
    <PageHero eyebrow={copy.eyebrow} title={industry.title} accent={industry.accent} intro={industry.summary}/>
    {focus && <div className={`container ${styles.heroActions}`} data-cta-position="hero">
      <Link className="button button-primary" href={focus.href}>{focus.action} <ArrowIcon/></Link>
      <Link className={styles.inlineLink} href={`/work/${industry.projectSlugs[0]}`}>{focus.project} <ArrowIcon size={16}/></Link>
    </div>}

    <section className="section" aria-labelledby={id("challenges")}>
      <div className="container">
        <SectionHeading id={id("challenges")} kicker="The commercial challenge" title={copy.challengeTitle} intro={copy.challengeIntro}/>
        <div className={styles.challengeGrid}>
          {industry.challenges.map((challenge, index) => <article key={challenge.title} className={styles.challenge}>
            <span className={styles.number}>0{index + 1}</span>
            <h3>{challenge.title}</h3><p>{challenge.copy}</p>
          </article>)}
        </div>
      </div>
    </section>

    {industry.approach && <section className="section" aria-labelledby={id("approach")}>
      <div className="container">
        <SectionHeading id={id("approach")} kicker={copy.approachKicker} title={copy.approachTitle} intro={copy.approachIntro}/>
        <div className={styles.deepDive}>
          {industry.approach.map((item, index) => <article key={item.title}>
            <span className={styles.number}>0{index + 1}</span>
            <h3>{item.title}</h3><p>{item.copy}</p>
          </article>)}
        </div>
      </div>
    </section>}

    <section className="section" aria-labelledby={id("work")}>
      <div className="container">
        <SectionHeading id={id("work")} kicker={focus ? "Selected work" : "Selected real work"} title={copy.workTitle} intro={focus?.workIntro ?? "These are genuine WD Marketing project pages, not AI-generated client mockups. We describe the delivered structure and customer experience; numerical outcomes are published only when independently verified."}/>
        <div className={styles.projectGrid}>
          {featuredProjects.map(project => {
            const asset = resolveMedia({ src: project.image, alt: project.imageAlt, width: 1800, height: 1200 });
            return <article className={styles.project} key={project.slug}>
              {asset.ready && <div className={styles.projectMedia}><MediaFrame asset={asset} label={project.name} sizes="(max-width: 760px) 100vw, 50vw" contain/></div>}
              <div className={styles.projectCopy}>
                <p className="eyebrow">{project.sector}</p>
                <h3><Link href={`/work/${project.slug}`}>{project.name}</Link></h3>
                <p>{project.headline}</p>
                <Link className={styles.inlineLink} href={`/work/${project.slug}`}>{focus ? "View case study" : "View genuine case study"} <ArrowIcon size={16}/></Link>
              </div>
            </article>;
          })}
        </div>
      </div>
    </section>

    {industry.campaigns && <section className="section" aria-labelledby={id("campaigns")}>
      <div className="container">
        <SectionHeading id={id("campaigns")} kicker="Recorded campaign data" title={copy.campaignsTitle ?? "Built on campaigns we have actually managed."} intro={copy.campaignsIntro}/>
        <div className={styles.campaignGrid}>
          {industry.campaigns.map((campaign, index) => <article key={campaign.label} className={styles.campaign}>
            <header><span>0{index + 1} / {campaign.label}</span><strong>{campaign.kind}</strong></header>
            <dl className={styles.metrics}>{campaign.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
            <p>{campaign.copy}</p>
          </article>)}
        </div>
        {industry.slug === "kitchens-bathrooms" && <p className={styles.campaignNote}><Link href="/work/classic-kitchens-bathrooms-crm">See how Classic Kitchens &amp; Bathrooms follows enquiries through to quotes <ArrowIcon size={14}/></Link></p>}
        {industry.campaignNote && <p className={styles.campaignNote}>{industry.campaignNote} <Link href="/services/meta-ads">See the Meta Ads service <ArrowIcon size={14}/></Link></p>}
      </div>
    </section>}

    {industry.trades && copy.tradesTitle && <section className="section" aria-labelledby={id("list")}>
      <div className="container">
        <SectionHeading id={id("list")} kicker={copy.tradesKicker ?? "Already delivered"} title={copy.tradesTitle} intro={copy.tradesIntro}/>
        <ul className={styles.tradeList}>
          {industry.trades.map(trade => <li key={trade.label}><Link href={trade.href}>{trade.label}<ArrowIcon size={16}/></Link></li>)}
        </ul>
      </div>
    </section>}

    <section className="section" aria-labelledby={id("services")}>
      <div className="container">
        <SectionHeading id={id("services")} kicker={focus ? "Services" : "Connected capabilities"} title={focus?.servicesTitle ?? "Four services. One clear customer journey."} intro={focus?.servicesIntro ?? "Build useful pages first, bring in the right local traffic, and measure completed enquiries rather than treating every click as a lead."}/>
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

    {industry.faqs && <section className="section" aria-labelledby={id("questions")}>
      <div className="container">
        <SectionHeading id={id("questions")} kicker="Before we begin" title={copy.faqTitle}/>
        <div className={styles.faq}>
          {industry.faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
      </div>
    </section>}

    <section className="section" aria-labelledby={id("cta")}>
      <div className={`container ${styles.cta}`} data-cta-position={focus ? "closing" : undefined}>
        <div>
          <p className="eyebrow">Discuss your project</p>
          <h2 id={id("cta")}>{copy.ctaTitle}</h2>
          <p>{copy.ctaCopy}</p>
        </div>
        <Link href={focus?.href ?? "/contact"} className="button button-primary">{focus?.action ?? "Start a project"} <ArrowIcon/></Link>
      </div>
    </section>
  </>;
}
