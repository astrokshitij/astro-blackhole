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
    function onScroll() {
      const end = root.getBoundingClientRect().bottom;
      const threshold = compact.matches ? innerHeight / 2 : innerHeight - 4;
      const hide = end < threshold;
      if (bar.hidden !== hide) bar.hidden = hide;
    }
    function syncMotion() {
      let saved = false;
      try { saved = localStorage.getItem("astro-motion") === "paused"; } catch {}
      const stop = saved || reduce.matches;
      root.toggleAttribute("data-motion-paused", stop);
      setPaused(stop);
    }
    // Let ordinary browser scrolling own the swipe and wheel. Observe only
    // scene visibility for navigation and optional decorative animation.
    root.dataset.active = "true";
    configure();
    syncMotion();
    visual = new IntersectionObserver(entries => {
      for (const entry of entries)
        entry.target.toggleAttribute("data-on-screen", entry.isIntersecting);
    });
    sections.forEach(section => visual!.observe(section));
    window.addEventListener("resize", configure);
    window.addEventListener("scroll", onScroll, { passive: true });
    reduce.addEventListener("change", syncMotion);
    return () => {
      tracker?.disconnect();
      visual?.disconnect();
      window.removeEventListener("resize", configure);
      window.removeEventListener("scroll", onScroll);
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
