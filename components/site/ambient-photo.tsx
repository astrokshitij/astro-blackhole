"use client";

import { useEffect, useRef } from "react";

export type AmbientKind = "horizon" | "ladakh" | "chai" | "prism";
type Bounds = readonly [number, number, number, number];

// Image coordinates are calibrated to the original 800 × 450 composition.
// A tiny canvas covers only the moving subject, never the copy or entire page.
const bounds: Record<AmbientKind, Bounds> = {
  horizon: [444, 194, 300, 114],
  ladakh: [330, 81, 466, 105],
  chai: [451, 129, 177, 113],
  prism: [200, 175, 600, 76],
};
const TAU = Math.PI * 2;

function light(g: CanvasRenderingContext2D, t: number) {
  const strength = 0.5 - 0.5 * Math.cos(t * TAU / 8);
  g.globalCompositeOperation = "lighter";
  g.save();
  g.translate(576, 248);
  g.scale(105, 37);
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  glow.addColorStop(0, `rgba(255,180,79,${0.035 + strength * 0.20})`);
  glow.addColorStop(0.38, `rgba(255,115,30,${strength * 0.07})`);
  glow.addColorStop(1, "transparent");
  g.fillStyle = glow;
  g.fillRect(-1, -1, 2, 2);
  g.restore();
  g.globalCompositeOperation = "source-over";
}

function bird(g: CanvasRenderingContext2D, t: number) {
  // A short glide followed by a long absence, with a few gentle wingbeats.
  const f = (t % 25) / 12;
  if (f > 1) return;
  const x = 783 - f * 435;
  const y = 145 - 12 * f + 6 * Math.sin(f * TAU);
  const beat = Math.pow(Math.max(0, Math.cos(t * 1.15)), 6);
  const wing = -1.6 + 3.2 * Math.sin(t * 9.3) * beat;
  g.save();
  g.globalAlpha = Math.min(1, f * 10, (1 - f) * 10) * 0.92;
  g.translate(x, y);
  g.rotate(0.09 * Math.sin(f * TAU));
  g.scale(1.25,1.25);
  g.fillStyle = "#120f0e";
  g.beginPath();
  g.moveTo(0, 0.4);
  g.quadraticCurveTo(-4, wing - 1.3, -7.4, wing - 0.2);
  g.quadraticCurveTo(-3.4, wing + 1.1, -1, 1.5);
  g.lineTo(-0.4, 2.15);
  g.lineTo(0.8, 1.5);
  g.quadraticCurveTo(3.5, wing + 1.1, 7.4, wing - 0.2);
  g.quadraticCurveTo(4, wing - 1.3, 0, 0.4);
  g.fill();
  g.restore();
}

// Gently amplify the actual photographed refraction, preserving the
// spectrum and position of the light. The feathered patch never moves the glass.
function makePrism(image: HTMLImageElement) {
  const [x,y,w,h] = bounds.prism;
  const layer = document.createElement("canvas");
  layer.width = w * 2; layer.height = h * 2;
  const c = layer.getContext("2d")!;
  const sx = image.naturalWidth / 800, sy = image.naturalHeight / 450;
  c.drawImage(image, x*sx, y*sy, w*sx, h*sy, 0,0,w*2,h*2);
  c.globalCompositeOperation = "destination-in";
  const gradient = c.createLinearGradient(0,0,0,h*2);
  gradient.addColorStop(0,"transparent");
  gradient.addColorStop(.32,"#000");
  gradient.addColorStop(.66,"#000");
  gradient.addColorStop(1,"transparent");
  c.fillStyle = gradient; c.fillRect(0,0,w*2,h*2);
  const side = c.createLinearGradient(0,0,w*2,0);
  side.addColorStop(0,"transparent"); side.addColorStop(.3,"#000"); side.addColorStop(1,"#000");
  c.fillStyle=side; c.fillRect(0,0,w*2,h*2);
  const pulse = document.createElement("canvas");
  pulse.width = layer.width; pulse.height = layer.height;
  const beam = pulse.getContext("2d")!;
  return (target: CanvasRenderingContext2D, t: number) => {
    target.save();
    target.globalCompositeOperation = "lighter";
    target.globalAlpha = .06 + .16 * (.5 - .5*Math.cos(t * TAU / 7));
    target.drawImage(layer, x,y,w,h);
    // A passing illumination sweeps along the photographed beam. Feathered
    // from the original source, not a synthetic ray painted over the glass.
    const age = (t % 7.5) / 3.2;
    if (age < 1) {
      beam.globalCompositeOperation = "source-over";
      beam.clearRect(0,0,pulse.width,pulse.height);
      beam.drawImage(layer,0,0);
      beam.globalCompositeOperation = "destination-in";
      const center = -160 + age*(pulse.width+320);
      const spotlight = beam.createLinearGradient(center-160,0,center+160,0);
      spotlight.addColorStop(0,"transparent"); spotlight.addColorStop(.5,"#000");
      spotlight.addColorStop(1,"transparent");
      beam.fillStyle=spotlight; beam.fillRect(0,0,pulse.width,pulse.height);
      target.globalAlpha = .52;
      target.drawImage(pulse,x,y,w,h);
    }
    target.restore();
  };
}

