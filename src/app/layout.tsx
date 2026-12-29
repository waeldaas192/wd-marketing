import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./globals.css";
import "./completion.css";
import "@/styles/studio-theme.css";
import "@/styles/inner-studio.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActions } from "@/components/layout/MobileActions";
import { PageMotion } from "@/components/ui/PageMotion";
import { CookieConsent } from "@/components/privacy/CookieConsent";
import { JsonLd } from "@/components/seo/JsonLd";
import { brandIcons } from "@/data/brand-icons";
import { siteGraph } from "@/lib/structured-data";
const satoshi=localFont({src:"./fonts/Satoshi-Variable.woff2",weight:"300 900",style:"normal",variable:"--font-body",display:"swap",preload:true,adjustFontFallback:"Arial"});
// Archivo (SIL OFL 1.1, see fonts-display/OFL.txt): width axis for homepage display headings only.
const archivo=localFont({src:"./fonts-display/Archivo-Variable.woff2",weight:"100 900",style:"normal",variable:"--font-expanded",display:"swap",preload:true,declarations:[{prop:"font-stretch",value:"62% 125%"}]});
const themeInitScript=`(function(){try{var k="wd-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"&&t!=="system")t="system";var d=t==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):t;var r=document.documentElement;r.dataset.theme=t;r.dataset.colorScheme=d;r.style.colorScheme=d;}catch(e){var r=document.documentElement;var d=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";r.dataset.theme="system";r.dataset.colorScheme=d;r.style.colorScheme=d;}})();`;
export const metadata: Metadata={metadataBase:new URL("https://wdmarketing.co.uk"),title:{default:"Web Design, SEO & Google Ads London | WD Marketing",template:"%s | WD Marketing"},description:"Founder-led web design, SEO and paid advertising in London. WD Marketing connects websites, acquisition and measurement around your business goals.",openGraph:{title:"WD Marketing — Digital Growth Systems",description:"Web design, SEO and paid acquisition, built as one connected system.",type:"website",siteName:"WD Marketing",locale:"en_GB",images:[{url:"/images/brand/wd-marketing-og-cover-2026.jpg",width:1200,height:630,alt:"WD Marketing — Digital Growth Systems"}]},twitter:{card:"summary_large_image",title:"WD Marketing — Digital Growth Systems",description:"Websites, search and paid acquisition.",images:["/images/brand/wd-marketing-og-cover-2026.jpg"]},icons:brandIcons,verification:{google:process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:ReactNode}){
  return <html lang="en" data-scroll-behavior="smooth" className={`${satoshi.variable} ${archivo.variable}`} suppressHydrationWarning><head><meta name="color-scheme" content="light dark"/><script dangerouslySetInnerHTML={{__html:themeInitScript}}/></head><body><a href="#main-content" className="skip-link">Skip to content</a><JsonLd data={siteGraph()} /><CookieConsent/><Header/><main id="main-content" tabIndex={-1}>{children}</main><Footer/><MobileActions/><PageMotion/></body></html>;
}
