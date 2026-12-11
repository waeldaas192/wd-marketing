"use client";
import Link from "next/link";
import { useEffect, useRef, type PointerEvent } from "react";
import { ArrowIcon } from "@/components/ui/Icons";
import { useMotionPreference } from "@/lib/motion-preferences";
import { DrawnCheck, PlanIcon, type PlanIconName } from "./PlanIcon";
import styles from "./pricing.module.css";

export type Plan = {
  name: string;
  icon: PlanIconName;
  price: string;
  unit: string;
  from?: boolean;
  summary: string;
  includes: string[];
  notes?: string[];
  href: string;
  cta?: string;
  featured?: boolean;
};

// Content is fully rendered and visible without JavaScript or motion.
// Motion only adds a cursor-follow light, a one-time entrance cue and hover details.
export function PricingPlans({ plans }: { plans: Plan[] }) {
  const grid = useRef<HTMLDivElement>(null);
  const { enabled } = useMotionPreference();

  useEffect(() => {
    const element = grid.current;
    if (!element || !enabled || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        element.dataset.inview = "true";
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [enabled]);

  const track = (event: PointerEvent<HTMLElement>) => {
    if (!enabled || event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${event.clientX - box.left}px`);
    card.style.setProperty("--my", `${event.clientY - box.top}px`);
  };

  return <div ref={grid} className={styles.grid}>
    {plans.map((plan, index) => <article
      key={plan.name}
      className={`${styles.plan} ${plan.featured ? styles.featured : ""}`}
      style={{ "--i": index } as React.CSSProperties}
      onPointerMove={track}
    >
      <span className={styles.spotlight} aria-hidden="true"/>
      <div className={styles.planTop}>
        <PlanIcon name={plan.icon}/>
        {plan.featured && <span className={styles.badge}><span className={styles.badgeDot} aria-hidden="true"/>Bigger plan</span>}
      </div>
      <h3>{plan.name}</h3>
      <p className={styles.price}>
        {plan.from && <span className={styles.from}>from</span>}
        <span className={styles.amount}>{plan.price}</span>
        <span className={styles.unit}>{plan.unit}</span>
      </p>
      <p className={styles.summary}>{plan.summary}</p>
      <ul className={styles.includes}>
        {plan.includes.map((item, itemIndex) => <li key={item} style={{ "--j": itemIndex } as React.CSSProperties}><DrawnCheck/><span>{item}</span></li>)}
        {plan.notes?.map(note => <li key={note} className={styles.noteItem}><svg className={styles.check} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false"><circle cx="10" cy="10" r="8.5" stroke="currentColor" strokeWidth="1.2"/><path d="M10 9v5M10 6.2v.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg><span>{note}</span></li>)}
      </ul>
      <Link className={styles.cta} href={plan.href}>
        <span>{plan.cta ?? "See the service"}</span><ArrowIcon size={16}/>
      </Link>
    </article>)}
  </div>;
}