// Move the real photographed steam instead of overlaying a second, unrelated
// smoke plume. Elliptical feathering leaves the chair, cups and rim still.
function makeSteam(image: HTMLImageElement) {
  const patches = [
    { x: 459, y: 139, w: 91, h: 99, phase: 0 },
    { x: 558, y: 166, w: 57, h: 57, phase: 2.2 },
  ].map((p) => {
    const scale = 2;
    const canvas = document.createElement("canvas");
    canvas.width = p.w * scale;
    canvas.height = p.h * scale;
    const context = canvas.getContext("2d")!;
    const mask = document.createElement("canvas");
    mask.width = canvas.width;
    mask.height = canvas.height;
    const m = mask.getContext("2d")!;
    m.translate(mask.width / 2, mask.height / 2);
    m.scale(mask.width / 2, mask.height / 2);
    const feather = m.createRadialGradient(0, 0, 0, 0, 0, 1);
    feather.addColorStop(0, "rgba(0,0,0,0.96)");
    feather.addColorStop(0.58, "rgba(0,0,0,0.88)");
    feather.addColorStop(1, "rgba(0,0,0,0)");
    m.fillStyle = feather;
    m.fillRect(-1, -1, 2, 2);
    return { ...p, scale, canvas, context, mask };
  });
  const sx = image.naturalWidth / 800;
  const sy = image.naturalHeight / 450;
  return (target: CanvasRenderingContext2D, t: number) => {
    for (const { x, y, w, h, phase, scale, canvas, context, mask } of patches) {
      context.globalCompositeOperation = "source-over";
      // Small changes in curvature travel upwards through the existing wisps.
      for (let row = 0; row < h * scale; row += 2) {
        const v = row / (h * scale);
        const envelope = Math.sin(Math.PI * v);
        const wave = t * 2.2 + v * 12 + phase;
        const dx = envelope * (5.5 * Math.sin(wave) + 1.8 * Math.sin(wave * 0.67));
        const dy = envelope * (4.0 * Math.cos(wave * 0.91) + 1.4 * Math.sin(t * 1.1 + v*19));
        context.drawImage(
          image, (x + dx) * sx, (y + row / scale + dy) * sy, w * sx, 2 / scale * sy,
          0, row, w * scale, 2,
        );
      }
      context.globalCompositeOperation = "destination-in";
      context.drawImage(mask, 0, 0);
      context.globalCompositeOperation = "source-over";
      target.drawImage(canvas, x, y, w, h);
      // A faint moving highlight rides upward through the original translucent
      // vapor. It expands and fades near the top, without shifting the cup.
      const age = ((t * .16 + phase * .13) % 1);
      const py = y + h*(.89-age*.78);
      const px = x + w*(.51 + .13*Math.sin(age*8+phase));
      target.save();
      target.translate(px,py);
      const spread = 3 + age*7;
      target.scale(spread, 5 + age*8);
      const light = target.createRadialGradient(0,0,0,0,0,1);
      light.addColorStop(0,`rgba(234,181,117,${.14 * Math.sin(age*Math.PI)})`);
      light.addColorStop(1,"transparent");
      target.fillStyle=light;
      target.fillRect(-1,-1,2,2);
      target.restore();
    }
  };
}

