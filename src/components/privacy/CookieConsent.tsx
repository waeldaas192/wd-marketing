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
  const committedAnalytics = useRef(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const policyPage = ["/privacy", "/cookies", "/terms"].includes(pathname);
  const firstVisit = visible && !policyPage;
  const openDialog = firstVisit || settings;
  useEffect(() => {
    const saved = readConsent(); committedAnalytics.current = saved?.analytics ?? false; applyConsent(saved); setVisible(!saved); setAnalytics(saved?.analytics ?? false);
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
  // A single native dialog makes the page inert and restores focus on close.
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (!openDialog) {
      if (element.open) element.close();
      return;
    }
    if (!element.open) element.showModal();
    element.scrollTop = 0;
    heading.current?.focus({ preventScroll: true });
  }, [openDialog, settings]);

  function save(value: boolean) {
    const result = writeConsent(value);
    committedAnalytics.current = value;
    applyConsent(result.consent);
    setAnalytics(value);
    setVisible(false);
    setSettings(false);
    setNotice(result.persisted ? "Cookie preferences saved." : "Preferences applied for this page. Your browser could not save them for future visits.");
  }

  return <>
    <dialog ref={dialog} className={styles.dialog} aria-labelledby="cookie-dialog-title"
      aria-describedby="cookie-dialog-description" onCancel={event => {
        event.preventDefault();
        if (settings) setSettings(false);
        else save(false);
      }}>
      <div className={styles.bar}>
        <span className={styles.label}>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2 3.5 5.5V11c0 5.7 4.5 9.3 8.5 11 4-1.7 8.5-5.3 8.5-11V5.5L12 2Z"/>
            <path d="m8.5 11.8 2.3 2.3 4.8-5"/>
          </svg>
          WD Marketing
        </span>
        {settings && <button type="button" className={styles.textButton}
          onClick={() => setSettings(false)}>{firstVisit ? "Back" : "Close"}</button>}
      </div>
      <h2 ref={heading} tabIndex={-1} id="cookie-dialog-title">
        {settings ? "Cookie settings" : "Your cookie choices"}
      </h2>
      {!settings ? <>
        <p id="cookie-dialog-description">We use essential cookies to run this site. With your permission, Google Analytics helps us see which pages you find useful and where we can make it easier to request a quote.</p>
        <p className={styles.detail}>Your form answers stay out of Google Analytics. You can change your choice in the footer at any time.</p>
        <div className={styles.actions}>
          <button className={styles.accept} type="button" onClick={() => save(true)}>Accept analytics</button>
          <button className={styles.reject} type="button" onClick={() => save(false)}>Reject analytics</button>
        </div>
        <div className={styles.links}>
          <button className={styles.textButton} type="button" onClick={() => {
            setAnalytics(committedAnalytics.current);
            setSettings(true);
          }}>Customise</button>
          <a href="/cookies" target="_blank" rel="noopener">Cookie policy<span className={styles.srOnly}> (opens in a new tab)</span></a>
        </div>
      </> : <>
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
