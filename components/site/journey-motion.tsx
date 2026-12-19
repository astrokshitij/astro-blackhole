"use client";
import { useEffect, useRef, useState } from "react";
const clamp = (v: number) => Math.min(1, Math.max(0, v));
export function JourneyMotion({
  page,
  labels,
}: {
  page: string;
  labels: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const bar = ref.current!,
      root = bar.parentElement!;
    const sections = Array.from(root.querySelectorAll("section"));
    const short = matchMedia("(max-height: 555px)");
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const touch = matchMedia(
      "(max-width: 900px), (pointer: coarse), (max-aspect-ratio: 1/1)",
    );
    let frame = 0;
    let tracker: IntersectionObserver | undefined;
    let flow = false;

    // In native flow, the browser owns the entire swipe. Only the chapter
    // picker needs to know when a section crosses the viewport midpoint.
    function configure() {
      tracker?.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
      const wasFlow = flow;
      flow = short.matches || touch.matches || media.matches;
      root.toggleAttribute("data-flow", flow);
      if (!flow) {
        paint();
        window.addEventListener("scroll", schedule, { passive: true });
        return;
      }
      if (!wasFlow) {
        for (const section of sections) {
          section.inert = false;
          section.classList.remove("hiddenScene");
          for (const prop of ["--shift", "--beam", "--r"])
            section.style.removeProperty(prop);
          section.querySelectorAll(".path, .flash").forEach(el =>
            el.removeAttribute("style"),
          );
        }
      }
      const edge = Math.max(0, Math.floor(innerHeight / 2) - 1);
      tracker = new IntersectionObserver((_, source) => {
        if (tracker !== source) return;
        const mid = innerHeight / 2;
        const index = sections.findIndex(section => {
          const box = section.getBoundingClientRect();
          return box.top <= mid && box.bottom > mid;
        });
        bar.hidden = index < 0 || short.matches;
        if (index >= 0) setCurrent(index);
      }, { rootMargin: `-${edge}px 0px` });
      sections.forEach(section => tracker!.observe(section));
    }
    function paint() {
      frame = 0;
      const h = innerHeight;
      const boxes = sections.map((s) => s.getBoundingClientRect());
      const active = boxes.findIndex(
        (b) => b.top <= h * 0.5 && b.bottom > h * 0.5,
      );
      bar.hidden = active < 0;
      if (active >= 0) setCurrent(active);
      sections.forEach((s, i) => {
        const b = boxes[i];
        const hidden = i !== active;
        s.classList.toggle("hiddenScene", hidden);
        s.inert = hidden;
        if (hidden) return;
        const delta = Math.max(0, b.top) + Math.min(0, b.bottom - h);
        const r = delta / h;
        const f = clamp(1.04 - r * 2);
        s.style.setProperty("--r", String(r));
        const shift =
          (i === 0 && delta > 0) || (i === sections.length - 1 && delta < 0)
            ? 0
            : -delta;
        s.style.setProperty("--shift", shift + "px");
        s.style.setProperty("--beam", String(f));
        s.querySelectorAll<SVGPathElement>(".path").forEach((path) => {
          const pt = path.getPointAtLength(path.getTotalLength() * f);
          path.style.strokeDashoffset = String(1 - f);
          path.nextElementSibling?.setAttribute("cx", String(pt.x));
          path.nextElementSibling?.setAttribute("cy", String(pt.y));
        });
        const flash = s.querySelector<SVGElement>(".flash");
        if (flash) flash.style.opacity = String(clamp((f - 0.87) * 8));
      });
    }
    function schedule() {
      if (!flow && !frame) frame = requestAnimationFrame(paint);
    }
    root.dataset.active = "true";
    configure();
    window.addEventListener("resize", configure);
    const queries = [media, touch, short];
    queries.forEach(q => q.addEventListener("change", configure));
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    return () => {
      cancelAnimationFrame(frame);
      tracker?.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", configure);
      queries.forEach(q => q.removeEventListener("change", configure));
    };
  }, []);
  const href = (i: number) =>
    page === "Home" && i === 9 ? "#work" : "#chapter-" + (i + 1);
  const end = current === labels.length - 1;
  const more = ["About", "Contact", "Writing"].includes(page);
  return (
    <div ref={ref} className="progressbar">
      <span>
        {page} / {String(current + 1).padStart(2, "0")}
      </span>
      <label className="chapter-picker">
        <span>Chapters</span>
        <select
          aria-label="Choose a chapter"
          value={current}
          onChange={(e) => {
            const target = href(Number(e.target.value));
            if (ref.current?.parentElement?.hasAttribute("data-flow")) {
              if (location.hash !== target) history.pushState(null, "", target);
              document.querySelector(target)?.scrollIntoView({behavior: "instant"});
            } else if (location.hash === target)
              document.querySelector(target)?.scrollIntoView();
            else location.hash = target;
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
