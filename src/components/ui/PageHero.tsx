import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  intro: string;
  artwork?: ReactNode;
  actions?: ReactNode;
};

/** The poster stays in place until the first successful draw. */
export function StudioMark() {
  return <div data-wd-scene="mark" aria-hidden="true">
    <div className="wd-mark-shadow"/>
    <div className="wd-mark-poster"/>
    <canvas/>
  </div>;
}

export function PageHero({ eyebrow, title, accent, intro, artwork, actions }: PageHeroProps) {
  return (
    <section className="page-hero" data-wd-cover={artwork ? "project" : "studio"}>
      <div className="container">
        <div className="wd-cover-title">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}{accent ? <>{" "}<span>{accent}</span></> : null}</h1>
        </div>
        <div className="page-hero-intro"><p>{intro}</p>{actions}</div>
        {artwork ?? <StudioMark/>}
      </div>
    </section>
  );
}
