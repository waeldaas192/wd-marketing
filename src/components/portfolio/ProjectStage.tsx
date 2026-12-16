import Image from "next/image";
import { studio, studioScreen, type StudioSlug } from "@/data/studio";
import s from "./Studio.module.css";

type Props = { slug: StudioSlug; priority?: boolean; wide?: boolean; detail?: boolean };
export function ProjectStage({slug,priority=false,wide=false,detail=false}: Props) {
  const item=studio[slug];
  const sizes=wide ? "(max-width: 1300px) 94vw, 1200px" : "(max-width: 860px) 94vw, 650px";
  return <div data-project-art={item.art} className={s.stage}>
    <picture>
      <source media="(max-width: 680px)" srcSet={"/images/studio/"+item.art+"-small.webp"}/>
      <Image className={s.photo} src={"/images/studio/"+item.art+".webp"} width={1440} height={960} alt="" priority={priority} sizes={sizes}/>
    </picture>
    <div className={s.shade}/>
    {detail ? <div className={s.closeup}>
      <Image src={studioScreen(item.detail)} width={1800} height={1200} alt={item.detailAlt} sizes={sizes}/>
    </div> : <div className={s.canvas}>
      <div className={s.browser}>
        <div className={s.chrome} aria-hidden="true"><i/><i/><i/><b/></div>
        <div className={s.viewport}><Image src={studioScreen(item.screen)} priority={priority} width={1800} height={1200} alt={item.alt} sizes={sizes}/></div>
      </div>
      {"phone" in item && <div className={s.phone}><Image src={studioScreen(item.phone)} width={900} height={1200} alt="" sizes="200px" priority={priority}/></div>}
    </div>}
  </div>;
}
