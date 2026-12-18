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
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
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
        const r = (Math.max(0, b.top) + Math.min(0, b.bottom - h)) / h;
        const shown = Math.abs(r) < 1;
        s.classList.toggle("hiddenScene", !shown);
        s.inert = !shown || Math.abs(r) > 0.54;
        if (!shown) return;
        const f = media.matches ? 1 : clamp(1.04 - r * 1.25);
        s.style.setProperty("--r", String(media.matches ? 0 : r));
        s.style.setProperty(
          "--v",
          String(r < 0 ? clamp(1 + (r + 0.55) * 2.23) : 1 - r * r),
        );
        s.style.setProperty("--t", String(clamp(1.24 - Math.abs(r) * 2.2)));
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
