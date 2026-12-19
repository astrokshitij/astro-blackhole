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
    let frame = 0;
    function paint() {
      frame = 0;
      const h = innerHeight;
      const boxes = sections.map((s) => s.getBoundingClientRect());
      const active = boxes.findIndex(
        (b) => b.top <= h * 0.5 && b.bottom > h * 0.5,
      );
      // Keep one complete scene readable even when a finger stops mid-swipe.
      // Let long sections scroll naturally before and after the pinned area.
      const pinned = !short.matches && !media.matches;
      root.toggleAttribute("data-flow", !pinned);
      bar.hidden = active < 0 || short.matches;
      if (active >= 0) setCurrent(active);
      sections.forEach((s, i) => {
        const b = boxes[i];
        const hidden = pinned && i !== active;
        s.classList.toggle("hiddenScene", hidden);
        s.inert = hidden;
        if (hidden) return;
        const delta = pinned
          ? Math.max(0, b.top) + Math.min(0, b.bottom - h)
          : 0;
        const r = delta / h;
        const f = pinned ? clamp(1.04 - r * 2) : 1;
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
      if (!frame) frame = requestAnimationFrame(paint);
    }
    root.dataset.active = "true";
    paint();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    media.addEventListener("change", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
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
      <select
        aria-label="Choose a chapter"
        value={current}
        onChange={(e) => {
          const target = href(Number(e.target.value));
          if (location.hash === target)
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
