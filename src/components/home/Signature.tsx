"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { useMotionPreference } from "@/lib/motion-preferences";
import { LibraryIcon } from "@/components/ui/LibraryIcon";
import { playStoneStory } from "./stoneStory";
import "./signature.css";
import "./stoneStory.css";
import "./ribbon.css";

function Arrow() {
  return <svg className="sg-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 20 20 4M4 4h16v16"/></svg>;
}
function Mark() {
  return <svg className="sg-icon" aria-hidden="true" viewBox="0 0 20 14"><path strokeWidth="3.2" d="m2 2 5 10M9 5l3.5 7M13 2l5 10"/></svg>;
}
const sceneWork = [
  {"key":"stone","title":["Stone Pro","Worktops"],"subtitle":"Web design & product catalogue","link":"/work/stone-pro-worktops","stop":9.4},
  {"key":"exp","title":["EXP Auto","Parts"],"subtitle":"E-commerce & parts search","link":"/work/exp-auto-parts","stop":15.44},
  {"key":"bunyan","title":["Bunyan","London"],"subtitle":"Construction website & enquiries","link":"/work/bunyan-london","stop":21.15},
  {"key":"classic","title":["Classic Kitchens","& Bathrooms"],"subtitle":"Sales CRM · Demo data","link":"/work/classic-kitchens-bathrooms-crm","stop":26.96},
  {"key":"floor","title":["FloorCare","London"],"subtitle":"Floor restoration & lead generation","link":"/work/floor-care-london","stop":30.15},
  {"key":"london","title":["London","Marble Stone"],"subtitle":"Stone restoration & search","link":"/work/london-marble-stone","stop":33.45},
  {"key":"sma","title":["SMA","Marble"],"subtitle":"Kitchen worktops & quote requests","link":"/work/sma-marble","stop":36.75},
  {"key":"mb","title":["MB Legacy","Roofing"],"subtitle":"Website migration & local SEO","link":"/work/mb-legacy-roofing","stop":40.05},
  {"key":"polish","title":["Marble & Stone","Polishing London"],"subtitle":"Service pages & enquiries","link":"/work/marble-stone-polishing","stop":43.35},
  {"key":"amici","title":["Amici Executive","Assistants"],"subtitle":"Web design & service enquiries","link":"/work/amici-executive-assistants","stop":46.65},
  {"key":"capital","title":["K&A Capital","Roofing"],"subtitle":"Web design & quote requests","link":"/work/km-capital-roofing","stop":49.95},
  {"key":"tim","title":["TIM Paints","& Tiles"],"subtitle":"Bathrooms & local enquiries","link":"/work/tim-paints-tiles","stop":53.25},
  {"key":"prestige","title":["Prestige","Painters"],"subtitle":"Painting & decorating website","link":"/work/prestige-painters","stop":56.55},
  {"key":"naranj","title":["Naranj","Restaurant"],"subtitle":"Hospitality & web design","link":"/work/naranj-glasgow","stop":59.85}
];

