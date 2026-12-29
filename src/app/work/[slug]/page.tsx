import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import styles from "@/components/portfolio/Studio.module.css";
import { isStudio, studio } from "@/data/studio";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects,getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import { resolveMedia } from "@/lib/media";
import { CaseGallery } from "@/components/ui/CaseGallery";
import { RoofingSystem } from "@/components/ui/RoofingSystem";
import { RoofingApproach } from "@/components/ui/RoofingApproach";
import { CaseStory } from "@/components/sections/CaseStory";
import { BunyanCaseStudy } from "@/components/sections/BunyanCaseStudy";
import { ClassicCrmCaseStudy } from "@/components/sections/ClassicCrmCaseStudy";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ArrowIcon } from "@/components/ui/Icons";
import { getProjectServiceLinks, orderProjectsForAuthority } from "@/data/project-service-links";
export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const project=getProject(slug);if(!project)return {};if(slug === "classic-kitchens-bathrooms-crm") return pageMetadata("Custom CRM for a Kitchen Company | Classic KB","How WD Marketing built a custom CRM with Meta lead ads, WhatsApp, calls, SMS and automation in one dashboard for a London kitchen company. No CRM subscription.","/work/classic-kitchens-bathrooms-crm",false,{src:"/images/projects/classic-kitchens-bathrooms/classic-crm-og.jpg",alt:"Classic Kitchens & Bathrooms custom CRM on a laptop and phone in a kitchen showroom"});if(slug === "bunyan-london") return pageMetadata("Construction Website Design | Bunyan London","Explore Bunyan London’s responsive construction website design, local SEO structure and quote-first user experience by WD Marketing.","/work/bunyan-london");if(slug === "floor-care-london") return pageMetadata("Floor Restoration Website | FloorCare London","Explore WD Marketing’s bespoke FloorCare London website, responsive UX, custom development, local SEO architecture and enquiry-focused design.","/work/floor-care-london");const description=project.headline.length<90?`${project.headline} See the strategy, deliverables and project context.`:project.headline;return pageMetadata(`${project.name} Case Study`,description,`/work/${slug}`);}
export default async function CaseStudyPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const project=getProject(slug);if(!project)notFound();
  const authorityProjects=orderProjectsForAuthority(projects);
  const position=authorityProjects.findIndex(item=>item.slug===slug);
  const next=authorityProjects[(position+1)%authorityProjects.length];
  const gallery=project.gallery.map(resolveMedia);
  // The hero now uses the actual website screen. Keep the old presentation in the gallery.
  if(slug==="mb-legacy-roofing")gallery.unshift(resolveMedia({src:project.image,alt:project.imageAlt,width:1800,height:1200}));
  const serviceLinks=getProjectServiceLinks(slug);
  const enquiry = slug==="exp-auto-parts" ? ["/contact?service=ecommerce","Plan my online shop"]
    : slug==="bunyan-london" ? ["/contact?service=website","Get my website quote"]
    : slug==="classic-kitchens-bathrooms-crm" ? ["/contact?service=crm","Discuss my tracking setup"]
    : slug==="marble-stone-polishing" ? ["/contact?service=google-ads","Plan my Google Ads campaign"]
    : isStudio(slug) ? ["/contact?service=website","Talk about a similar website"]
    : ["/contact","Discuss a similar project"];
  return <><Breadcrumbs items={[{label:"Work",href:"/work"},{label:project.name,href:`/work/${slug}`} ]}/>
    <section className={`case-hero ${styles.caseHero}`} data-case-study>
      <div className={`container ${styles.lead}`}>
        <div className={styles.folio}>
          <span>Selected work &nbsp; / &nbsp; {String(position+1).padStart(2,"0")}</span>
          <span>{project.location}</span>
        </div>
        <h1>{project.name}</h1>
        <div className={styles.summary}>
          <p>{project.headline}</p>
          <a href="#project-gallery">See the screens <ArrowIcon size={17}/></a>
        </div>
      </div>
      <ProjectVisual project={project} wide/>
    </section>
    <section className="section" data-reveal><div className="container case-grid"><aside><span>Sector</span><strong>{project.sector}</strong><span>Location</span><strong>{project.location}</strong><span>Scope</span><strong>{project.type}</strong>{serviceLinks.length>0&&<><span>Connected services</span><nav className="case-service-links" aria-label={`${project.name} connected services`}>{serviceLinks.map(item=><Link key={item.href} href={item.href}>{item.label}<ArrowIcon size={16}/></Link>)}</nav></>}{["sma-marble","stone-pro-worktops"].includes(slug) && <><span>Specialist sector</span><strong><Link href="/industries/stone-worktops">Marketing for worktop companies <ArrowIcon size={16}/></Link></strong></>}{["mb-legacy-roofing","km-capital-roofing"].includes(slug) && <><span>Roofing</span><strong><Link href="/industries/roofing">More roofing work <ArrowIcon size={16}/></Link></strong></>}{["classic-kitchens-bathrooms-crm","tim-paints-tiles"].includes(slug) && <><span>Kitchens &amp; bathrooms</span><strong><Link href="/industries/kitchens-bathrooms">More kitchen &amp; bathroom work <ArrowIcon size={16}/></Link></strong></>}{["floor-care-london","london-marble-stone","marble-stone-polishing"].includes(slug) && <><span>Floor &amp; stone restoration</span><strong><Link href="/industries/flooring-stone-restoration">Marketing for restoration companies <ArrowIcon size={16}/></Link></strong></>}{slug==="bunyan-london" && <><span>Construction</span><strong><Link href="/industries/construction">More construction work <ArrowIcon size={16}/></Link></strong></>}{["mb-legacy-roofing","km-capital-roofing","bunyan-london","prestige-painters","tim-paints-tiles","classic-kitchens-bathrooms-crm","floor-care-london"].includes(slug) && <><span>Specialist sector</span><strong><Link href="/industries/trades">Marketing for tradespeople <ArrowIcon size={16}/></Link></strong></>}</aside><article><p className="eyebrow">The challenge</p>{isStudio(slug) ? <><h2>{studio[slug].question}</h2><p style={{marginTop:20,lineHeight:1.7}}>{studio[slug].answer}</p></> : <h2>{project.challenge}</h2>}</article></div></section>
    {Boolean(project.metrics?.length||project.technology?.length)&&<section className="section case-proof-section" data-reveal><div className="container case-proof-grid">
      {Boolean(project.metrics?.length)&&<div data-case-metrics="true"><p className="eyebrow">Verified snapshot</p><div className="case-metrics">{project.metrics?.map(metric=><div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div></div>}
      {Boolean(project.technology?.length)&&<div data-case-technology="true"><p className="eyebrow">Production technology</p><ul className="case-technology">{project.technology?.map(item=><li key={item}>{item}</li>)}</ul></div>}
    </div></section>}
    {Boolean(project.verifiedResults?.length) && <section className="section case-proof-section" data-reveal aria-label="Documented campaign or project results"><div className="container">
      <p className="eyebrow">Documented results</p>
      <div className="case-metrics">{project.verifiedResults?.map(result => <div key={result.evidenceReference}>
        <strong>{result.value}</strong><span>{result.label}</span>
        <p><small>Source: {result.source} · Period: {result.period}</small></p>
        {result.context && <p><small>{result.context}</small></p>}
      </div>)}</div>
    </div></section>}
    <section className="section" data-reveal><div className="container case-columns"><div><h2 className="eyebrow">Strategy</h2>{project.strategy.map((item,index)=><div className="case-line" key={item}><span>0{index+1}</span><p>{item}</p></div>)}</div><div><h2 className="eyebrow">Deliverables</h2>{project.deliverables.map((item,index)=><div className="case-line" key={item}><span>0{index+1}</span><p>{item}</p></div>)}</div></div></section>
    {project.story && <CaseStory story={project.story} id={slug}/>}
    {slug === "bunyan-london" && <BunyanCaseStudy/>}
    {slug === "classic-kitchens-bathrooms-crm" && <ClassicCrmCaseStudy/>}
    <section className="section"><div className="container"><h2 id="project-gallery" className="h2 gallery-title">The experience</h2>{slug === "mb-legacy-roofing" && <RoofingSystem/>}<CaseGallery images={gallery} project={project.name}/></div></section>
    {slug === "mb-legacy-roofing" && <RoofingApproach/>}
    <section className="section"><div className="container"><div className="evidence-card"><p className="eyebrow">Measurement</p><h2>Evidence before claims.</h2><p>{project.evidence}</p></div><div className="related-navigation"><Link href={enquiry[0]} className="button button-primary">{enquiry[1]}<ArrowIcon direction="up-right" size={18}/></Link>{project.website&&<a href={project.website} target="_blank" rel="noreferrer">Visit live website<ArrowIcon direction="up-right" size={18}/></a>}<Link href={`/work/${next.slug}`}>Next project: {next.name}<ArrowIcon size={18}/></Link></div></div></section>
  </>;
}
