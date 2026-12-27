"use client";
import Link from "next/link";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { connectionPort, JOURNEY_MOTION, type JourneyPoint } from "@/lib/journey-motion";
import { useMotionPreference } from "@/lib/motion-preferences";
import { ArrowIcon } from "./Icons";
import styles from "./GrowthEngine.module.css";

const stages = [
  { title: "Search", heading: "A homeowner searches for white quartz.", copy: "A page about white quartz worktops shows the finishes available and where the supplier can fit them.", href: "/services/seo", link: "See how SEO works", icon: "search" },
  { title: "Traffic", heading: "The ad leads to the right collection.", copy: "A search for white quartz should take the customer straight to white quartz, saving a second search through the full catalogue.", href: "/services/paid-acquisition", link: "Explore Google Ads", icon: "traffic" },
  { title: "Experience", heading: "Two finishes make the shortlist.", copy: "Clear photos help the customer compare the veining. Each colour has a direct route to a quote.", href: "/services/web-conversion", link: "Explore web design", icon: "experience" },
  { title: "Enquiry", heading: "The fitter gets a useful brief.", copy: "The customer can share the finish, kitchen dimensions and postcode so the supplier knows what to price.", href: "/services/conversion-rate-optimisation", link: "Improve enquiry forms", icon: "enquiry" },
  { title: "Revenue", heading: "Which enquiries became jobs?", copy: "Recording the outcome of each quote in a CRM lets the supplier compare booked work with the cost of each campaign.", href: "/services/growth-infrastructure", link: "Explore tracking and CRM", icon: "revenue" }
] as const;
type IconName = (typeof stages)[number]["icon"];
function StageIcon({ name }: { name: IconName }) {
  return <svg data-icon-glyph viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {name === "search" && <><circle data-glyph-part="lens" cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/></>}
    {name === "traffic" && <><path d="M4 19h16"/><path data-glyph-part="bar" d="M6 15v-4"/><path data-glyph-part="bar" d="M12 15V7"/><path data-glyph-part="bar" d="M18 15V3"/></>}
    {name === "experience" && <><rect data-glyph-part="screen" x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></>}
    {name === "enquiry" && <><path d="M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 3V6a2 2 0 0 1 2-2Z"/><path data-glyph-part="message" d="M7 9h10"/><path data-glyph-part="message" d="M7 13h6"/></>}
    {name === "revenue" && <><path data-glyph-part="trend" d="M3 17 9 11l4 3 8-10m-6 0h6v6"/><path d="M3 21h18"/></>}
  </svg>;
}
const { slide: SLIDE_MS, settle: SETTLE_MS } = JOURNEY_MOTION;
export function GrowthEngine() {
  const id = useId();
  const figure = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const settledIcon = useRef(0);
  const receiver = useRef<SVGRectElement>(null);
  const detail = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const prior = useRef(0);
  const slideAnimations = useRef<Animation[]>([]);
  const [receiving, setReceiving] = useState<number | null>(null);
  const filterId = `wd-liquid-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [points, setPoints] = useState<JourneyPoint[]>([]);
  const [selected, setSelected] = useState(0);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const manualY = useRef<number | null>(null);
  const travelling = receiving !== null;
  const { enabled } = useMotionPreference();
  const sceneEnabled = enabled && inView && pageVisible;
  const vertical = points.length > 1 && Math.abs(points[1].y-points[0].y) > Math.abs(points[1].x-points[0].x);
  const dock = points[selected] ? connectionPort(points[selected], vertical) : null;
  useEffect(() => {
    const element = figure.current, track = rail.current;
    if (!element || !track) return;
    const measure = () => {
      const origin = track.getBoundingClientRect();
      const next = buttons.current.map(button => {
        const icon = button?.querySelector<HTMLElement>('[data-stage-icon]');
        const rect = button?.getBoundingClientRect();
        // Layout offsets ignore hover/arrival transforms on the visual icon.
        const size = icon?.offsetWidth || 58;
        return { x: rect ? rect.left-origin.left+(icon?.offsetLeft || 0)+size/2 : 0,
          y: rect ? rect.top-origin.top+(icon?.offsetTop || 0)+size/2 : 0, size };
      });
      setPoints(current => JSON.stringify(current) === JSON.stringify(next) ? current : next);
    };
    measure();
    const resize = new ResizeObserver(measure); resize.observe(track);
    buttons.current.forEach(button => { if (button) resize.observe(button); });
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .15 });
    observer.observe(element);
    const visibility = () => setPageVisible(!document.hidden);
    visibility(); document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); resize.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, []);
  // Native scrolling is the only timeline. Keep the marker tied to the page,
  // including when the visitor reverses direction or skips several stages.
  useEffect(() => {
    const engine = figure.current, track = rail.current;
    const section = engine?.closest<HTMLElement>("#journey");
    const frame = section?.firstElementChild;
    if (!sceneEnabled || !engine || !track || !section || !(frame instanceof HTMLElement) || points.length !== stages.length) {
      setReceiving(null);
      return;
    }
    let raf = 0;
    let lastStage = -1;
    let lastTarget: number | null | undefined;
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const render = () => {
      raf = 0;
      if (manualY.current !== null && Math.abs(window.scrollY - manualY.current) < 3) return;
      if (detail.current?.contains(document.activeElement)) return;
      if (manualY.current !== null) {
        lastStage = -1;
        lastTarget = null;
        manualY.current = null;
      }
      const travel = section.offsetHeight - frame.offsetHeight;
      const fixed = travel > 0 && getComputedStyle(frame).position === "sticky";
      const box = engine.getBoundingClientRect();
      const progress = clamp(fixed
        ? -section.getBoundingClientRect().top / travel
        : (innerHeight * .8 - box.top) / (innerHeight * .6 + box.height * .5));
      // Five equal reading intervals, separated by short, reversible transfers.
      const stage = Math.min(stages.length - 1, Math.floor(progress * stages.length));
      const position = progress * stages.length - .5;
      const left = Math.max(0, Math.min(stages.length - 2, Math.floor(position)));
      const raw = clamp((position - left - .28) / .44);
      const blend = raw * raw * (3 - 2 * raw);
      const target = raw > 0 && raw < 1 ? left + 1 : null;
      if (stage !== lastStage) {
        lastStage = stage;
        setSelected(stage);
      }
      if (target !== lastTarget) {
        lastTarget = target;
        setReceiving(target);
      }
      const a = connectionPort(points[left], vertical);
      const b = connectionPort(points[left + 1], vertical);
      const x = a.x + (b.x - a.x) * blend;
      const y = a.y + (b.y - a.y) * blend;
      const stretch = 4 * blend * (1 - blend);
      const markerPosition = `translate(${x}px,${y}px)`;
      const markerForm = `rotate(${vertical ? 90 : 0}deg) scale(${.72 + .7 * stretch},${.72 + .13 * stretch})`;
      track.style.setProperty("--marker-position", markerPosition);
      track.style.setProperty("--marker-form", markerForm);
      const surface = receiver.current;
      if (surface && target !== null) {
        const point = points[target];
        surface.setAttribute("x", String(point.x - point.size / 2));
        surface.setAttribute("y", String(point.y - point.size / 2));
        surface.setAttribute("width", String(point.size));
        surface.setAttribute("height", String(point.size));
        surface.setAttribute("rx", String(point.size / 2));
        surface.style.opacity = String(clamp((blend - .45) / .45));
      }
    };
    const update = () => { if (!raf) raf = requestAnimationFrame(render); };
    const observer = new ResizeObserver(update);
    observer.observe(section);
    observer.observe(frame);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      track.style.removeProperty("--marker-position");
      track.style.removeProperty("--marker-form");
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [sceneEnabled, points, vertical]);

  useLayoutEffect(() => {
    const changed = settledIcon.current !== selected;
    settledIcon.current = selected;
    const target = buttons.current[selected]?.querySelector<HTMLElement>("[data-stage-icon]");
    if (!changed || !sceneEnabled || !target?.animate) return;
    const animations: Animation[] = [];
    target.dataset.iconPhase = "settling";
    const settle = target.animate([
      { transform: "scale(1.045)", offset: 0 },
      { transform: "scale(.94,.955)", offset: .3 },
      { transform: "scale(1.012)", offset: .72 },
      { transform: "none", offset: 1 },
    ], { duration: SETTLE_MS, easing: "cubic-bezier(.22,.7,.3,1)", id: "wd-icon-settle" });
    animations.push(settle);
    const glyph = target.querySelector<SVGSVGElement>("[data-icon-glyph]");
    if (glyph) animations.push(glyph.animate([
      { transform: "scale(.91)" }, { transform: "scale(1.035)", offset: .6 }, { transform: "none" },
    ], { duration: 440, easing: "cubic-bezier(.16,1,.3,1)", id: "wd-icon-glyph" }));
    // One restrained action per symbol on arrival — never an idle wiggle loop.
    target.querySelectorAll<SVGElement>("[data-glyph-part]").forEach((part, index) => {
      const kind = part.dataset.glyphPart;
      const start = kind === "bar" ? "scaleY(.62)" : kind === "lens" ? "scale(.82)"
        : kind === "message" ? "translateX(-2px)" : kind === "trend" ? "translate(-1.5px,1.5px)" : "scale(.94)";
      animations.push(part.animate([{ transform: start }, { transform: "none" }], {
        duration: 380, delay: index * 45, easing: "cubic-bezier(.16,1,.3,1)", id: `wd-icon-part-${kind}-${index}`,
      }));
    });
    const clear = () => {
      animations.forEach(animation => animation.cancel());
      delete target.dataset.iconPhase;
    };
    let disposed = false;
    Promise.all(animations.map(animation => animation.finished)).then(() => { if (!disposed) clear(); }).catch(() => {});
    return () => { disposed = true; clear(); };
  }, [selected, sceneEnabled]);

  useLayoutEffect(() => {
    let cancelled = false;
    const previous = prior.current;
    prior.current = selected;
    const clear = () => {
      slideAnimations.current.forEach(animation => animation.cancel());
      slideAnimations.current = [];
      slides.current.forEach(slide => { if (slide) delete slide.dataset.exiting; });
      if (detail.current) detail.current.dataset.sliderState = "idle";
    };
    clear();
    const outgoing = slides.current[previous], incoming = slides.current[selected];
    if (!sceneEnabled || previous === selected || !outgoing || !incoming || !incoming.animate) return clear;
    outgoing.dataset.exiting = "true";
    if (detail.current) detail.current.dataset.sliderState = "moving";
    const options = { duration: SLIDE_MS, easing: "cubic-bezier(.65,0,.35,1)", fill: "both" as FillMode };
    const direction = selected > previous ? 1 : -1;
    const exit = outgoing.animate([
      { transform: "translateX(0)", opacity: 1 },
      { transform: `translateX(${-104 * direction}%)`, opacity: .25 },
    ], { ...options, id: "wd-description-exit" });
    const enter = incoming.animate([
      { transform: `translateX(${104 * direction}%)`, opacity: .25 },
      { transform: "translateX(0)", opacity: 1 },
    ], { ...options, id: "wd-description-enter" });
    slideAnimations.current = [exit, enter];
    Promise.all([exit.finished, enter.finished]).then(() => { if (!cancelled) clear(); }).catch(() => {});
    return () => { cancelled = true; clear(); };
  }, [selected, sceneEnabled]);
  function choose(index: number) {
    manualY.current = window.scrollY;
    setReceiving(null);
    setSelected(index);
    rail.current?.style.removeProperty("--marker-position");
    rail.current?.style.removeProperty("--marker-form");
  }
  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    if (event.key==='ArrowRight'||event.key==='ArrowDown') next=(index+1)%stages.length;
    else if (event.key==='ArrowLeft'||event.key==='ArrowUp') next=(index+stages.length-1)%stages.length;
    else if(event.key==='Home') next=0;
    else if(event.key==='End') next=stages.length-1;
    else return;
    event.preventDefault(); choose(next); buttons.current[next]?.focus({preventScroll:true});
  }
  const start = points[0], end = points[points.length-1];
  const path = start && end ? `M ${start.x} ${start.y} L ${end.x} ${end.y}` : '';
  return <figure ref={figure} className={styles.engine} aria-label="WD growth system overview"
    data-growth-engine data-selected={selected} data-phase={travelling ? 'travelling' : 'reading'}
    data-animate={sceneEnabled ? 'on' : 'off'} onFocusCapture={event=>{
      if (detail.current?.contains(event.target as Node)) slideAnimations.current.forEach(animation=>animation.finish());
    }}>
    <div className={styles.top}><strong>Sample journey</strong><span aria-hidden="true">0{selected + 1} / 05</span></div>

    <div ref={rail} className={styles.rail}>
      <svg className={styles.connections} aria-hidden="true" focusable="false"><path d={path}/></svg>
      <svg className={styles.liquid} aria-hidden="true" focusable="false" data-liquid-layer data-active={travelling}>
        <defs><filter id={filterId} x="-50%" y="-100%" width="200%" height="300%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="soft"/>
          <feColorMatrix in="soft" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"/>
        </filter></defs>
        <g filter={`url(#${filterId})`}>
          <rect ref={receiver} className={styles.receiver}/>
          <g className={styles.pulse} style={dock ? {transform:`var(--marker-position, translate(${dock.x}px,${dock.y}px))`}:undefined}><ellipse rx="11" ry="9" className={styles.drop}/></g>
        </g>
      </svg>
      <svg className={styles.signal} aria-hidden="true" focusable="false" data-connection-signal data-ready={!!dock}>
        <g data-connection-marker className={styles.marker} style={dock ? {transform:`var(--marker-position, translate(${dock.x}px,${dock.y}px))`}:undefined}>
          <g className={styles.markerShape} data-connection-shape>
            <circle r="11" className={styles.markerHalo}/><circle r="8" className={styles.markerCore}/>
            <circle cx="-2" cy="-2.4" r="1.7" className={styles.markerShine}/>
          </g>
        </g>
      </svg>
      <ol className={styles.stages} aria-label="Customer journey stages">
        {stages.map((item,index)=><li key={item.title} className={styles.stage}><button ref={element=>{buttons.current[index]=element;}} type="button" id={`${id}-stage-${index}`} aria-pressed={selected===index} aria-controls={`${id}-detail`} className={styles.stageButton} onClick={()=>choose(index)} onKeyDown={event=>onKey(event,index)}><span data-stage-icon data-receiving={receiving===index} className={styles.number}><StageIcon name={item.icon}/></span><span className={styles.stageTitle}>{item.title}</span></button></li>)}
      </ol>
    </div>
    <div ref={detail} className={styles.detail} id={`${id}-detail`} role="region" aria-labelledby={`${id}-stage-${selected}`} aria-live={sceneEnabled?'off':'polite'} aria-atomic="true" data-journey-detail>
      <div className={styles.detailViewport}><div className={styles.detailStack}>{stages.map((item,index)=><div key={item.title} ref={element=>{slides.current[index]=element;}} className={styles.detailSlide} data-current={index===selected} aria-hidden={index!==selected} inert={index!==selected}>
        <span className={styles.detailIcon}><StageIcon name={item.icon}/></span>
        <div><p className={styles.detailIndex}>0{index+1} / {item.title}</p><p className={styles.detailHeading}>{item.heading}</p><p className={styles.detailCopy}>{item.copy}</p>
          <Link href={item.href} className={styles.detailLink}>{item.link}<ArrowIcon/></Link>
        </div>
      </div>)}</div></div>
    </div>
    <figcaption className={styles.caption}>Illustrative example. Choose any stage to explore it.</figcaption>
  </figure>;
}