export function SignatureHero() {
  const {enabled}=useMotionPreference();
  const track=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const node=track.current;
    if(!node || !enabled) return;
    const media=window.matchMedia("(min-height: 480px) and (forced-colors: none)");
    let dispose:(()=>void)|undefined;
    let unmounted=false;
    function sync() {
      if(!media.matches){dispose?.();dispose=undefined;return;}
      import("./ribbon").then(({mountRibbon})=>{
        if(!unmounted && media.matches && node && !dispose) dispose=mountRibbon(node);
      }).catch(()=>{ /* The initial artwork and direct links work without WebGL. */ });
    }
    sync();
    media.addEventListener("change",sync);
    return ()=>{unmounted=true;media.removeEventListener("change",sync);dispose?.()};
  },[enabled]);

  return <>
        <div className="wd-visual" data-hero-stone="hero" aria-hidden="true">
          <picture data-vein="">
            <source media="(max-aspect-ratio: 103/100)" srcSet="/wd-scene-v1/mobile-intro.webp"/>
            <img src="/wd-scene-v1/desktop-intro.webp" width="1440" height="810" fetchPriority="high" alt=""/>
          </picture>
          <canvas />
        </div>
    <section className="sg-hero wd-opening" data-cta-position="hero" data-home-hero aria-labelledby="home-title">
    <div ref={track} className="wd-track" data-ribbon="" data-chapter="0">
      <div className="wd-frame">
        <div className="sg-mast wd-intro" data-part="0">
          <div className="wd-title">
            <div className="sg-kicker sg-heroKicker"><span/><b>London, UK</b><i>Web design, SEO &amp; paid ads agency in London</i></div>
            <h1 id="home-title" className="sg-headline" data-display>
              <span>Be the one</span>{" "}<span>they call<em>.</em></span>
            </h1>
          </div>
          <div className="sg-lead">
            <p>Web design, SEO and paid ads<br className="wd-break"/> for UK service businesses.</p>
            <div className="sg-heroActions">
              <Link className="sg-cta" href="/contact">Get a quote <i><Arrow/></i></Link>
              <a className="sg-textLink" href="#work" data-seek="9.4"><span>Explore our work</span><i className="sg-down"><Arrow/></i></a>
            </div>
          </div>
        </div>
        <div className="wd-other wd-mini" data-part="projects">
          <a href="#home-title" data-seek="0" aria-label="WD Marketing home"><img width="720" height="356" alt="" src="/images/brand/wd-marketing-ribbon-mark.png"/>WD Marketing</a>
          <Link className="wd-action" href="/contact">Get a quote <Arrow/></Link>
        </div>
        {sceneWork.map((item,i)=><div key={item.key} className="wd-other wd-case" data-part={i+1} data-project-scene={item.key} data-size={item.title.join(" ").length > 19 ? "long" : item.title.join(" ").length>15?"medium":"short"}>
          <div className="wd-label">Selected work <span>/&nbsp; {String(i+1).padStart(2,"0")}</span></div>
          <h2 data-display><span>{item.title[0]}</span>{" "}<span>{item.title[1]}</span></h2>
          <p>{item.subtitle}</p>
          <Link className="wd-action wd-view" aria-label={"View project — "+item.title.join(" ")} href={item.link}>View project <Arrow/></Link>
          {i+1 < sceneWork.length ? <a href="#work" className="wd-next" data-seek={sceneWork[i+1].stop}>↓ &nbsp; Next project</a> :
          <a href="#services" className="wd-next">↓ &nbsp; Services</a>}
        </div>)}
        <a className="wd-other wd-index-link" href="#services">Services <span aria-hidden="true">↓</span></a>
        <a className="wd-other wd-counter" href="/work" aria-label="View all 14 projects">
          <span aria-hidden="true">00</span><i aria-hidden="true"/>14
        </a>
      </div>
    </div>
    <div className="sg-controls">
      <h2 id="work-heading"><span>Selected work</span></h2><i aria-hidden="true"/>
    </div>
  </section>
  </>;
}

const projects=[
  {key:"stone",slug:"stone-pro-worktops",type:"Websites",name:"Stone Pro Worktops",label:"Web design & product catalogue",note:"From a stone sample to a kitchen quote.",photo:"stone-pro/stone-pro-worktops-website-desktop.webp",alt:"Stone Pro worktop catalogue and quotation request",story:"Choosing a worktop starts with colour and material. Visitors can browse the catalogue, compare options and request a quote for their kitchen.",service:"website"},
  {key:"bunyan",slug:"bunyan-london",type:"Websites",name:"Bunyan London",label:"Web design & enquiries",note:"A first conversation about a London home.",photo:"bunyan-london/bunyan-london-construction-website-mockup.webp",alt:"Bunyan London’s construction website on desktop and mobile",story:"A homeowner planning a build needs to know who covers their area and how to get a quote. Bunyan’s homepage puts the building services next to an enquiry form that asks about the project and postcode.",service:"website"},
  {key:"classic",slug:"classic-kitchens-bathrooms-crm",type:"Systems",name:"Classic Kitchens & Bathrooms",label:"Sales CRM · Demo data",note:"See which kitchen quotes need a follow-up.",photo:"classic-kitchens-bathrooms/classic-crm-pipeline.webp",alt:"Sales pipeline for kitchen projects with demonstration data",story:"A kitchen enquiry can involve several conversations before a quote. The team can see the stage of each enquiry and decide who needs a follow-up. The screen shows demonstration data.",service:"help"},
  {key:"exp",slug:"exp-auto-parts",type:"E-commerce",name:"EXP Auto Parts",label:"E-commerce & parts search",note:"Find the right part by make and model.",photo:"exp-auto-parts/exp-auto-parts-ecommerce-desktop.webp",alt:"EXP Auto Parts vehicle search",story:"Customers need a part that fits their car. The store starts with the vehicle, so shoppers can narrow the catalogue by make and model before exploring parts.",service:"ecommerce"}
];
const filters=["All work","Websites","Systems","E-commerce"];
function ordinaryClick(e:MouseEvent){return !e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey}
const stoneSteps = [
  ["Samples", "Stone samples with different colours and veining."],
  ["Catalogue", "A colour gallery for comparing kitchen worktops."],
  ["Website", "The Stone Pro website on desktop and mobile."]
] as const;

