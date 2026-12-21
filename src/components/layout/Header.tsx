"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { industries } from "@/data/industryLinks";
import { useEffect, useRef, useState } from "react";
import { assets } from "@/data/assets";
import { Icon, ArrowIcon } from "@/components/ui/Icons";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import { initialiseMotionPreference, toggleMotionPreference, useMotionPreference } from "@/lib/motion-preferences";
import styles from "./Header.module.css";

const services = [
  { label: "Web Design", href: "/services/web-conversion", copy: "Websites for London businesses, from £350." },
  { label: "Ecommerce Design", href: "/services/ecommerce-web-design", copy: "Online shops, product catalogues and migrations." },
  { label: "Conversion Optimisation", href: "/services/conversion-rate-optimisation", copy: "CRO for landing pages, forms and lead journeys built around qualified enquiries." },
  { label: "SEO & Organic Growth", href: "/services/seo", copy: "Search strategy, technical SEO and demand-led content." },
  { label: "Local SEO London", href: "/services/local-seo-london", copy: "Google Maps, local search and service-area visibility." },
  { label: "Technical SEO", href: "/services/technical-seo-london", copy: "Crawling, indexation, canonicals, migrations and performance." },
  { label: "Google Ads & PPC", href: "/services/paid-acquisition", copy: "Google Ads management in London, £400 a month." },
  { label: "Meta Ads & Social", href: "/services/meta-ads", copy: "Facebook and Instagram lead generation connected to CRM follow-up." },
  { label: "Social Media Management", href: "/services/social-media-management", copy: "Instagram, Facebook and LinkedIn content, Reels and replies." },
  { label: "Growth Infrastructure", href: "/services/growth-infrastructure", copy: "Analytics, CRM and automation that connect the journey." },
];
export { industries };
const links = [
  { label: "Work", href: "/work" }, { label: "Process", href: "/#process" },
  { label: "About", href: "/about" }, { label: "Insights", href: "/insights" },
];
const MOBILE_MENU_REVEAL_DELAY = 0;

