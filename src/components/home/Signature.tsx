"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { toggleMotionPreference, useMotionPreference } from "@/lib/motion-preferences";
import { Icon } from "@/components/ui/Icons";
import "./signature.css";

function Arrow() {
  return <svg className="sg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20 20 4M4 4h16v16"/></svg>;
}
function Mark() {
  return <svg className="sg-icon" aria-hidden="true" viewBox="0 0 20 14"><path strokeWidth="3.2" d="m2 2 5 10M9 5l3.5 7M13 2l5 10"/></svg>;
}
function SilkLayer({front=false}:{front?: boolean}) {
  const i=front?1:0;
  return <div aria-hidden="true" data-hero-stone="hero" className={front?"sg-art sg-front":"sg-art sg-back"}>
    <picture data-vein="">
      <source media="(max-width:720px)" srcSet={`/images/signature/silk-3${i}.webp`}/>
      <img src={`/images/signature/silk-0${i}.webp`} width="2160" height="1350" alt="" fetchPriority="high"/>
    </picture>
  </div>;
}

export function SignatureHero() {
  const {paused,enabled,reduced}=useMotionPreference();
  const host=useRef<HTMLElement>(null);
  useEffect(()=>{
    const section=host.current;
    if(!section||!enabled)return;
    let dispose:(()=>void)|undefined;
    let stopped=false;
    import("./silk").then(({animateSilk})=>{
      if(!stopped) dispose=animateSilk(section);
    }).catch(()=>{/* Static responsive layers stay visible if graphics are unavailable. */});
    return ()=>{stopped=true;dispose?.()};
  },[enabled]);
  return <section ref={host} className="sg-hero" data-cta-position="hero" data-home-hero aria-labelledby="home-title">
    <SilkLayer/>
    <div className="sg-label sg-kicker"><Mark/>Digital marketing agency <span>London<b>, UK</b></span></div>
    <h1 id="home-title" className="sg-art sg-title" aria-label="Be the one they call.">
      <svg className="sg-wide" viewBox="0 0 1440 900" aria-hidden="true">
        <text x="108" y="377" fontSize="199" letterSpacing="-13" textLength="894" lengthAdjust="spacingAndGlyphs">Be the one</text>{" "}
        <text x="457" y="554" fontSize="201" letterSpacing="-13" textLength="352" lengthAdjust="spacingAndGlyphs">they</text>{" "}
        <text className="sg-script" x="856" y="554" fontSize="218" letterSpacing="-13" textLength="343" lengthAdjust="spacingAndGlyphs">call.</text>
      </svg>
      <svg className="sg-narrow" viewBox="0 0 390 810" aria-hidden="true">
        <text x="24" y="229" fontSize="100" letterSpacing="-6" textLength="269" lengthAdjust="spacingAndGlyphs">Be the</text>{" "}
        <text x="22" y="311" fontSize="94" letterSpacing="-6" textLength="350" lengthAdjust="spacingAndGlyphs">one they</text>{" "}
        <text className="sg-script" x="102" y="403" fontSize="120" letterSpacing="-6" textLength="180" lengthAdjust="spacingAndGlyphs">call.</text>
      </svg>
    </h1>
    <SilkLayer front/>
    <div className="sg-lead">
      <p>Web design, SEO and paid advertising for UK<br className="sg-wide"/> service businesses that want more enquiries.</p>
      <a className="sg-textLink" href="#work"><i className="sg-round sg-down"><Arrow/></i><span>Explore our work</span></a>
    </div>
    <div className="sg-controls">
      <span className="sg-narrow">WD &nbsp; / &nbsp; LONDON</span>
      <button type="button" className="sg-pause" aria-pressed={paused} title={reduced?"Motion follows your device settings":paused?"Resume motion":"Pause motion"} aria-label={paused?"Resume motion":"Pause motion"} onClick={toggleMotionPreference}>
        <Icon name={paused?"play":"pause"}/>
      </button>
    </div>
  </section>;
}

