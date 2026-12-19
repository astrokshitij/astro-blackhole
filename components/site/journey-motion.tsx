"use client";
import { useEffect, useRef, useState } from "react";
export function JourneyMotion({
  page,
  labels,
  ids,
}: {
  page: string;
  labels: string[];
  ids: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const bar = ref.current!;
    const root = bar.parentElement!;
    const sections = Array.from(root.querySelectorAll("section"));
    const compact = matchMedia("(max-width: 639px), (min-width: 1024px)");
    let tracker: IntersectionObserver | undefined;
    let visual: IntersectionObserver | undefined;
    let scrollFrame = 0;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;
    const home = page === "Home";
    const activeScenes = new Set<Element>();
    const art = new Map(sections.map(s=>[s,s.querySelector<HTMLElement>(".scene-art")]));
    const trace = root.querySelector<HTMLElement>(".journey-trace span");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    function configure() {
      tracker?.disconnect();
      const edge = Math.max(0, Math.floor(innerHeight / 2) - 1);
      tracker = new IntersectionObserver((_, source) => {
        if (tracker !== source) return;
        const mid = innerHeight / 2;
        const index = sections.findIndex(section => {
          const box = section.getBoundingClientRect();
          return box.top <= mid && box.bottom > mid;
        });
        // The toolbar must never cover the article, enquiry form or footer.
        const end = root.getBoundingClientRect().bottom;
        bar.hidden = index < 0 || (!compact.matches && end < innerHeight - 4);
        if (index >= 0) setCurrent(index);
      }, { rootMargin: `-${edge}px 0px` });
      sections.forEach(section => tracker!.observe(section));
    }
    function renderScroll() {
      scrollFrame = 0;
      const box = root.getBoundingClientRect();
      const threshold = compact.matches ? innerHeight / 2 : innerHeight - 4;
      const hide = box.bottom < threshold;
      if (bar.hidden !== hide) bar.hidden = hide;
      if (!home) return;
      const clamp = (n: number) => Math.max(0, Math.min(1, n));
      const fraction = clamp(-box.top / Math.max(1, box.height - innerHeight));
      if (trace) trace.style.transform = `scaleX(${fraction.toFixed(4)})`;
      if (reduce.matches || root.hasAttribute("data-motion-paused")) return;
      // Measure only visible scenes and apply lightweight composited motion.
      const mobile = innerWidth < 761 || innerWidth <= innerHeight;
      const changes = [...activeScenes].flatMap(scene => {
        const target = art.get(scene as HTMLElement);
        if (!target || (scene as HTMLElement).classList.contains("stage")) return [];
        const rect = scene.getBoundingClientRect();
        const p = clamp((innerHeight - rect.top) / (innerHeight + rect.height));
        return [[target,p] as const];
      });
      for (const [target,p] of changes) {
        target.style.transform = `translate3d(0,${((p-.5)*(mobile?88:136)).toFixed(2)}px,0) scale(${(1.015 + p*.07).toFixed(4)})`;
      }
    }
    function onScroll() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(renderScroll);
    }
    function onSwipe() {
      if (home && !reduce.matches) {
        if (!root.hasAttribute("data-scrolling")) root.setAttribute("data-scrolling","");
        clearTimeout(settleTimer);
        settleTimer = setTimeout(()=>root.removeAttribute("data-scrolling"),140);
      }
      onScroll();
    }
    function syncMotion() {
      let saved = false;
      try { saved = localStorage.getItem("astro-motion") === "paused"; } catch {}
      const stop = saved || reduce.matches;
      root.toggleAttribute("data-motion-paused", stop);
      setPaused(stop);
      onScroll();
    }
    // Let ordinary browser scrolling own the swipe and wheel. Observe only
    // scene visibility for navigation and optional decorative animation.
    root.dataset.active = "true";
    configure();
    syncMotion();
    visual = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-on-screen", entry.isIntersecting);
        if (entry.isIntersecting) activeScenes.add(entry.target);
        else activeScenes.delete(entry.target);
      }
      onScroll();
    });
    sections.forEach(section => visual!.observe(section));
    window.addEventListener("resize", configure);
    window.addEventListener("resize", onScroll);
    onScroll();
    window.addEventListener("scroll", onSwipe, { passive: true });
    reduce.addEventListener("change", syncMotion);
    return () => {
      tracker?.disconnect();
      visual?.disconnect();
      cancelAnimationFrame(scrollFrame);
      clearTimeout(settleTimer);
      root.removeAttribute("data-scrolling");
      window.removeEventListener("resize", configure);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("scroll", onSwipe);
      reduce.removeEventListener("change", syncMotion);
    };
  }, []);

  function toggleMotion() {
    const root = ref.current!.parentElement!;
    const stop = !paused;
    root.toggleAttribute("data-motion-paused", stop);
    try { localStorage.setItem("astro-motion", stop ? "paused" : "playing"); } catch {}
    setPaused(stop);
  }

  const href = (i: number) => "#" + ids[i];
  const end = current === labels.length - 1;
  const more = ["About", "Contact", "Writing"].includes(page);
  return (
    <div ref={ref} className="progressbar">
      <div className="chapter-count">
        <span>{page} / {String(current + 1).padStart(2, "0")}</span>
        {(page === "Home" || page === "Contact") && <button type="button" className="ambient-toggle"
          title={paused ? "Resume ambient motion" : "Pause ambient motion"}
          aria-label={paused ? "Resume ambient motion" : "Pause ambient motion"}
          onClick={toggleMotion}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            {paused ? <path d="M5 3 13 8 5 13Z" /> : <path d="M4.5 3h2v10h-2zM9.5 3h2v10h-2z" />}
          </svg>
        </button>}
      </div>
      <label className="chapter-picker">
        <span><span className="chapter-wide">Chapters</span><span className="chapter-small">{String(current + 1).padStart(2, "0")}/{String(labels.length).padStart(2, "0")}</span></span>
        <select
          aria-label="Choose a chapter"
          value={current}
          onChange={(e) => {
            const target = href(Number(e.target.value));
            if (location.hash !== target) history.pushState(null, "", target);
            document.querySelector(target)?.scrollIntoView({behavior: "instant"});
          }}
        >
          {labels.map((label, i) => (
            <option value={i} key={label}>
              {i + 1}. {label}
            </option>
          ))}
        </select>
      </label>
      <div className="dots">
        {labels.map((label, i) => (
          <a
            href={href(i)}
            key={label}
            aria-label={"Go to " + label}
            aria-current={current === i ? "step" : undefined}
            className={current === i ? "on" : ""}
          >
            <span />
          </a>
        ))}
      </div>
      <a
        href={
          end
            ? more
              ? "#details"
              : page === "Home"
                ? "#chapter-1"
                : "/"
            : href(current + 1)
        }
      >
        {end && !more ? "Home ↑" : "Next ↓"}
      </a>
    </div>
  );
}
