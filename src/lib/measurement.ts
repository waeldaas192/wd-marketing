import { byId } from "./enquiry-options";
import { cleanAttribution, referral, placement, safePath, safePageLocation, type Attribution } from "./attribution";
export { safePath, safePageLocation };
import { clearAnalyticsCookies, CONSENT_MAX_AGE, type CookieConsent } from "./consent";

type ConsentListener = (state: { analytics: boolean }) => void;
type DataEvent = Record<string, string | number | boolean>;
declare global {
  interface Window {
    dataLayer?: DataEvent[];
    wdOnConsentChange?: (listener: ConsentListener) => void;
    wdMeasurementContext?: () => ReturnType<typeof fields>;
  }
}

// Public IDs supplied by the website owner; build-time overrides remain supported.
const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-MJL3LG77";
const ga4Id = process.env.NEXT_PUBLIC_GA4_ID || "G-P2D95M1T98";
export const measurementConfigured = process.env.NEXT_PUBLIC_MEASUREMENT_ENABLED === "true"
  && /^GTM-[A-Z0-9]+$/.test(gtmId) && /^G-[A-Z0-9]+$/.test(ga4Id);
// Reserve only this explicit campaign pair for smoke tests. Keep the entry
// decision across Next.js navigation, without writing a cookie or changing consent.
const qaEntry = (() => {
  if (typeof location === "undefined" || process.env.NEXT_PUBLIC_WD_REVIEW === "1") return false;
  const query = new URLSearchParams(location.search);
  return query.get("utm_source") === "wdqa" && query.get("utm_medium") === "test";
})();
let consent: CookieConsent | null = null;
let started = false, bridgeReady = false, listener: ConsentListener | undefined;
let currentPath = "", previousLocation = "", lastPage = "", announced = false;
const pending: DataEvent[] = [];
const leadReceipts = new Set<string>();
let expiryTimer: ReturnType<typeof setTimeout> | undefined;

