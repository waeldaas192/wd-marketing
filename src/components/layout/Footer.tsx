import { CookieSettingsButton } from "@/components/privacy/CookieSettingsButton";
import Image from "next/image";
import { ArrowIcon } from "@/components/ui/Icons";
import Link from "next/link";
import { navigation, site } from "@/data/site";
import { assets } from "@/data/assets";
import styles from "./Footer.module.css";
const services = [["Web Design","/services/web-conversion"],["Ecommerce Design","/services/ecommerce-web-design"],["Conversion Optimisation","/services/conversion-rate-optimisation"],["SEO","/services/seo"],["Local SEO London","/services/local-seo-london"],["Technical SEO","/services/technical-seo-london"],["Google Ads & PPC","/services/paid-acquisition"],["Meta Ads","/services/meta-ads"],["Social Media Management","/services/social-media-management"],["Growth Infrastructure","/services/growth-infrastructure"]];
const industries = [["Stone & Worktop Companies","/industries/stone-worktops"],["Kitchen & Bathroom Companies","/industries/kitchens-bathrooms"],["Roofing Companies","/industries/roofing"],["Construction Companies","/industries/construction"],["Floor & Stone Restoration","/industries/flooring-stone-restoration"],["Tradespeople & Contractors","/industries/trades"]];

export function Footer() {
  return <footer className={styles.footer} data-studio-footer>
    <div className={styles.signature}>
      <div className={styles.direct}>
        <Link href="/" className={styles.wordmark}><Image src={assets.brand.logo.src} width={54} height={27} alt=""/>WD Marketing</Link>
        <a className={styles.addressLink} href={"mailto:"+site.email}>{site.email}<ArrowIcon direction="up-right" size={24}/></a>
        <a href={"tel:"+site.phone.e164}>{site.phone.display}</a>
        <span>{site.location}</span><span>Contact hours: {site.contactHours}</span>
      </div>
      <nav aria-label="Explore WD"><span>Explore</span>{navigation.map(item=><Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
      <nav aria-label="Follow WD"><span>Follow</span>{site.socialProfiles.map(p=><a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer">{p.name}<ArrowIcon direction="up-right" size={14}/></a>)}</nav>
      <a href="#main-content" aria-label="Back to top" className={styles.back}><ArrowIcon/></a>
      <details className={styles.directory+" wd-disclosure"}>
        <summary>Services and industries<i className="wd-disclosure-mark" aria-hidden="true"/></summary>
        <div className="wd-drawer">
        <nav aria-label="Service and industry directory">{[...services,...industries].map(([name,href])=><Link key={href} href={href}>{name}</Link>)}</nav>
        </div>
      </details>
      <div className={styles.legalRow}><span>© {new Date().getFullYear()} WD Marketing</span><Link href="/privacy">Privacy</Link><Link href="/cookies">Cookies</Link><Link href="/terms">Terms</Link><CookieSettingsButton className={styles.pref}/></div>
    </div>
  </footer>;
}
