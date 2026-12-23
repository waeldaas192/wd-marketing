"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { applyConsent, trackPage, trackContactClick, trackContactCta } from "@/lib/measurement";
import { CONSENT_KEY, readConsent, writeConsent } from "@/lib/consent";
import styles from "./CookieConsent.module.css";

export function CookieConsent() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false), [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false), [notice, setNotice] = useState("");
  const [ready, setReady] = useState(false);
  const committedAnalytics = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const customise = useRef<HTMLButtonElement>(null);
  const policyPage = ["/privacy", "/cookies", "/terms"].includes(pathname);
  const firstVisit = visible && !policyPage;
  const openDialog = firstVisit || settings;
  useEffect(() => {
    const saved = readConsent(); committedAnalytics.current = saved?.analytics ?? false; applyConsent(saved); setVisible(!saved); setAnalytics(saved?.analytics ?? false); setReady(true);
    const open = () => { setAnalytics(committedAnalytics.current); setSettings(true); };
    const sync = () => { const value = readConsent(); committedAnalytics.current = value?.analytics ?? false; applyConsent(value); setAnalytics(value?.analytics ?? false); setVisible(!value); setSettings(false); };
    const storage = (event: StorageEvent) => { if (event.key === CONSENT_KEY || event.key === null) sync(); };
    const expired = () => { committedAnalytics.current = false; setAnalytics(false); setVisible(true); };
    const click = (event: MouseEvent) => {
      const link = (event.target as Element)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const position=link.closest<HTMLElement>("[data-cta-position]")?.dataset.ctaPosition ||
        (link.closest("header")?"header":link.closest("footer")?"footer":link.closest("nav")?"navigation":location.pathname==="/pricing"?"pricing":location.pathname.startsWith("/work/")?"case_study":"service");
      const href = link.getAttribute("href") || "";
      if (href.startsWith("mailto:")) trackContactClick("email",position);
      else if (href.startsWith("tel:")) trackContactClick("phone",position);
      else if (["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(link.hostname)) trackContactClick("whatsapp",position);
      else if (link.origin === location.origin && link.pathname === "/contact") trackContactCta(new URL(link.href).searchParams.get("service"),position);
    };
    window.addEventListener("wd-cookie-settings", open); window.addEventListener("storage", storage);
    window.addEventListener("wd-consent-expired", expired); document.addEventListener("click", click);
    return () => { window.removeEventListener("wd-cookie-settings", open); window.removeEventListener("storage", storage); window.removeEventListener("wd-consent-expired", expired); document.removeEventListener("click", click); };
  }, []);
  useEffect(() => { trackPage(pathname); }, [pathname]);
  // First visit: a non-modal bar that leaves the page usable and never takes focus.
  // Settings: the same element as a native modal, which restores focus on close.
  useEffect(() => {
    const element = dialog.current;
    if (!element || !ready) return;
    const wasModal = element.matches(":modal");
    if (element.open && (!openDialog || wasModal !== settings)) element.close();
    if (settings) {
      if (!element.open) element.showModal();
      element.scrollTop = 0;
      heading.current?.focus({ preventScroll: true });
    } else if (firstVisit) {
      // show() would move focus into the bar; the open attribute does not.
      element.setAttribute("open", "");
      if (wasModal && (!document.activeElement || document.activeElement === document.body)) customise.current?.focus({ preventScroll: true });
    }
    // The contact bar waits for this, so it never flashes before the cookie bar.
    document.documentElement.dataset.consentReady = "true";
  }, [ready, openDialog, firstVisit, settings]);
  // Let the end of the page scroll clear of the bar at any text size.
  useEffect(() => {
    const element = dialog.current, root = document.documentElement;
    if (!element || !ready || !firstVisit || settings) return;
    const measure = () => root.style.setProperty("--wd-cookie-space", Math.ceil(element.getBoundingClientRect().height) + "px");
    const observer = new ResizeObserver(measure);
    observer.observe(element); measure();
    return () => { observer.disconnect(); root.style.removeProperty("--wd-cookie-space"); };
  }, [ready, firstVisit, settings]);

  function save(value: boolean) {
    const inBar = !settings && dialog.current?.contains(document.activeElement);
    const result = writeConsent(value);
    committedAnalytics.current = value;
    applyConsent(result.consent);
    setAnalytics(value);
    setVisible(false);
    setSettings(false);
    // The bar is about to disappear, so keep keyboard users at the start of the content.
    if (inBar) document.getElementById("main-content")?.focus({ preventScroll: true });
    setNotice(result.persisted ? "Cookie preferences saved." : "Preferences applied for this page. Your browser could not save them for future visits.");
  }

  return <>
    <dialog ref={dialog} className={`${styles.dialog} ${settings ? "" : styles.banner}`} aria-labelledby="cookie-dialog-title"
      aria-describedby="cookie-dialog-description" onCancel={event => {
        event.preventDefault();
        setSettings(false);
      }}>
      {settings && <div className={styles.bar}>
        <span className={styles.label}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2 3.5 5.5V11c0 5.7 4.5 9.3 8.5 11 4-1.7 8.5-5.3 8.5-11V5.5L12 2Z"/>
            <path d="m8.5 11.8 2.3 2.3 4.8-5"/>
          </svg>
          WD Marketing
        </span>
        <button type="button" className={styles.textButton}
          onClick={() => setSettings(false)}>{firstVisit ? "Back" : "Close"}</button>
      </div>}
      {!settings ? <>
        <div className={styles.message}>
          <h2 id="cookie-dialog-title">Your cookie choices</h2>
          <p id="cookie-dialog-description">Essential cookies run this site. With your permission, Google Analytics shows us which pages are useful.</p>
        </div>
        <div className={styles.actions}>
          <button className={styles.accept} type="button" onClick={() => save(true)}>Accept analytics</button>
          <button className={styles.reject} type="button" onClick={() => save(false)}>Reject analytics</button>
        </div>
        <div className={styles.links}>
          <button ref={customise} className={styles.textButton} type="button" onClick={() => {
            setAnalytics(committedAnalytics.current);
            setSettings(true);
          }}>Customise</button>
          <a href="/cookies" target="_blank" rel="noopener">Cookie policy<span className={styles.srOnly}> (opens in a new tab)</span></a>
        </div>
      </> : <>
        <h2 ref={heading} tabIndex={-1} id="cookie-dialog-title">Cookie settings</h2>
        <p id="cookie-dialog-description">You can use the whole site and request a quote with analytics off.</p>
        <div className={styles.category}>
          <div><h3>Essential</h3><p>Keep the site secure, handle enquiries and remember your choice.</p></div>
          <span>Always on</span>
        </div>
        <div className={styles.category}>
          <div><h3><label htmlFor="wd-analytics">Analytics</label></h3>
            <p id="wd-analytics-description">Google Analytics measures visits and form submissions without your answers. We also save the source of your visit with your enquiry when available.</p>
          </div>
          <input id="wd-analytics" aria-describedby="wd-analytics-description" type="checkbox"
            checked={analytics} onChange={event => setAnalytics(event.target.checked)}/>
        </div>
        <p className={styles.detail}>Advertising cookies are off. We remember your choice for 180 days. Read our <a href="/privacy" target="_blank" rel="noopener">privacy policy</a> and <a href="/cookies" target="_blank" rel="noopener">cookie policy</a>.</p>
        <div className={styles.actions}>
          <button className={styles.accept} type="button" onClick={() => save(true)}>Accept analytics</button>
          <button className={styles.reject} type="button" onClick={() => save(false)}>Reject analytics</button>
        </div>
        <button className={styles.save} type="button" onClick={() => save(analytics)}>Save preferences</button>
      </>}
    </dialog>
    <span className={styles.srOnly} role="status">{notice}</span>
  </>;
}
