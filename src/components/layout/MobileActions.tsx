"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { guideEnquiries } from "@/data/buying-guides";
import type { ServiceId } from "@/lib/enquiry-options";
import styles from "./MobileActions.module.css";

const enquiryByPath: Partial<Record<string, ServiceId>> = {
  "/services/web-conversion": "website",
  "/services/ecommerce-web-design": "ecommerce",
  "/services/paid-acquisition": "google-ads",
  "/services/meta-ads": "meta-ads",
  "/services/social-media-management": "social",
  "/services/growth-infrastructure": "crm",
  "/industries/flooring-stone-restoration": "local-seo",
  "/website-cost-calculator": "website",
  "/services/seo": "seo",
  "/services/local-seo-london": "local-seo",
  "/services/conversion-rate-optimisation": "cro",
  "/services/technical-seo-london": "technical-seo",
};

/** Phone-only contact bar. CSS hides it until the cookie choice is known and while any dialog is open. */
export function MobileActions() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  const service = pathname.startsWith("/insights/")
    ? guideEnquiries[pathname.slice("/insights/".length)]
    : enquiryByPath[pathname];
  const quoteHref = service ? `/contact?service=${service}` : "/contact";
  return <nav className={styles.bar} aria-label="Quick contact" data-mobile-actions data-cta-position="mobile_bar">
    <a className={styles.call} href={"tel:" + site.phone.e164} aria-label={"Call " + site.phone.display}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>
      </svg>
      Call
    </a>
    <Link className={styles.quote} href={quoteHref}>Get a quote</Link>
  </nav>;
}
