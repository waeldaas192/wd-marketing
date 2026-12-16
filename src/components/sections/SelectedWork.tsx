import { ProjectStage } from "@/components/portfolio/ProjectStage";
import { isStudio } from "@/data/studio";
import Link from "next/link";
import { projects } from "@/data/projects";
import { resolveMedia } from "@/lib/media";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/Icons";
import { orderProjectsForAuthority } from "@/data/project-service-links";
import styles from "./SelectedWork.module.css";
export function SelectedWork({ limit }: { limit?: number }) {
  const visibleProjects = limit ? projects.slice(0, limit) : orderProjectsForAuthority(projects);
  return <section id="work" className={styles.section} data-studio-section="work" aria-labelledby="work-heading"><div className="container">
    <SectionHeading id="work-heading" kicker="Selected work" title="Explore the projects." intro="See how customers find a product, ask for a price or book a visit. Open a case study for the original screens and the decisions behind them."/>
    <div className={styles.list}>{visibleProjects.map((project,index)=><article key={project.slug} className={styles.project} data-studio-card data-reveal>
      <div className={styles.copy} data-studio-project-copy><div><div className={styles.index}><span>{String(index+1).padStart(2,"0")}</span><span>{project.type}</span></div><h3 className={styles.name}>{project.name}</h3><p className={styles.headline}>{project.headline}</p></div><Link href={`/work/${project.slug}`} className={styles.link}>View case study <ArrowIcon/></Link></div>
      <div className={styles.media} data-studio-project-media>{isStudio(project.slug) ? <ProjectStage slug={project.slug}/> : <><MediaFrame asset={resolveMedia({src:project.image,alt:project.imageAlt,width:1800,height:1200})} label={project.name} fill/><span className={styles.corner}>WD / Case study</span></>}</div>
    </article>)}</div>
    {limit && projects.length > limit ? <Link href="/work" className={styles.link} style={{ marginTop: "2rem" }}>Explore all {projects.length} projects <ArrowIcon/></Link> : null}
  </div></section>;
}
