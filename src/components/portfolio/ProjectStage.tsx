import Image from "next/image";
import { studio, studioScreen, type StudioSlug } from "@/data/studio";
import s from "./Studio.module.css";

type Props = { slug: StudioSlug; priority?: boolean; wide?: boolean; detail?: boolean };

export function ProjectStage({slug,priority=false,wide=false,detail=false}: Props) {
  const item = studio[slug];
  const sizes = wide ? "(max-width: 1300px) 94vw, 1200px" : "(max-width: 860px) 94vw, 720px";
  const screen = item.art === "bunyan" ? "/wd-scene-v2/bunyan-site.webp" : studioScreen(item.screen);
  const phone = item.art === "bunyan" ? "/wd-scene-v2/bunyan-phone.webp"
    : item.art === "classic" ? "/wd-scene-v2/classic-automations.webp"
    : "phone" in item ? studioScreen(item.phone) : null;
  return <div data-project-art={item.art} data-project-reel className={s.stage}>
    <picture>
      <source media="(max-width: 680px)" srcSet={"/images/studio/"+item.art+"-small.webp"}/>
      <Image className={s.photo} src={"/images/studio/"+item.art+".webp"} width={1440} height={960} alt="" priority={priority} sizes={sizes}/>
    </picture>
    <div className={s.shade}/>
    {detail ? <div className={s.closeup}>
      <Image src={studioScreen(item.detail)} width={1800} height={1200} alt={item.detailAlt} sizes={sizes}/>
    </div> : <div className={s.canvas} data-paired={phone ? "" : undefined}>
      <div className={s.browser} data-device>
        <div className={s.viewport}><Image src={screen} priority={priority} width={1800} height={1200} alt={item.alt} sizes={sizes}/></div>
      </div>
      {phone && <div className={s.phone}><Image src={phone} width={450} height={940} alt="" sizes="200px" priority={priority}/></div>}
    </div>}
  </div>;
}