function StoneFeature({ open }: { open: (e: MouseEvent) => void }) {
  const project = projects[0];
  const { enabled } = useMotionPreference();
  const card = useRef<HTMLElement>(null);
  const player = useRef<ReturnType<typeof playStoneStory> | null>(null);
  const [chapter, select] = useState(2);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    // One slow or failed illustration must not block the other views.
    const images = Array.from(card.current!.querySelectorAll("img"));
    const onError = (event: Event) => { (event.currentTarget as HTMLImageElement).hidden = true; };
    for (const img of images) {
      img.addEventListener("error", onError);
      if (img.complete && !img.naturalWidth) img.hidden = true;
    }
    return () => images.forEach(img => img.removeEventListener("error", onError));
  }, []);

  useEffect(() => {
    const node = card.current;
    if (!node || !enabled || !window.IntersectionObserver || !window.ResizeObserver) return;
    const instance = playStoneStory(node, select);
    player.current = instance;
    return () => { instance.dispose(); player.current = null; };
  }, [enabled]);

  return (
    <article ref={card} className="sg-card sg-story" data-case="stone" data-step={chapter} aria-labelledby="stone-name">
      <div className="sg-image" data-project="stone" aria-hidden="true">
        <img alt="" className="sg-bg" decoding="async" width="1440" height="956"
          srcSet="/images/studio/stone-small.webp 720w, /images/studio/stone.webp 1440w"
          sizes="(max-width: 760px) 105vw, 92vw" src="/images/studio/stone.webp"/>
        <div className="sg-device">
          <div className="sg-frame">
            <svg className="sg-drawing" viewBox="0 0 480 300" fill="none" stroke="currentColor" aria-hidden="true">
              <path className="sg-marks" d="M0 24V0H24M456 0H480V24M480 276V300H456M24 300H0V276M230 150H250M240 140V160"/>
              <g className="sg-wire">
                <rect pathLength="1" x="1" y="1" width="478" height="298" rx="5"/>
                <path pathLength="1" d="M1 42H479M1 209H479M1 246H479M23 21H74M266 21H334M347 21H385M399 21H456M23 77H148M23 100H211M23 121H171M23 146H153"/>
                <rect pathLength="1" x="23" y="164" width="72" height="22" rx="2"/>
                <path pathLength="1" d="M24 298V260H124V298M135 298V260H235V298M246 298V260H346V298M357 298V260H457V298"/>
              </g>
            </svg>
            <div className="sg-display">
              <img className="sg-screen" alt="" decoding="async" width="1440" height="900"
                src={"/images/projects/" + project.photo}/>
              <img className="sg-catalogue" alt="" decoding="async" fetchPriority="low" width="1440" height="900"
                src="/images/projects/stone-pro/stone-pro-worktops-colour-gallery.webp"/>
            </div>
          </div>
          <img className="sg-handset" src="/images/projects/stone-pro/stone-pro-worktops-mobile-experience.webp"
            alt="" decoding="async" width="390" height="844"/>
        </div>
      </div>
      <div className="sg-meta">
        <span className="sg-caption">
          <small>{project.label}</small><b id="stone-name">{project.name}</b>
          <span className="sg-caseNote">{project.note}</span>
        </span>
        <a className="sg-openCase" href={"/work/" + project.slug} aria-haspopup={hydrated ? "dialog" : undefined}
          aria-label={"View project: " + project.name} onClick={open}>
          <span>View project</span><Arrow/>
        </a>
      </div>
      <div className="sg-chapters" role="group" aria-label="Stone Pro project views" data-ready={hydrated}>
        {stoneSteps.map(([label], i) => (
          <button key={label} type="button" aria-pressed={chapter === i} aria-describedby={"stone-view-" + i}
            onClick={(event) => {
              // Keyboard focus can scroll a button out from under the mobile
              // action bar. Finish that move before recording the manual step.
              if (event.detail === 0) {
                event.currentTarget.scrollIntoView({block:"center",inline:"nearest",behavior:"instant"});
              }
              if (player.current) player.current.go(i);
              else select(i);
            }}>
            <span aria-hidden="true">0{i + 1}</span>{label}
          </button>
        ))}
      </div>
      {stoneSteps.map(([label, description], i) => <span key={label} id={"stone-view-" + i} hidden>{description}</span>)}
    </article>
  );
}

