// One reversible playhead for the camera, drawing, browser and handset.
// Keep the link, title and dimensions independent of the playhead.
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const ease = (a: number, b: number, value: number) => {
  const t = clamp((value - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export function playStoneStory(card: HTMLElement, select: (index: number) => void) {
  const stage = card.querySelector<HTMLElement>(".sg-device")!;
  let raf = 0, last = 0, value = -1, previousChapter = -1;
  let manual: number | null = null, chosenAt = 0;
  let visible = true, closed = false;
  const props = ["--shot", "--catalogue", "--site", "--phone", "--sketch", "--travel"];

  function paint(p: number) {
    const levels = [
      p, ease(.19, .45, p), ease(.57, .83, p), ease(.75, .97, p),
      ease(.03, .19, p) * (1 - ease(.24, .45, p)), ease(0, .75, p)
    ];
    props.forEach((prop, i) => card.style.setProperty(prop, levels[i].toFixed(4)));
    const chapter = p < .32 ? 0 : p < .70 ? 1 : 2;
    if (chapter !== previousChapter) {
      previousChapter = chapter;
      select(chapter);
    }
  }

  function schedule() {
    if (!raf && visible && !closed && !document.hidden) raf = requestAnimationFrame(tick);
  }
  function tick(now: number) {
    raf = 0;
    if (!visible || closed || document.hidden) return;
    const top = card.getBoundingClientRect().top;
    const h = window.innerHeight;
    // In portrait the artwork follows the copy, so time the reveal to the artwork.
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const y = mobile ? stage.getBoundingClientRect().top : top;
    const start = h * (mobile ? .93 : .73);
    const end = mobile ? Math.min(h * .36, 300) : Math.min(h * .18, 148);
    const target = manual ?? clamp((start - y) / Math.max(1, start - end));
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    const delta = target - value;
    const settled = value < 0 || Math.abs(delta) < .001;
    value = settled ? target : value + delta * (1 - Math.exp(-dt / (manual === null ? 65 : 105)));
    paint(value);
    if (!settled) schedule();
    else last = 0;
  }

  function onScroll() {
    // Ignore small scroll nudges after tapping. A deliberate scroll resumes the story.
    if (manual !== null && Math.abs(window.scrollY - chosenAt) > 36) manual = null;
    schedule();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      manual = null;
      value = -1;
      last = 0;
    }
    schedule();
  });
  observer.observe(card);
  const resize = new ResizeObserver(schedule);
  resize.observe(card);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", schedule);
  document.addEventListener("visibilitychange", schedule);
  schedule();

  return {
    go(index: number) {
      chosenAt = window.scrollY;
      manual = index / 2;
      schedule();
    },
    dispose() {
      closed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", onScroll);
      props.forEach(prop => card.style.removeProperty(prop));
    }
  };
}
