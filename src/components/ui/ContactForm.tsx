"use client";
import { trackFormStart, trackFormStep, trackLead, trackFormError, leadContext } from "@/lib/measurement";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { emptyBrief, formatBrief, normaliseWebsite, validateBrief, type Brief, type BriefErrors } from "@/lib/contact-validation";
import type { ContactConfig } from "@/lib/address-types";
import { SecurityCheck } from "./SecurityCheck";
import { ArrowIcon, CheckIcon, SendRocketIcon } from "./Icons";
import { site } from "@/data/site";
import { budgets, byService, byId, isAdvertising, options, campaignOptions, unsure } from "@/lib/enquiry-options";
import { marketingPlans } from "@/data/pricing";
import { useSearchParams } from "next/navigation";
import styles from "./ContactForm.module.css";
const labels = ["Your project", "Contact details"];
const fieldsByStep: (keyof Brief)[][] = [["service", "budget", "campaignStatus", "message"], ["name", "email", "phone", "company", "website"]];
function Preset({set}:{set:React.Dispatch<React.SetStateAction<Brief>>}) {
  const params=useSearchParams();
  const id=params.get("service"), campaign=params.get("campaign"), plan=params.get("plan");
  useEffect(()=>{
    const target=byId(id);
    if (!target) {
      set(current=>({...current,service:"",budget:unsure,campaignStatus:""}));
      return;
    }
    set(current=>({...current,service:target.value,
      budget:target.id==="website" && plan==="monthly"?"Monthly plan":unsure,
      campaignStatus:isAdvertising(target.id)?campaign==="new"?"No":campaign==="existing"?"Yes":"":""}));
  },[id,campaign,plan,set]);
  return null;
}
const MIN_SEND_MOTION_MS = 1050;
export function ContactForm() {
  const [step, setStep] = useState(0), [furthest, setFurthest] = useState(0);
  const [brief, setBrief] = useState<Brief>({ ...emptyBrief }), [errors, setErrors] = useState<BriefErrors>({});
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState(""), [reference, setReference] = useState("");
  const [token, setToken] = useState(""), [revision, setRevision] = useState(0), [copied, setCopied] = useState(false);
  const [config, setConfig] = useState<ContactConfig | null>(null), [configFailed, setConfigFailed] = useState(false), [configRevision, setConfigRevision] = useState(0);
  const formRef = useRef<HTMLFormElement>(null), titleRef = useRef<HTMLHeadingElement>(null), interacted = useRef(false), busy = useRef(false);
  const analyticsStarted = useRef(false);
  const lastRequest = useRef({ signature: "", id: "" }); const locked = state === "loading";
  useEffect(() => {
    let active = true; const controller = new AbortController(); const timeout = setTimeout(() => controller.abort(), 8000);
    setConfigFailed(false); setConfig(null);
    fetch("/api/contact/config", { signal: controller.signal }).then(async response => {
      if (!response.ok) throw new Error(); const value = await response.json();
      if (typeof value.accepting !== "boolean" || !["postcode", "addresses"].includes(value.addressMode)) throw new Error();
      if (active) setConfig(value);
    }).catch(() => { if (active) setConfigFailed(true); }).finally(() => clearTimeout(timeout));
    return () => { active = false; controller.abort(); clearTimeout(timeout); };
  }, [configRevision]);
  useEffect(() => { if (interacted.current) titleRef.current?.focus(); }, [step, state === "success"]);
  const service=byService(brief.service);
  const [expanded, setExpanded]=useState(false);
  const ad=isAdvertising(service?.id);
  const bands=budgets(service?.id);
  const local = service?.id === "local-seo";
  const technical = service?.id === "technical-seo";
  const organic = service?.id === "seo";
  const messageExample = technical
    ? "For example, our repairs page stopped appearing in Google after last month’s redesign."
    : local ? "For example, we repair roofs in Ealing but most calls are from outside our service area."
    : organic ? "For example, we fit kitchens in Ealing and would like more requests for full installations."
    : service?.id === "cro" ? "For example, homeowners in West London asking for a roof survey." : "Tell me a little about your project…";
  const websiteLabel = local ? "Website or Google Maps link" : organic ? "Website or service page" : technical ? "Affected page or website" : service?.id === "cro" ? "Page to review" : "Current website";
  const action=service?.id==="google-ads" && brief.campaignStatus==="No"?"Plan my first campaign":service?.submit||"Send my enquiry";
  const preview=process.env.NEXT_PUBLIC_WD_REVIEW==="1";
  function update(key: keyof Brief, value: string) {
    if (!analyticsStarted.current) analyticsStarted.current = trackFormStart(key==="service"?byService(value)?.id:service?.id);
    if (key==="service") setExpanded(true);
    setBrief(current => key==="service" && current.service!==value
      ? {...current,service:value,budget:unsure,campaignStatus:""} : {...current,[key]:value});
    setErrors(current => ({ ...current, ...(key==="service"?{budget:undefined,campaignStatus:undefined}:{}),[key]:undefined }));
    setCopied(false); setFeedback(""); if (!busy.current) setState("idle");
  }
  function showErrors(issues: BriefErrors) {
    trackFormError("validation",step+1,Object.keys(issues)[0],service?.id);
    setErrors(issues); const firstStep = fieldsByStep.findIndex(fields => fields.some(key => issues[key]));
    interacted.current = true; if (firstStep >= 0) setStep(firstStep);
    setState("error"); setFeedback("Check the highlighted fields before continuing.");
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  }
  function goTo(nextStep: number) {
    if (locked) return;
    if (nextStep > step) {
      const result = validateBrief(brief); const keys = fieldsByStep.slice(0, nextStep).flat();
      const issues = Object.fromEntries(keys.filter(key => result.errors[key]).map(key => [key, result.errors[key]])) as BriefErrors;
      if (Object.keys(issues).length) { showErrors(issues); return; }
      setBrief(result.data);
    }
    if (nextStep !== step) trackFormStep(nextStep + 1,service?.id);
    interacted.current = true; setStep(nextStep); setFurthest(current => Math.max(current, nextStep)); setErrors({}); setState("idle"); setFeedback("");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (busy.current || state === "success") return;
    if (step < 1) { goTo(step + 1); return; }
    const validation = validateBrief(brief);
    if (!validation.valid) { showErrors(validation.errors); return; }
    if (!config?.accepting || configFailed) { trackFormError("unavailable",2,"",service?.id); setState("error"); setFeedback("Online sending is unavailable. Your entries are still here; use the email option below."); return; }
    if (config.turnstileSiteKey && !token) { trackFormError("verification",2,"",service?.id); setState("error"); setFeedback("Complete the security check before sending."); return; }
    const signature = JSON.stringify(validation.data);
    if (lastRequest.current.signature !== signature) lastRequest.current = { signature, id: crypto.randomUUID() };
    const websiteCheck = new FormData(event.currentTarget).get("websiteCheck");
    const motionStarted = performance.now();
    busy.current = true; setState("loading"); setFeedback("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...validation.data, formVersion:2, ...leadContext(), requestId: lastRequest.current.id, turnstileToken: token, websiteCheck }), signal: AbortSignal.timeout(20000) });
      const result = await response.json();
      if (!response.ok || result.ok !== true || typeof result.reference !== "string" || !result.reference.trim()) {
        if (result.errors) showErrors(result.errors);
        else trackFormError(response.status===503?"unavailable":response.status===400?"verification":"save_failed",2,"",service?.id);
        setFeedback(typeof result.error === "string" ? result.error : "Saving was not confirmed. Your entries are still here; retry or use email."); setState("error");
      } else {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const remaining = reduceMotion ? 0 : Math.max(0, MIN_SEND_MOTION_MS - (performance.now() - motionStarted));
        if (remaining) await new Promise(resolve => window.setTimeout(resolve, remaining));
        trackLead(result.reference,service?.id); setReference(result.reference); setState("success"); setFeedback("");
      }
    } catch (err) { trackFormError(err instanceof Error && err.name==="TimeoutError"?"timeout":"save_failed",2,"",service?.id); setFeedback("Saving was not confirmed. Your entries are still here; retry or use email."); setState("error"); }
    finally { busy.current = false; setRevision(value => value + 1); }
  }
  const plainBrief = formatBrief(brief);
  const mailto = "mailto:" + site.email + "?subject=" + encodeURIComponent("WD Marketing project brief") + "&body=" + encodeURIComponent(plainBrief);
  const error = (key: keyof Brief) => errors[key] ? <span className={styles.error} id={"error-" + key}>{errors[key]}</span> : null;
  return <form ref={formRef} className={"project-form " + styles.form} onSubmit={submit} noValidate aria-busy={locked} data-project-wizard>
    <Suspense fallback={null}><Preset set={setBrief}/></Suspense>
    {preview && <p className={styles.reviewNote}>Local preview · Sample details only · Email off</p>}
    {state === "success" ? <div className={styles.success} role="status"><span className={styles.check} aria-hidden="true"><CheckIcon size={28}/></span><h2 ref={titleRef} tabIndex={-1}>{preview?"Test enquiry saved locally.":"Thanks. Your enquiry has been saved."}</h2><p>{preview?"This test is separate from the live website.":"Wael will review the details and contact you about the next step."} Your reference is</p><p className={styles.reference}>{reference}</p><button type="button" className="button button-ghost" onClick={() => { setBrief({ ...emptyBrief }); setExpanded(false); setErrors({}); setFeedback(""); setState("idle"); setStep(0); setFurthest(0); setCopied(false); analyticsStarted.current = false; lastRequest.current = { signature: "", id: "" }; }}>Start another brief</button></div> : <>
      <div className={styles.progressTop}><span>Project enquiry</span><span>Step {step + 1} of 2</span></div>
      <div className={styles.progressTrack} role="progressbar" aria-label="Project brief" aria-valuemin={1} aria-valuemax={2} aria-valuenow={step + 1}><span style={{ width: ((step + 1) / 2 * 100) + "%" }}/></div>
      <ol className={styles.steps}>{labels.map((label, index) => <li key={label}><button type="button" disabled={locked || index > furthest} onClick={() => goTo(index)} aria-current={index === step ? "step" : undefined}><span aria-hidden="true">{index < step ? <CheckIcon size={16}/> : index + 1}</span>{label}</button></li>)}</ol>
      <h2 ref={titleRef} tabIndex={-1} className={styles.title}>{["What would you like a quote for?", "How can we reach you?"][step]}</h2>
      <p className={styles.intro}>{["Choose a service or tell me what you want to improve. You can change your choice.", "Only your name and email are required. You can go back to change your project details before sending."][step]}</p>
      <div className={styles.srOnly} aria-hidden="true"><label>Leave this empty<input name="websiteCheck" tabIndex={-1} autoComplete="off"/></label></div>
      <fieldset className={styles.panel} hidden={step !== 0} disabled={locked}><legend className={styles.srOnly}>Your project</legend>
        {service && !expanded ? <div className={styles.chosen}>
          <strong>{service.label}</strong><button type="button" onClick={()=>{setExpanded(true);requestAnimationFrame(()=>formRef.current?.querySelector<HTMLElement>('input[name="service"]:checked,select[aria-label="Other services"]')?.focus())}}>Change</button>
        </div> : <div className={styles.serviceGrid}>
          {options.slice(0,6).map(item=><label key={item.id}><input type="radio" name="service" value={item.value} checked={brief.service===item.value} onChange={()=>update("service",item.value)} required={!service} aria-invalid={!!errors.service} aria-describedby={errors.service?"error-service":undefined}/><span>{item.label}</span></label>)}
          <label className={styles.other}><span>Other services</span><select aria-label="Other services" value={options.slice(6).some(o=>o.value===brief.service)?brief.service:""} onChange={event=>update("service",event.target.value)}><option disabled value="">Choose a service</option>{options.slice(6).map(o=><option key={o.id} value={o.value}>{o.label}</option>)}</select></label>
        </div>}{error("service")}
        {ad && <><p className={styles.offer}>{service?.id==="google-ads"?"Management is "+marketingPlans[0].price:"Management starts at "+marketingPlans[1].price} per month. You pay {service?.id==="google-ads"?"Google":"Meta"} separately for ad spend.</p>
        <div className={styles.field}><label htmlFor="running">Do you already run {service?.id==="google-ads"?"Google":"Meta"} Ads? <small>Optional</small></label>
          <select id="running" value={brief.campaignStatus} onChange={event=>update("campaignStatus",event.target.value)} aria-invalid={!!errors.campaignStatus}>
            <option value="">Select if known</option>{campaignOptions.map(status=><option key={status}>{status}</option>)}
          </select>{error("campaignStatus")}</div></>}
        {service?.id==="social" && <p className={styles.offer}>Social media management from {marketingPlans[2].price} a month. Paid campaigns are a separate service.</p>}
        {bands.length>1 && <fieldset className={styles.budget} aria-describedby={errors.budget?"error-budget":"budget-hint"}><legend>{ad?"Monthly ad spend":service?.id==="website"?"Website budget or plan":"Shop quote"} <small id="budget-hint">{ad?"Exclude management fees":"It’s OK to be unsure"}</small></legend>
          <div className={styles.budgetChips}>{bands.map(item=><label key={item}><input type="radio" name="budget" value={item} checked={brief.budget===item} onChange={()=>update("budget",item)} aria-invalid={!!errors.budget}/><span>{item}</span></label>)}</div>{error("budget")}</fieldset>}
        <div className={styles.field}><label htmlFor="project-message">{service?.prompt || "What would you like to improve?"}</label><textarea id="project-message" name="message" value={brief.message} onChange={event=>update("message",event.target.value)} required minLength={10} maxLength={5000} rows={4} placeholder={messageExample} aria-invalid={!!errors.message} aria-describedby={errors.message?"error-message":"message-hint"}/>{error("message")}<small id="message-hint">At least 10 characters. Please leave out passwords and sensitive information.</small></div>
      </fieldset>
      <fieldset className={styles.panel} hidden={step !== 1} disabled={locked}><legend className={styles.srOnly}>Contact details</legend>
        <div className={styles.fields}>{([{ key: "name", label: "Full name", type: "text", auto: "name", max: 150 }, { key: "email", label: "Email address", type: "email", auto: "email", max: 254 }, { key: "phone", label: "Phone number", type: "tel", auto: "tel", max: 40 }, { key: "company", label: "Business name", type: "text", auto: "organization", max: 200 }, { key: "website", label: websiteLabel, type: "text", auto: "url", max: 2000 }] as const).map(field => <div className={styles.field} key={field.key}><label htmlFor={"project-" + field.key}>{field.label} {!["name", "email"].includes(field.key) && <small>Optional</small>}</label><input id={"project-" + field.key} name={field.key} type={field.type} inputMode={field.key === "website" ? "url" : undefined} value={brief[field.key]} required={field.key === "name" || field.key === "email"} onChange={event => update(field.key, event.target.value)} onBlur={field.key === "website" && brief.website ? () => setBrief(current=>({...current,website:normaliseWebsite(current.website)})) : undefined} autoComplete={field.auto} maxLength={field.max} placeholder={field.key === "website" ? "example.com" : undefined} aria-invalid={!!errors[field.key]} aria-describedby={errors[field.key] ? "error-" + field.key : undefined}/>{error(field.key)}</div>)}</div>
        <p className={styles.hint}>We use these details to respond to your enquiry. Read our <Link href="/privacy">privacy policy</Link>.</p>
        {step === 1 && config?.turnstileSiteKey && <SecurityCheck onToken={setToken} revision={revision} siteKey={config.turnstileSiteKey}/>}
        {step === 1 && (configFailed || config?.accepting === false) && <div className={styles.notice} role="status">Online sending is unavailable. You can email your brief below. <button type="button" onClick={() => setConfigRevision(value => value + 1)}>Try reconnecting</button></div>}
      </fieldset>
      {step === 1 && !config && !configFailed && <p className={styles.hint} role="status">Checking the connection before sending…</p>}
      {feedback && <p className={styles.notice} role={state === "error" ? "alert" : "status"}>{feedback}</p>}
      <div className={styles.actions}>
        {step > 0 && <button type="button" className="button button-ghost" disabled={locked} onClick={() => goTo(step - 1)}><ArrowIcon direction="left"/> Back</button>}
        <button type="submit" className={`button button-primary ${step === 1 ? styles.sendButton : styles.continueButton}${locked ? ` ${styles.sending}` : ""}`} disabled={locked || (step === 1 && (!config?.accepting || configFailed))} data-sending={locked ? "true" : undefined}>
          {step < 1 ? <><span>Continue to contact details</span><ArrowIcon/></> : <><span className={styles.sendLabel}>{locked ? "Sending your enquiry…" : preview ? "Save test enquiry" : action}</span><span className={styles.rocketStage}><SendRocketIcon active={locked}/></span></>}
        </button>
      </div>
      <div className={styles.alternative}><a href={mailto}>Prefer email? Send your brief <ArrowIcon/></a><button type="button" disabled={locked} onClick={async () => { try { await navigator.clipboard.writeText(plainBrief); setCopied(true); } catch { setFeedback("Copy is unavailable. You can use the email link or select your text manually."); } }}>{copied ? <>Brief copied <CheckIcon size={15}/></> : "Copy brief"}</button></div>
    </>}
    <noscript>Please email {site.email}. The guided form needs JavaScript.</noscript>
  </form>;
}