export function SignatureWork(){
  const {enabled}=useMotionPreference();
  const directory=useRef<HTMLDetailsElement>(null);
  useEffect(()=>{
    const box=directory.current;
    if(!box) return;
    const media=window.matchMedia("(min-height: 480px) and (forced-colors: none)");
    const update=()=>{box.open=!enabled||!media.matches||location.hash==="#work"};
    update();
    media.addEventListener("change",update);
    window.addEventListener("hashchange",update);
    return ()=>{media.removeEventListener("change",update);window.removeEventListener("hashchange",update)};

  },[enabled]);
  const [filter,setFilter]=useState(filters[0]);
  const [item,select]=useState(projects[0]);
  const dialog=useRef<HTMLDialogElement>(null);
  const openProject = (e: MouseEvent, project: typeof projects[number]) => {
    if (!ordinaryClick(e) || !dialog.current?.showModal) return;
    e.preventDefault();
    select(project);
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
  };
  const current=projects.filter(p=>filter===filters[0]||p.type===filter);
  return <section id="work" className="wd-index" data-cta-position="case_study" aria-labelledby="work-heading">
    <details ref={directory} data-project-directory="" open>
      <summary>Four featured projects <i className="wd-disclosure-mark" aria-hidden="true"/></summary>
      <div className="sg-work">
    <div className="sg-filters" role="group" aria-label="Filter projects">
      {filters.map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}
    </div>
    <div className="sr-only" role="status">{current.length} {current.length===1?"project":"projects"}</div>
    <div className="sg-gallery" data-count={current.length}>
    {current.map((p,i)=>p.key==="stone" ? (
      <StoneFeature key={p.slug} open={e=>openProject(e,p)}/>
    ) : <a key={p.slug} className="sg-card" data-case={p.key} href={"/work/"+p.slug} aria-haspopup="dialog" data-reveal="" data-reveal-media="true" data-reveal-order={i%2} onClick={e=>openProject(e,p)}>
      <span className="sg-image" data-project={p.key}>
        <img alt="" className="sg-bg" loading={i===0?"eager":"lazy"} decoding="async" srcSet={"/images/studio/"+p.key+"-small.webp 600w, /images/studio/"+p.key+".webp 1440w"} sizes={i===0?"92vw":"(max-width: 760px) 90vw, 30vw"} src={"/images/studio/"+p.key+".webp"} width="1440" height="956"/>
        {i===0 && <span className="sg-device">
          <img className="sg-screen" src={"/images/projects/"+p.photo} alt="" decoding="async"/>
        </span>}
      </span>
      <span className="sg-meta">
        <span className="sg-caption"><small>{p.label}</small><b>{p.name}</b>
          {i===0 && <span className="sg-caseNote">{p.note}</span>}
        </span>
        <span className="sg-openCase">{i===0 && <span>View project</span>}<Arrow/></span>
      </span>
    </a>)}
    </div>
    <div className="sg-all"><Link className="sg-textLink" href="/work"><span>View all projects</span><Arrow/></Link></div>
    <dialog className="sg-dialog" ref={dialog} aria-labelledby="sg-project-name" onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div><button type="button" className="sg-close sg-round" onClick={()=>dialog.current?.close()} aria-label="Close project"><svg className="sg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button>
        <img className="sg-detail" loading="lazy" alt={item.alt} src={"/images/projects/"+item.photo}/>
        <div className="sg-description">
          <div className="sg-label">{item.label}</div>
          <h2 id="sg-project-name">{item.name}</h2><p>{item.story}</p>
          <div className="sg-actions"><a className="sg-textLink" href={"/work/"+item.slug} onClick={e=>{if(ordinaryClick(e))dialog.current?.close()}}><i className="sg-round"><Arrow/></i><span>View case study</span></a>
          <a className="sg-outline" href={"/contact?service="+item.service} onClick={e=>{if(ordinaryClick(e))dialog.current?.close()}}>Discuss a similar project</a></div>
        </div>
      </div>
    </dialog>
      </div>
    </details>
  </section>;
}