export function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { paused, reduced } = useMotionPreference();
  const disclosureRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const [pointerOpen, setPointerOpen] = useState(false);
  const restoreMobileFocus = useRef(true);
  const active = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  const closeForNavigation = () => {
    restoreMobileFocus.current = false;
    setMegaOpen(false);
    setMobileOpen(false);
  };

  useEffect(() => {
    initialiseMotionPreference();
    document.documentElement.dataset.uiReady = "true";
  }, []);
  useEffect(() => {
    restoreMobileFocus.current = false;
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!megaOpen) return;
    const outside = (event: Event) => {
      if (!disclosureRef.current?.contains(event.target as Node)) setMegaOpen(false);
    };
    const keys = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") { setMegaOpen(false); triggerRef.current?.focus(); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", keys);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", keys);
    };
  }, [megaOpen]);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!mobileOpen) { if (dialog.open) dialog.close(); return; }
    const previous = document.body.style.overflow;
    const reveal = window.setTimeout(() => {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = "hidden";
    }, paused || reduced ? 0 : MOBILE_MENU_REVEAL_DELAY);
    return () => {
      window.clearTimeout(reveal);
      document.body.style.overflow = previous;
      if (dialog.open) dialog.close();
    };
  }, [mobileOpen, paused, reduced]);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1121px)");
    const resize = () => {
      if (media.matches) { restoreMobileFocus.current = false; setMobileOpen(false); }
      else setMegaOpen(false);
    };
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);

  return <>
    <header className={styles.header} data-tone={pathname === "/" ? "daylight" : undefined}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="WD Marketing home" onClick={closeForNavigation}>
          <Image src={assets.brand.logo.src} alt="" width={assets.brand.logo.width} height={assets.brand.logo.height} className={styles.logo} priority />
          <span className={styles.brandName}><strong>WD</strong> Marketing</span>
        </Link>
        <nav className={styles.nav} aria-label="Primary navigation">
          <Link href="/work" onClick={closeForNavigation} aria-current={active("/work") ? "page" : undefined} className={`${styles.link} ${active("/work") ? styles.active : ""}`}>Work</Link>
          <div ref={disclosureRef} className={styles.disclosure}>
            <button ref={triggerRef} type="button" aria-expanded={megaOpen} aria-controls="services-menu" className={`${styles.link} ${megaOpen || pathname.startsWith("/services/") || pathname.startsWith("/industries/") ? styles.active : ""}`} onClick={() => setMegaOpen(value => !value)} onKeyDown={event => {
              if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
              event.preventDefault();
              const last = event.key === "ArrowUp";
              setMegaOpen(true);
              requestAnimationFrame(() => {
                const targets = panelRef.current?.querySelectorAll<HTMLAnchorElement>("a");
                targets?.[last ? targets.length - 1 : 0]?.focus();
              });
            }}>Services <Icon name="chevron" className={styles.chevron}/></button>
            <div ref={panelRef} id="services-menu" className={styles.mega} hidden={!megaOpen}>
              <div className={`container ${styles.megaInner}`}>
                <div className={styles.megaIntro}><p className="eyebrow">Capabilities</p><p className={styles.megaTitle}>Where do you need help?</p><p>Choose a service, or tell Wael where customers tend to drop out.</p></div>
                <div className={styles.serviceGrid}>{services.map((item,index) => <Link key={item.href} href={item.href} className={styles.serviceCard} onClick={closeForNavigation} aria-current={active(item.href) ? "page" : undefined}><span>{String(index+1).padStart(2,"0")}</span><strong>{item.label} <ArrowIcon/></strong><p>{item.copy}</p></Link>)}</div>
                <div className={styles.megaAside}><span className={styles.megaLabel}>Industries</span>{industries.map(item => <Link key={item.href} href={item.href} onClick={closeForNavigation} aria-current={active(item.href) ? "page" : undefined}>{item.label} <ArrowIcon/></Link>)}<Link href="/contact" onClick={closeForNavigation}>Discuss your project <ArrowIcon/></Link></div>
              </div>
            </div>
          </div>
          {(pathname==="/"?[{label:"About",href:"/about"},{label:"Pricing",href:"/pricing"}]:links.slice(1)).map(item => <Link key={item.href} href={item.href} onClick={closeForNavigation} aria-current={active(item.href) ? "page" : undefined} className={`${styles.link} ${active(item.href) ? styles.active : ""}`}>{item.label}</Link>)}
        </nav>
        <div className={styles.actions}>{pathname!=="/" && <><ThemeSwitcher/><button type="button" className={styles.motion} aria-label={paused?"Resume motion":"Pause motion"} aria-pressed={paused} title={reduced?"Reduced motion follows your device settings":paused?"Resume motion":"Pause motion"} onClick={toggleMotionPreference}><Icon name={paused?"play":"pause"}/></button></>}{pathname==="/" ? <a href="#start-a-project" className={styles.cta} aria-haspopup="dialog" onClick={event=>{
          if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
          event.preventDefault();closeForNavigation();window.dispatchEvent(new Event("wd-brief"));
        }}>Start a project <i><ArrowIcon direction="up-right"/></i></a> : <Link href="/contact" className={styles.cta+" liquid-cta"} onClick={closeForNavigation}>Start a project <ArrowIcon/></Link>}<button ref={mobileTrigger} type="button" className={`${styles.menu} ${mobileOpen ? styles.menuOpen : ""}`} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-haspopup="dialog" aria-controls="mobile-navigation" aria-expanded={mobileOpen} onClick={event => { setPointerOpen(event.detail > 0); restoreMobileFocus.current = true; setMegaOpen(false); setMobileOpen(value => !value); }}><span className={styles.menuGlyph} aria-hidden="true"><i/><i/></span></button></div>
      </div>
    </header>
    <dialog ref={dialogRef} id="mobile-navigation" aria-label="Mobile navigation" className={styles.dialog} data-pointer-open={pointerOpen} onKeyDown={event => {
      if(pointerOpen) setPointerOpen(false);
      if (event.key !== "Tab") return;
      const dialog = event.currentTarget;
      const controls = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')).filter(element => {
        const collapsed = element.closest("details:not([open])");
        return element.tabIndex >= 0 && element.getClientRects().length > 0
          && getComputedStyle(element).visibility !== "hidden"
          && (!collapsed || collapsed.querySelector("summary") === element);
      });
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first || !last) return;
      const focused = document.activeElement;
      if (event.shiftKey && (focused === first || focused === dialog)) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (focused === last || focused === dialog || !dialog.contains(focused))) {
        event.preventDefault(); first.focus();
      }
    }} onCancel={event => { event.preventDefault(); restoreMobileFocus.current = true; setMobileOpen(false); }} onClose={() => {
      setMobileOpen(false);
      if (restoreMobileFocus.current && mobileTrigger.current?.getClientRects().length) mobileTrigger.current.focus();
    }}>
      <div className={styles.dialogBar}><strong><Image src={assets.brand.logo.src} alt="" width={44} height={22}/>WD Marketing</strong><button type="button" className={`${styles.menu} ${styles.menuOpen} ${styles.dialogClose}`} aria-label="Close menu" onClick={() => { restoreMobileFocus.current = true; setMobileOpen(false); }}><span className={styles.menuGlyph} aria-hidden="true"><i/><i/></span></button></div>
      <nav className={styles.mobileLinks} aria-label="Mobile navigation links">
        <Link href="/work" onClick={closeForNavigation} aria-current={active("/work") ? "page" : undefined}>Work</Link>
        <details className="wd-disclosure"><summary>Services <i className="wd-disclosure-mark" aria-hidden="true"/></summary><div className="wd-drawer"><div>{services.map(item => <Link key={item.href} href={item.href} onClick={closeForNavigation} aria-current={active(item.href) ? "page" : undefined}>{item.label} <ArrowIcon/></Link>)}</div></div></details>
        <details className="wd-disclosure"><summary>Industries <i className="wd-disclosure-mark" aria-hidden="true"/></summary><div className="wd-drawer"><div>{industries.map(item => <Link key={item.href} href={item.href} onClick={closeForNavigation} aria-current={active(item.href) ? "page" : undefined}>{item.label} <ArrowIcon/></Link>)}</div></div></details>
        <Link href="/pricing" onClick={closeForNavigation}>Pricing</Link>
        {links.slice(1).map(item => <Link key={item.href} href={item.href} onClick={closeForNavigation} aria-current={active(item.href) ? "page" : undefined}>{item.label}</Link>)}
        <Link href="/contact" onClick={closeForNavigation} className={`${styles.cta} liquid-cta`}>Start a project <ArrowIcon/></Link>
      </nav>
    </dialog>
  </>;
}
