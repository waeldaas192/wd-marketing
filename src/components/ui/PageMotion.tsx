"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useMotionPreference } from "@/lib/motion-preferences";

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const scenes = "[data-wd-scene],[data-project-reel],[data-wd-illustration],[data-media-state=image],[data-wd-band]";
const entries = "h2, [data-wd-row], .values-grid article, .resource-card, [data-studio-card], [data-reveal=copy]";
const exclude = "dialog, form, [data-project-wizard], [data-project-reel], [data-wd-illustration], [data-wd-scene]";
type Shot = { node: HTMLElement; entry: boolean; start: number; height: number; previous: string };

// Layout coordinates stay independent of the transforms applied to the artwork.
function offset(node: HTMLElement) {
  let y = 0;
  for (let el: HTMLElement | null = node; el; el = el.offsetParent as HTMLElement | null) y += el.offsetTop;
  return y;
}

export function PageMotion() {
  const pathname = usePathname();
  const { enabled } = useMotionPreference();

  useEffect(() => {
    if (!enabled || pathname === "/") return;
    const main = document.getElementById("main-content");
    if (!main || main.querySelector("[data-home-page]")) return;
    const header = document.querySelector<HTMLElement>("header[data-tone=studio]");
    const footer = document.querySelector<HTMLElement>("[data-studio-footer]");
    const abort = new AbortController();
    const options = { passive: true, signal: abort.signal };
    const shots = new Map<HTMLElement, Shot>();
    let maxScroll = 1, frame = 0, scan = true, dirty = true;
    let mark: { node: HTMLElement; draw: (p: number) => void; dispose: () => void } | undefined;
    let requested: HTMLElement | undefined;

    const request = () => {
      if (!frame && !document.hidden && !abort.signal.aborted) frame = requestAnimationFrame(paint);
    };
    const measure = () => { dirty = true; request(); };
    const clear = ({node}: Shot) => {
      node.style.removeProperty("--wd-reel");
      node.style.removeProperty("--wd-rise");
      delete node.dataset.wdEntry;
      if (node.hasAttribute("data-wd-frame")) node.dispatchEvent(new Event("wd:frame"));
    };
    const collect = () => {
      for (const [node, shot] of shots) {
        if (!node.isConnected) {
          clear(shot);
          shots.delete(node);
          if (node === mark?.node) { mark.dispose(); mark = undefined; }
        }
      }
      for (const node of main.querySelectorAll<HTMLElement>(scenes + "," + entries)) {
        if (shots.has(node) || node.parentElement?.closest(exclude)) continue;
        const entry = !node.matches(scenes);
        if (entry && (node.parentElement?.closest(entries) || node.closest("details, .case-hero"))) continue;
        if (entry) node.dataset.wdEntry = "";
        shots.set(node, {node, entry, start:0, height:0, previous:""});
      }
      if (footer && !shots.has(footer)) shots.set(footer,{node:footer, entry:false,start:0,height:0,previous:""});
    };
    function prepareMark(node: HTMLElement) {
      const canvas = node.querySelector("canvas");
      if (!canvas || requested === node || matchMedia("(forced-colors: active)").matches) return;
      requested = node;
      const net = (navigator as Navigator & {connection?: {saveData?: boolean}}).connection;
      if (net?.saveData) return;
      import("../home/ribbon").then(async ({createPageMark}) => {
        if (abort.signal.aborted || !node.isConnected) return;
        const renderer = await createPageMark(canvas, abort.signal);
        if (!renderer) return;
        if (!node.isConnected || abort.signal.aborted) { renderer.dispose(); return; }
        mark = { node, ...renderer };
        canvas.addEventListener("webglcontextlost", () => {
          delete node.dataset.ready;
          mark?.dispose();
          mark = undefined;
        }, options);
        measure();
      }).catch(() => { /* Keep the server-rendered artwork. */ });
    }

    function paint() {
      frame = 0;
      if (document.hidden || abort.signal.aborted) return;
      if (scan) { collect(); scan = false; dirty = true; }
      if (dirty) {
        for (const shot of shots.values()) {
          shot.start = offset(shot.node);
          shot.height = shot.node.offsetHeight;
          shot.previous = "";
        }
        maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
        dirty = false;
      }
      const y = scrollY, h = innerHeight;
      const progress = clamp(y / maxScroll).toFixed(5);
      main!.style.setProperty("--wd-progress", progress);
      header?.style.setProperty("--wd-reading", progress);
      for (const shot of shots.values()) {
        if (!shot.height) continue;
        const { node, entry, start, height } = shot;
        const distance = y + h - start;
        const p = clamp(distance / (entry ? Math.min(h * .36, 320) : h + height));
        const value = p.toFixed(5);
        if (value === shot.previous) continue;
        shot.previous = value;
        if (entry) {
          const rise = Math.min(38, h * .045) * (1 - p) ** 2;
          node.style.setProperty("--wd-rise", rise.toFixed(2) + "px");
        } else {
          node.style.setProperty("--wd-reel", value);
          if (node.hasAttribute("data-wd-frame")) node.dispatchEvent(new Event("wd:frame"));
          if (node.dataset.wdScene === "mark" && p > 0 && p < 1) {
            if (mark?.node === node) {
              mark.draw(p);
              node.dataset.ready = "";
            } else prepareMark(node);
          }
        }
      }
    }

    main.dataset.wdScrollPage = "";
    const size = new ResizeObserver(measure);
    size.observe(main);
    if (header) size.observe(header);
    if (footer) size.observe(footer);
    // Filters, lazy content and client navigations can replace a whole set of scenes.
    const changes = new MutationObserver(records => {
      if (!records.some(r => [...r.addedNodes, ...r.removedNodes].some(n => n.nodeType === 1))) return;
      scan = true;
      request();
    });
    changes.observe(main, {childList:true, subtree:true});
    window.addEventListener("scroll", request, options);
    window.addEventListener("resize", measure, options);
    window.addEventListener("pageshow", measure, options);
    document.addEventListener("visibilitychange", measure, options);
    document.addEventListener("toggle", measure, {...options, capture:true});
    document.fonts?.addEventListener("loadingdone", measure, options);
    request();

    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
      changes.disconnect();
      size.disconnect();
      for (const shot of shots.values()) clear(shot);
      if (mark) { delete mark.node.dataset.ready; mark.dispose(); }
      main.style.removeProperty("--wd-progress");
      header?.style.removeProperty("--wd-reading");
      delete main.dataset.wdScrollPage;
    };
  }, [enabled, pathname]);
  return null;
}