const rows = [
  {
    name: "Web design & development", icon: "panels-top-left",
    copy: "Give customers a way to choose a product, check your work and request a quote. For Stone Pro, that meant starting with the colour of the worktop.",
    links: [["Web design from £350","web-conversion"],["Online shops","ecommerce-web-design"],["Conversion optimisation","conversion-rate-optimisation"]]
  },
  {
    name: "Search engine optimisation", icon: "search",
    copy: "A homeowner searching for marble floor restoration in London needs to see the finish you can achieve. I build pages around the service, the area and evidence from your jobs.",
    links: [["Organic search","seo"],["Local SEO","local-seo-london"],["Technical SEO","technical-seo-london"]]
  },
  {
    name: "Google & Meta Ads", icon: "megaphone",
    copy: "I match each ad to a service and a landing page, then review the calls and forms with you. We look at which enquiries were in your area and worth quoting for.",
    links: [["Google Ads","paid-acquisition"],["Meta Ads","meta-ads"]]
  },
  {
    name: "Tracking & CRM", icon: "workflow",
    copy: "Follow a lead from the first form submission to a quote and a decision. Your team can see which customer needs a call, what was agreed and which campaign brought them in.",
    links: [["Tracking and CRM","growth-infrastructure"]]
  }
] as const;

export function SignatureServices(){
  const [open,setOpen]=useState(0);
  return <section className="sg-services" id="services" aria-labelledby="sg-services-title">
    <div className="sg-intro" data-reveal="">
      <span className="sg-sectionTag">Services</span>
      <h2 id="sg-services-title" data-display><span>How I can help.</span></h2>
      <p>You can start with one service. I’ll show you where customers find you, what they see and how they get in touch.</p>
      <a href="#about" className="sg-textLink"><span>Meet Wael</span><i className="sg-down"><Arrow/></i></a>
    </div>
    <div className="sg-rows" data-reveal="">{rows.map((r,i)=>{
      const expanded=open===i;
      return <div className="sg-row" key={r.name}>
        <h3>
          <button type="button" id={"sg-trigger"+i} aria-controls={"sg-panel"+i} aria-expanded={expanded}
            onClick={()=>setOpen(previous=>previous===i?-1:i)}>
            <LibraryIcon name={r.icon}/><span>{r.name}</span><i className="wd-disclosure-mark" aria-hidden="true"/>
          </button>
        </h3>
        <div className="sg-panel" role="region" aria-labelledby={"sg-trigger"+i} id={"sg-panel"+i} inert={!expanded} aria-hidden={!expanded}>
          <div><div className="sg-panelBody"><p>{r.copy}</p>
            <div className="sg-panelLinks">{r.links.map(([label,path])=>
              <Link key={path} href={"/services/"+path}>{label}<Arrow/></Link>)}</div>
          </div></div>
        </div>
      </div>;
    })}</div>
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

    <span className="wd-sign-off">London, UK</span>
    <h2 id="sg-talk" data-display data-reveal=""><span>Let’s talk.</span></h2>
    <p>Which jobs would you like more of?</p>
    <div className="wd-sign-slot" aria-hidden="true"/>
    <a className="wd-direct" href="mailto:hello@wdmarketing.co.uk">hello@wdmarketing.co.uk</a>
    <button type="button" aria-haspopup="dialog" aria-describedby="enquiry-next" className="sg-cta" onClick={()=>{setPosition("closing");setService("help");dialog.current?.showModal()}}>Start a project <i><Arrow/></i></button>
    <small id="enquiry-next">Choose a service and send a short brief. Wael replies directly.</small>
    <dialog className="sg-dialog sg-brief" ref={dialog} aria-labelledby="sg-brief-title" data-cta-position={position} onClick={e=>{if(e.target===dialog.current)dialog.current?.close()}}>
      <div className="sg-description">
        <button className="sg-close sg-round" type="button" aria-label="Close brief" onClick={()=>dialog.current?.close()}><svg className="sg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button>
        <div className="sg-label"><Mark/>Project enquiry</div>
        <h2 id="sg-brief-title">What do you need?</h2>
        <p>Choose the service you’re interested in. You can change it on the next page.</p>
        <div className="sg-choices" role="group" aria-label="Select one service">
          {choices.map(([id,name])=><button key={id} type="button" aria-pressed={service===id} onClick={()=>setService(id)}>{name}</button>)}
        </div>
        <a className="sg-cta" href={"/contact?service="+service} onClick={e=>{if(ordinaryClick(e))dialog.current?.close()}}>Continue to the form <i><Arrow/></i></a>
        <small>No payment or booking is made here.</small>
      </div>
    </dialog>
  </section>;
}
