import Link from "next/link";
import { StudioMark } from "@/components/ui/PageHero";
import { ArrowIcon } from "@/components/ui/Icons";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.page} aria-labelledby="not-found-title">
      <div className={`container ${styles.shell}`}>
        <div className={styles.meta}>
          <strong><span aria-hidden="true" />404 / Page not found</strong>
          <span>WD Marketing</span>
        </div>

        <div className={styles.layout}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>A small detour</p>
            <h1 id="not-found-title">This route lost<br /><span>the signal.</span></h1>
            <p className={styles.intro}>The page may have moved, changed or never existed. Let’s reconnect you with something useful.</p>
            <div className={styles.actions}>
              <Link href="/" className={styles.primary}>Return home <ArrowIcon /></Link>
              <Link href="/services" className={styles.secondary}>Explore services <ArrowIcon /></Link>
            </div>
            <p className={styles.note}>No data was lost. Only this page is missing.</p>
          </div>

          <StudioMark/>
        </div>

        <div className={styles.bottom}>
          <span>WD / ERROR 404</span>
          <span>Web · Search · Paid · Measurement</span>
        </div>
      </div>
    </section>
  );
}