// Keep first observed consented entry only, for this tab and at most 30 minutes of inactivity.
const contextKey="wd-entry-v1";
let entry:Attribution|null=null, touched=0;
function resetEntry() {
  entry=null; touched=0;
  try { window.sessionStorage.removeItem(contextKey); } catch { /* Unavailable storage is fine. */ }
}
function captureEntry() {
  if (!allowed() || !currentPath) return;
  const now=Date.now();
  if(!entry) try {
    const prior=JSON.parse(window.sessionStorage.getItem(contextKey)||"null");
    if(prior && prior.time<=now && now-prior.time<1800000 && prior.time>=Number(consent?.savedAt)) {
      entry=cleanAttribution(prior.entry); touched=prior.time;
    }
  } catch { /* Keep a memory-only entry. */ }
  if(!entry || now-touched>=1800000) {
    const params=new URL(safePageLocation(currentPath,location.search)).searchParams;
    entry=cleanAttribution({landing:currentPath,referral:referral(document.referrer),...Object.fromEntries(params)});
  }
  touched=now;
  try { window.sessionStorage.setItem(contextKey,JSON.stringify({time:now,entry})); } catch { /* Memory-only. */ }
}
export function leadContext() {
  if(!allowed()) return {};
  captureEntry();
  return entry ? {analyticsConsent:true,attribution:{...entry}} : {};
}
function allowed() {
  return measurementConfigured && !qaEntry && !!consent?.analytics && Date.now() - consent.savedAt < CONSENT_MAX_AGE;
}
function push(value: DataEvent) { (window.dataLayer ||= []).push(value); }
function fields() {
  let referrer = previousLocation;
  if (!referrer) try { referrer = document.referrer ? new URL(document.referrer).origin + "/" : ""; } catch { /* Omit malformed referrers. */ }
  return { page_path: safePath(currentPath), page_location: safePageLocation(currentPath, location.search), page_referrer: referrer };
}
function emit(value: DataEvent) {
  if (!allowed()) return false;
  const event = { ...fields(), ...value };
  if (bridgeReady) push(event);
  else if (pending.length < 30) pending.push(event);
  return true;
}
function pageView() {
  if (!allowed() || !bridgeReady || lastPage === currentPath) return;
  emit({ event: "wd_page_view" });
  lastPage = currentPath;
}
function setDisabled(disabled: boolean) {
  if (/^G-[A-Z0-9]+$/.test(ga4Id)) (window as unknown as Record<string, unknown>)["ga-disable-" + ga4Id] = disabled;
}
function ready() {
  bridgeReady = true;
  if (!allowed()) { pending.length = 0; return; }
  if (!announced) { push({ event: "wd_analytics_ready", ...fields() }); announced = true; }
  pageView();
  for (const event of pending.splice(0)) push(event);
}
function loadContainer() {
  if (started || !allowed()) return;
  started = true;
  // Local review builds record a consented data layer without Google network traffic.
  if (process.env.NEXT_PUBLIC_WD_REVIEW === "1") { queueMicrotask(ready); return; }
  window.wdMeasurementContext = fields;
  // The native GTM consent template registers this callback on Consent Initialization.
  // A missing template fails closed: no application events are released.
  window.wdOnConsentChange = callback => {
    listener = callback;
    callback({ analytics: allowed() });
    queueMicrotask(ready);
  };
  push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.id = "wd-gtm"; script.async = true;
  script.src = "https://www.googletagmanager.com/gtm.js?id=" + gtmId;
  script.onerror = () => { started = false; script.remove(); pending.length = 0; };
  document.head.appendChild(script);
}
export function applyConsent(value: CookieConsent | null) {
  consent = value;
  clearTimeout(expiryTimer);
  const enabled = allowed();
  setDisabled(!enabled);
  if (!enabled) {
    pending.length = 0;
    lastPage = previousLocation = "";
    if (!qaEntry || !value?.analytics || Date.now() - value.savedAt >= CONSENT_MAX_AGE) {
      resetEntry();
      clearAnalyticsCookies();
    }
  }
  listener?.({ analytics: enabled });
  if (enabled) {
    captureEntry();
    loadContainer();
    if (bridgeReady) queueMicrotask(ready);
  }
  if (value) {
    // Long expiries exceed browsers' signed 32-bit setTimeout limit.
    const remaining = value.savedAt + CONSENT_MAX_AGE - Date.now();
    expiryTimer = setTimeout(() => {
      if (remaining > 2147483647) applyConsent(value);
      else { applyConsent(null); window.dispatchEvent(new Event("wd-consent-expired")); }
    }, Math.max(1, Math.min(remaining, 2147483647)));
  }
}
export function trackPage(path: string) {
  if (path !== currentPath) {
    previousLocation = currentPath && allowed() ? "https://wdmarketing.co.uk" + safePath(currentPath) : "";
    currentPath = path;
    captureEntry();
  }
  pageView();
}
function serviceId(value?:string) { return byId(value||null)?.id || "unselected"; }
export function trackFormStart(service?:string) {
  return emit({ event:"wd_form_start",form_id:"project_brief",service_id:serviceId(service) });
}
export function trackFormStep(step:number,service?:string) {
  if ([1,2].includes(step)) emit({event:"wd_form_step",form_id:"project_brief",step,form_step_direction:step===2?"forward":"back",service_id:serviceId(service)});
}
export function trackFormError(reason:"validation"|"unavailable"|"timeout"|"verification"|"save_failed",step:number,field="",service?:string) {
  const safeField=["service","budget","campaignStatus","name","email","website","message","phone","company"].includes(field)?field:"form";
  emit({event:"wd_form_error",form_id:"project_brief",step,error_type:reason,field_name:safeField,service_id:serviceId(service)});
}
export function trackLead(receipt:string,service?:string) {
  if (!receipt || leadReceipts.has(receipt)) return;
  if (emit({event:"wd_generate_lead",form_id:"project_brief",lead_method:"website_form",service_id:serviceId(service),cta_position:placement(entry?.placement)})) leadReceipts.add(receipt);
}
export function trackContactClick(method:"email"|"phone"|"whatsapp",position?:string) {
  emit({event:"wd_contact_click",contact_method:method,cta_position:placement(position)});
}
export function trackContactCta(service?:string|null,position?:string) {
  if(!allowed())return;
  captureEntry();
  if(entry) {entry.ctaPage=safePath(currentPath);entry.placement=placement(position);captureEntry();}
  emit({event:"wd_contact_cta_click",service_id:serviceId(service||""),cta_position:placement(position)});
}
