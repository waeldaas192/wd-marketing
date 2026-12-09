import type { ProjectStory } from "@/data/projects";

export function CaseStory({ story, id }: { story: ProjectStory; id: string }) {
  const headingId = `${id}-story-heading`;
  return <section className="section" aria-labelledby={headingId} data-reveal>
    <div className="container case-story" style={{maxWidth:"900px"}}>
      <p className="eyebrow">{story.eyebrow}</p>
      <h2 id={headingId} className="h2">{story.title}</h2>
      <p>{story.intro}</p>
      {story.sections.map(section => <div key={section.heading}>
        <h3>{section.heading}</h3>
        <p>{section.body}</p>
      </div>)}
    </div>
  </section>;
}
