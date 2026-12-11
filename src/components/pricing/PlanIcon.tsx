import styles from "./pricing.module.css";

export type PlanIconName = "pages" | "care" | "growth" | "search" | "meta" | "social";

// Each icon is drawn with separate parts so CSS can animate one detail on hover
// (cursor blink, wrench turn, bars rising, magnifier scan, signal pulse, bubbles pop).
export function PlanIcon({ name }: { name: PlanIconName }) {
  return <span className={styles.icon} data-icon={name} aria-hidden="true">
    <span className={styles.iconHalo}/>
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" focusable="false">
      {name === "pages" && <>
        <rect x="6" y="8" width="28" height="24" rx="4"/>
        <path d="M6 14h28"/>
        <circle cx="10.5" cy="11" r=".6" fill="currentColor"/><circle cx="13.5" cy="11" r=".6" fill="currentColor"/>
        <path className={styles.iconLine} d="M11 20h12M11 25h8"/>
        <path className={styles.iconCursor} d="M27 19v8"/>
      </>}
      {name === "care" && <>
        <path d="M20 5 8 10v9c0 7.5 5.1 13.4 12 16 6.9-2.6 12-8.5 12-16v-9L20 5Z"/>
        <path className={styles.iconTick} d="m14.5 20 4 4 7-8"/>
      </>}
      {name === "growth" && <>
        <path d="M7 33h26"/>
        <path className={styles.iconBar} d="M11 33v-7"/>
        <path className={styles.iconBar} d="M18 33v-12"/>
        <path className={styles.iconBar} d="M25 33v-17"/>
        <path className={styles.iconSpark} d="M10 17 17 11l5 4 9-8M26 7h5v5"/>
      </>}
      {name === "search" && <>
        <g className={styles.iconLens}><circle cx="17" cy="17" r="9"/><path d="m24 24 9 9"/></g>
        <path className={styles.iconLine} d="M13 17h8"/>
      </>}
      {name === "meta" && <>
        <path d="M7 17v6a2 2 0 0 0 2 2h3l9 6V9l-9 6H9a2 2 0 0 0-2 2Z"/>
        <path className={styles.iconWave} d="M26 15.5a6 6 0 0 1 0 9"/>
        <path className={styles.iconWave2} d="M29.5 12a11 11 0 0 1 0 16"/>
      </>}
      {name === "social" && <>
        <path className={styles.iconBubble} d="M8 9h17a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-9l-6 5v-5H8a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3Z"/>
        <path className={styles.iconHeart} d="M16.5 19.5s-4-2.4-4-5a2.2 2.2 0 0 1 4-1.3 2.2 2.2 0 0 1 4 1.3c0 2.6-4 5-4 5Z"/>
        <path d="M31 16h1a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-1v4l-5-4h-6"/>
      </>}
    </svg>
  </span>;
}

export function DrawnCheck() {
  return <svg className={styles.check} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
    <circle className={styles.checkRing} cx="10" cy="10" r="9"/>
    <path className={styles.checkMark} d="m6 10.4 2.6 2.6L14.2 7.4"/>
  </svg>;
}
