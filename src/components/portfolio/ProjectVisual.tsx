import type { Project } from "@/data/projects";
import { isStudio } from "@/data/studio";
import { resolveMedia } from "@/lib/media";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ProjectStage } from "./ProjectStage";
import { StudioViewer } from "./StudioViewer";
import s from "./Studio.module.css";

// These projects use promotional composites in their galleries. Use the actual
// interface captures from the home scene on the moving screen, never a device inside a device.
const screens: Record<string, {src: string; alt: string}> = {
  "floor-care-london": {
    src: "/images/projects/floor-care-london/homepage.webp",
    alt: "FloorCare London’s service homepage with floor restoration and enquiry options",
  },
  "mb-legacy-roofing": {
    src: "/images/projects/roofing/mb-legacy-roofing-website-desktop.webp",
    alt: "MB Legacy Roofing’s website for London roofing services",
  },
};

export function ProjectVisual({ project, wide = false }: { project: Project; wide?: boolean }) {
  const { slug } = project;
  if (isStudio(slug)) {
    return wide ? <StudioViewer key={slug} slug={slug} wide priority/> : <ProjectStage slug={slug}/>;
  }
  const screen = screens[slug] ?? { src: project.image, alt: project.imageAlt };
  const asset = resolveMedia({ ...screen, width: 1800, height: 1200 });
  return <div className={s.stage} data-project-reel data-project-art={slug}>
    <div className={s.fold} aria-hidden="true"/>
    <div className={s.shade}/>
    <div className={s.canvas}>
      <div className={s.browser} data-device>
        <MediaFrame asset={asset} label={project.name} priority={wide}
          sizes={wide ? "(max-width: 760px) 90vw, 1040px" : "(max-width: 820px) 88vw, 690px"}/>
      </div>
    </div>
  </div>;
}