const projects=[
  {key:"stone",slug:"stone-pro-worktops",type:"Websites",name:"Stone Pro Worktops",label:"Website / Product catalogue",photo:"stone-pro/stone-pro-worktops-website-desktop.webp",alt:"Stone Pro worktop catalogue and quotation request",story:"Choosing a worktop starts with colour and material. Visitors can browse the catalogue, compare options and request a quote for their kitchen.",service:"website"},
  {key:"bunyan",slug:"bunyan-london",type:"Websites",name:"Bunyan London",label:"Website / Project enquiries",photo:"bunyan-london/bunyan-london-construction-website-mockup.webp",alt:"Bunyan London’s construction website on desktop and mobile",story:"A homeowner planning a build needs to know who covers their area and how to get a quote. Bunyan’s homepage puts the building services next to an enquiry form that asks about the project and postcode.",service:"website"},
  {key:"classic",slug:"classic-kitchens-bathrooms-crm",type:"Systems",name:"Classic Kitchens & Bathrooms",label:"CRM / Sales pipeline · Demo data",photo:"classic-kitchens-bathrooms/classic-crm-pipeline.webp",alt:"Sales pipeline for kitchen projects with demonstration data",story:"A kitchen enquiry can involve several conversations before a quote. The team can see the stage of each enquiry and decide who needs a follow-up. The screen shows demonstration data.",service:"help"},
  {key:"exp",slug:"exp-auto-parts",type:"E-commerce",name:"EXP Auto Parts",label:"E-commerce / Parts search",photo:"exp-auto-parts/exp-auto-parts-ecommerce-desktop.webp",alt:"EXP Auto Parts vehicle search",story:"Customers need a part that fits their car. The store starts with the vehicle, so shoppers can narrow the catalogue by make and model before exploring parts.",service:"ecommerce"}
];
const filters=["All work","Websites","Systems","E-commerce"];
function ordinaryClick(e:MouseEvent){return !e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey}
export function SignatureWork(){
  const [filter,setFilter]=useState(filters[0]);
  const [item,select]=useState(projects[0]);
  const dialog=useRef<HTMLDialogElement>(null);
  const current=projects.filter(p=>filter===filters[0]||p.type===filter);
  return <section id="work" className="sg-work" data-cta-position="case_study" aria-labelledby="work-heading">
    <div className="sg-workIntro" data-reveal="">
      <div><div className="sg-label"><Mark/>Portfolio</div>
      <h2 data-display id="work-heading"><span>Selected <em>work.</em></span></h2></div>
      <div className="sg-filters" role="group" aria-label="Filter projects">{filters.map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
    </div>
    <div className="sr-only" role="status">{current.length} {current.length===1?"project":"projects"}</div>
    <div className={"sg-gallery"+(current.length===1?" sg-single":"")}>
    {current.map((p,i)=><a key={p.slug} className="sg-card" href={"/work/"+p.slug} aria-haspopup="dialog" aria-label={"View "+p.name+" project"} data-reveal="" data-reveal-media="true" data-reveal-order={i%2} onClick={e=>{
      if(!ordinaryClick(e)||!dialog.current?.showModal)return;
      e.preventDefault();select(p);dialog.current.showModal();dialog.current.scrollTop=0;
    }}>
      <span className="sg-image" data-project={p.key}>
        <img alt="" className="sg-bg" loading="lazy" src={"/images/studio/"+p.key+".webp"} width="1440" height="956"/>
        <img className="sg-preview" loading="lazy" src={"/images/projects/"+p.photo} alt={p.alt}/>
        <span className="sg-counter">0{projects.indexOf(p)+1} / 04</span>
      </span>
      <span className="sg-meta"><span><b>{p.name}</b><small>{p.label}</small></span><i className="sg-round"><Arrow/></i></span>
    </a>)}
    </div>
    <div className="sg-all"><Link className="sg-textLink" href="/work"><i className="sg-round"><Arrow/></i><span>View all projects</span></Link></div>
    <dialog className="sg-dialog" ref={dialog} aria-labelledby="sg-project-name" onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div><button type="button" className="sg-close sg-round" onClick={()=>dialog.current?.close()} aria-label="Close project">×</button>
        <img className="sg-detail" loading="lazy" alt={item.alt} src={"/images/projects/"+item.photo}/>
        <div className="sg-description">
          <div className="sg-label">{item.label}</div>
          <h2 id="sg-project-name">{item.name}</h2><p>{item.story}</p>
          <div className="sg-actions"><a className="sg-textLink" href={"/work/"+item.slug} onClick={e=>{if(ordinaryClick(e))dialog.current?.close()}}><i className="sg-round"><Arrow/></i><span>Full project</span></a>
          <a className="sg-outline" href={"/contact?service="+item.service} onClick={e=>{if(ordinaryClick(e))dialog.current?.close()}}>Discuss a similar project</a></div>
        </div>
      </div>
    </dialog>
  </section>;
}

const rows=[
  {name:"Web design & development",copy:"From a local service website to a searchable product catalogue, we design the path from a first visit to a quote request or a purchase.",links:[["Web design from £350","web-conversion"],["Online shops","ecommerce-web-design"]],icon:<><rect x="2" y="5" width="32" height="26" rx="4"/><path d="M2 13h32M13 13v18M7 9h1"/></>},
  {name:"Search engine optimisation",copy:"We check how Google sees your site, identify the services and locations customers search for, then improve the pages most likely to bring in relevant enquiries.",links:[["Explore SEO","seo"],["Local SEO","local-seo-london"]],icon:<><circle cx="14" cy="14" r="12"/><path d="m23 23 10 10M8 16l5-5 3 4 5-6"/></>},
  {name:"Google & Meta Ads",copy:"Reach people searching for a service on Google and show your work to potential customers on Facebook and Instagram. We connect campaigns to enquiry tracking so you can review lead quality.",links:[["Google Ads","paid-acquisition"],["Meta Ads","meta-ads"]],icon:<><circle cx="16" cy="20" r="14"/><circle cx="16" cy="20" r="7"/><path d="M16 20 33 3M24 3h9v9"/></>},
  {name:"Tracking & CRM",copy:"See which campaigns lead to calls, forms and sales. We connect your analytics and enquiry records so you can trace a job back to the first visit.",links:[["Tracking & CRM","growth-infrastructure"]],icon:<><rect x="3" y="19" width="6" height="13" rx="2"/><rect x="15" y="11" width="6" height="21" rx="2"/><rect x="27" y="3" width="6" height="29" rx="2"/></>}
];
export function SignatureServices(){
  const [open,setOpen]=useState(0);
  return <section className="sg-services" id="services" aria-labelledby="sg-services-title">
    <div className="sg-intro" data-reveal=""><div className="sg-label"><Mark/>Services</div>
      <h2 id="sg-services-title" data-display><span>What we <em>do.</em></span></h2>
      <p>Work directly with Wael, from the first conversation to launch and reporting.</p>
      <a href="#about" className="sg-textLink"><i className="sg-round"><Arrow/></i><span>Meet Wael</span></a>
    </div>
    <div className="sg-rows" data-reveal="">{rows.map((r,i)=><div className="sg-row" key={r.name}>
      <h3><button type="button" id={"sg-trigger"+i} aria-controls={"sg-panel"+i} aria-expanded={open===i} onClick={()=>setOpen(i===open?-1:i)}>
        <svg className="sg-icon" aria-hidden="true" viewBox="0 0 36 36">{r.icon}</svg><span>{r.name}</span><span className="sg-plus" aria-hidden="true"/>
      </button></h3>
      <div className={"sg-panel"+(open===i?" sg-open":"")} role="region" aria-labelledby={"sg-trigger"+i} id={"sg-panel"+i} inert={open!==i}>
        <div><p>{r.copy}</p>{r.links.map(([label,path])=><Link key={path} href={"/services/"+path}>{label}<Arrow/></Link>)}</div>
      </div>
    </div>)}</div>
  </section>;
}

const choices=[["website","Website"],["ecommerce","Online shop"],["seo","SEO"],["google-ads","Google Ads"],["meta-ads","Meta Ads"],["help","Help me choose"]];
export function SignatureClose(){
  const [service,setService]=useState("help");
  const [position,setPosition]=useState("closing");
  const dialog=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const open=()=>{
      if(!dialog.current?.showModal){location.href="/contact";return}
      setService("help");setPosition("header");dialog.current.showModal();
    };
    window.addEventListener("wd-brief",open);
    return ()=>window.removeEventListener("wd-brief",open);
  },[]);
  return <section id="start-a-project" className="sg-end" data-cta-position="closing" aria-labelledby="sg-talk">
    <div className="sg-endArt" aria-hidden="true"><img src="/images/signature/silk-footer.webp" alt="" width="2160" height="1350" loading="lazy"/></div>
    <div className="sg-label"><Mark/>New projects</div>
    <h2 id="sg-talk" data-display data-reveal=""><span>Let’s <em>talk.</em></span></h2>
    <button type="button" className="sg-cta" onClick={()=>{setPosition("closing");setService("help");dialog.current?.showModal()}}>Start a project <i><Arrow/></i></button>
    <dialog className="sg-dialog sg-brief" ref={dialog} aria-labelledby="sg-brief-title" data-cta-position={position} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div className="sg-description">
        <button className="sg-close sg-round" type="button" aria-label="Close brief" onClick={()=>dialog.current?.close()}>×</button>
        <div className="sg-label"><Mark/>Project enquiry</div>
        <h2 id="sg-brief-title">What do you <em>need?</em></h2>
        <p>Choose a starting point. Wael will review your brief and reply directly.</p>
        <div className="sg-choices" role="group" aria-label="Select one service">
          {choices.map(([id,name])=><button key={id} type="button" aria-pressed={service===id} onClick={()=>setService(id)}>{name}</button>)}
        </div>
        <a className="sg-cta" href={"/contact?service="+service} onClick={e=>{if(ordinaryClick(e))dialog.current?.close()}}>Continue to the form <i><Arrow/></i></a>
      </div>
    </dialog>
  </section>;
}