export function AmbientPhoto({ kind }: { kind: AmbientKind }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const layer = canvas.parentElement!;
    const image = layer.querySelector<HTMLImageElement>("img.bg:not(.dim)")!;
    const root = layer.closest(".cinema")!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const g = context;
    const [left, top, width, height] = bounds[kind];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, ready = false, frame = 0, last = 0, t = kind === "ladakh" ? 3 : 0;
    let drawSteam: ReturnType<typeof makeSteam> | undefined;
    let drawPrism: ReturnType<typeof makePrism> | undefined;

    function render() {
      g.clearRect(left, top, width, height);
      if (kind === "horizon") light(g, t);
      else if (kind === "ladakh") bird(g, t);
      else if (kind === "prism") drawPrism?.(g,t);
      else drawSteam?.(g, t);
    }
    function layout() {
      if (!image.complete || !image.naturalWidth || !image.clientWidth) return;
      const css = getComputedStyle(image);
      const ratio = Math.max(image.clientWidth / 800, image.clientHeight / 450);
      // All three photographs use object-fit: cover and percentage object positions.
      const [px, py] = css.objectPosition.split(" ").map((v) => parseFloat(v) / 100);
      const x = image.offsetLeft + (image.clientWidth - ratio * 800) * px;
      const y = image.offsetTop + (image.clientHeight - ratio * 450) * py;
      const dpr = Math.min(innerWidth < 761 ? 1.25 : 2, Math.max(1, devicePixelRatio * ratio));
      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      Object.assign(canvas.style, {
        left: `${x + left * ratio}px`, top: `${y + top * ratio}px`,
        width: `${width * ratio}px`, height: `${height * ratio}px`,
      });
      g.setTransform(canvas.width / width, 0, 0, canvas.height / height,
        -left * canvas.width / width, -top * canvas.height / height);
      if (kind === "chai" && !drawSteam) drawSteam = makeSteam(image);
      if (kind === "prism" && !drawPrism) drawPrism = makePrism(image);
      ready = true;
      reconcile();
    }
    function allowed() {
      return ready && visible && !reduce.matches && !document.hidden &&
        !root.hasAttribute("data-motion-paused");
    }
    function tick(now: number) {
      frame = 0;
      if (!allowed() || root.hasAttribute("data-scrolling")) return;
      const elapsed = now - last;
      if (elapsed >= 1000 / 24) {
        t += Math.min(elapsed, 100) / 1000;
        last = now;
        render();
      }
      frame = requestAnimationFrame(tick);
    }
    function reconcile() {
      if (!allowed()) {
        cancelAnimationFrame(frame);
        frame = 0;
        canvas.style.visibility = "hidden";
      } else {
        canvas.style.visibility = "visible";
        if (root.hasAttribute("data-scrolling")) {
          cancelAnimationFrame(frame); frame = 0; return;
        }
        if (!frame) {
          last = performance.now();
          render();
          frame = requestAnimationFrame(tick);
        }
      }
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.01;
      reconcile();
    }, { threshold: [0, 0.01] });
    io.observe(canvas);
    const resize = new ResizeObserver(layout);
    resize.observe(image);
    const settings = new MutationObserver(reconcile);
    settings.observe(root, { attributes: true, attributeFilter: ["data-motion-paused", "data-scrolling"] });
    image.addEventListener("load", layout);
    reduce.addEventListener("change", reconcile);
    document.addEventListener("visibilitychange", reconcile);
    layout();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      resize.disconnect();
      settings.disconnect();
      image.removeEventListener("load", layout);
      reduce.removeEventListener("change", reconcile);
      document.removeEventListener("visibilitychange", reconcile);
    };
  }, [kind]);
  return <canvas ref={ref} className="ambient-photo" data-ambient={kind} aria-hidden="true" />;
}
