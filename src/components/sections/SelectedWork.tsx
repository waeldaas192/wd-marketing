import Link from "next/link";
import { ProjectVisual } from "@/components/portfolio/ProjectVisual";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowIcon } from "@/components/ui/Icons";
import { orderProjectsForAuthority } from "@/data/project-service-links";
import styles from "./SelectedWork.module.css";

export function SelectedWork({ limit }: { limit?: number }) {
  const visibleProjects = limit ? projects.slice(0, limit) : orderProjectsForAuthority(projects);
  return <section id="work" className={styles.section} data-studio-section="work" aria-labelledby="work-heading">
    <div className="container">
      {limit
        ? <SectionHeading id="work-heading" kicker="Selected work" title="Explore the projects." intro="See how customers find a product, ask for a price or book a visit. Open a case study for the original screens and the decisions behind them."/>
        : <h2 id="work-heading" className={styles.heading}>Explore the projects <span>{String(visibleProjects.length).padStart(2,"0")}</span></h2>}
      <div className={styles.list}>
        {visibleProjects.map((project,index)=><article key={project.slug} className={styles.project} data-studio-card data-reveal>
          <div className={styles.copy} data-studio-project-copy>
            <div className={styles.index}>
              <span>{String(index+1).padStart(2,"0")}</span><span>{project.type}</span>
            </div>
            <h3 className={styles.name}>{project.name}</h3>
            <p className={styles.headline}>{project.headline}</p>
            <Link href={`/work/${project.slug}`} className={styles.link} aria-label={`View case study for ${project.name}`}>View case study <ArrowIcon direction="up-right"/></Link>
          </div>
          <div className={styles.media} data-studio-project-media><ProjectVisual project={project}/></div>
        </article>)}
      </div>
      {limit && projects.length > limit ? <Link href="/work" className={styles.link}>Explore all {projects.length} projects <ArrowIcon/></Link> : null}
    </div>
  </section>;
}
