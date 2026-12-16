"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "@/components/ui/Icons";
import { studio, studioOrder, type StudioSlug } from "@/data/studio";
import { ProjectStage } from "./ProjectStage";
import s from "./Studio.module.css";

export function StudioViewer({slug,rotate=false,wide=false,priority=false}:{slug:StudioSlug;rotate?:boolean;wide?:boolean;priority?:boolean}) {
  const [current,setCurrent]=useState(slug);
  const [detail,setDetail]=useState(false);
  const item=studio[current];
  function shift(direction:number) {
    setCurrent(studioOrder[(studioOrder.indexOf(current)+direction+studioOrder.length)%studioOrder.length]);
    setDetail(false);
  }
  return <div className={s.viewer} role="group" aria-label={rotate?"Featured websites":item.title+" project views"}>
    <div className={s.frame}>
      <ProjectStage slug={current} priority={priority} detail={detail} wide={wide}/>
      <button className={s.switch} type="button" aria-pressed={detail} onClick={()=>setDetail(!detail)}>
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true"><circle cx="8" cy="8" r="5.8"/><path d="m12.2 12.2 5.6 5.6M5 8h6"/>{!detail&&<path d="M8 5v6"/>}</svg>{detail?"Overview":item.action}
      </button>
    </div>
    <div className={s.caption}>
      <div aria-live="polite" aria-atomic="true">
        {wide ? <span>{detail?item.detailAlt:"Project interface · Illustrative background"}</span> : <>
          <Link href={"/work/"+current}>{item.title} <ArrowIcon direction="up-right" size={16}/></Link>
          <span>{detail?item.action:item.label}</span>
        </>}
      </div>
      {rotate&&<div className={s.arrows}>
        <button type="button" onClick={()=>shift(-1)} aria-label="Previous project"><ArrowIcon direction="left" size={19}/></button>
        <button type="button" onClick={()=>shift(1)} aria-label="Next project"><ArrowIcon size={19}/></button>
      </div>}
    </div>
  </div>;
}
