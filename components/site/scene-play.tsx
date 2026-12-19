"use client";

import { useEffect, useRef, useState } from "react";

const collisionPaths = ["M45 121 Q270 135 329 321", "M575 252 Q412 211 329 321"] as const;

export function CollisionDiagram() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const node = svg.current!;
    const section = node.closest("section")!;
    const root = section.closest(".cinema")!;
    const paths = Array.from(node.querySelectorAll<SVGPathElement>(".trace-path"));
    const particles = Array.from(node.querySelectorAll<SVGCircleElement>(".trace-probe"));
    const flash = node.querySelector<SVGCircleElement>(".trace-flash")!;
    const lengths = paths.map(path => path.getTotalLength());
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false, frame = 0, started = 0, done = false;
    function staticFrame() {
      paths.forEach(p => { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; });
      particles.forEach(p => { p.style.opacity = "0"; });
      flash.style.opacity = ".48";
      flash.setAttribute("r","54");
    }
    function allowed() {
      return visible && !reduce.matches && !root.hasAttribute("data-motion-paused") && !root.hasAttribute("data-scrolling") && !document.hidden;
    }
    function step(now: number) {
      frame = 0;
      if (!allowed()) { staticFrame(); return; }
      const age = (now - started) / 1000;
      const p = Math.min(1, age / 2.5);
      paths.forEach((path,i) => {
        const l = lengths[i];
        path.style.strokeDasharray = String(l);
        path.style.strokeDashoffset = String(l * (1-p));
        const at = path.getPointAtLength(l*p);
        particles[i].setAttribute("cx",String(at.x)); particles[i].setAttribute("cy",String(at.y));
        particles[i].style.opacity = String(age < 2.5 ? Math.min(1, .35 + age*2) : 0);
      });
      const glow = age >= 2.35 ? Math.exp(-Math.pow((age-2.6)/.27,2)) : 0;
      flash.style.opacity = String(.35 + .65*glow);
      flash.setAttribute("r",String(48 + glow * 37));
      if (age < 3.5) frame = requestAnimationFrame(step);
      else { staticFrame(); flash.setAttribute("r","54"); done = true; }
    }
    function run() {
      cancelAnimationFrame(frame); frame = 0;
      if (!allowed()) { staticFrame(); return; }
      done = false; started = performance.now(); frame = requestAnimationFrame(step);
    }
    const io = new IntersectionObserver(([entry]) => {
      const was = visible;
      visible = entry.isIntersecting && entry.intersectionRatio >= .52;
      if (visible && !was) { done = false; run(); }
      if (!visible) { cancelAnimationFrame(frame); frame = 0; staticFrame(); }
    }, {threshold:[0,.52]});
    const sync = () => {
      if (!allowed()) { cancelAnimationFrame(frame); frame = 0; staticFrame(); }
      else if (!done && !frame) run();
    };
    const mo = new MutationObserver(sync);
    io.observe(node); mo.observe(root,{attributes:true,attributeFilter:["data-motion-paused","data-scrolling"]});
    section.addEventListener("replay-collision",run);
    reduce.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    return () => {
      cancelAnimationFrame(frame); io.disconnect(); mo.disconnect();
      section.removeEventListener("replay-collision",run); reduce.removeEventListener("change",sync);
      document.removeEventListener("visibilitychange",sync);
    };
  }, []);
  return (
    <svg ref={svg} viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <radialGradient id="collision-glow">
          <stop stopColor="#fff6d0" />
          <stop offset=".15" stopColor="#ffbc5a" stopOpacity=".86" />
          <stop offset="1" stopColor="#ff8710" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#ffba63">
        {Array.from({ length: 26 }, (_, j) => j + 1).map(i => (
          <ellipse key={i} cx="300" cy={300 + 105 * Math.exp(-i / 5)}
            rx={i * 10} ry={i * 5} strokeOpacity={0.4 - i * 0.012} />
        ))}
        {Array.from({ length: 36 }, (_, i) => (
          <path key={i} strokeOpacity=".18"
            d={`M${300 + 260 * Math.cos((i * Math.PI) / 18)} ${300 + 130 * Math.sin((i * Math.PI) / 18)} Q300 300 300 405`} />
        ))}
        {collisionPaths.map((d,i) => (
          <g key={d}>
            <path d={d} stroke="#d49b56" strokeWidth="1" opacity=".28" />
            <path className="trace-path" d={d} stroke={i ? "#fff4db" : "#ffcb7d"} strokeWidth="2" />
            <circle className="trace-probe" r="16" fill="url(#collision-glow)" stroke="none" opacity="0" />
          </g>
        ))}
        <circle className="trace-flash" cx="329" cy="321" r="54" fill="url(#collision-glow)" stroke="none" opacity=".48" />
      </g>
    </svg>
  );
}

type Point = { x: number; y: number };
const radians = (a: number) => a * Math.PI / 180;
const vector = (a: number): Point => ({x:Math.cos(radians(a)),y:Math.sin(radians(a))});
const add = (a: Point,b: Point,t=1): Point => ({x:a.x+b.x*t,y:a.y+b.y*t});
const cross = (a: Point,b: Point) => a.x*b.y-a.y*b.x;
const subtract = (a:Point,b:Point):Point => ({x:a.x-b.x,y:a.y-b.y});
const dot = (a:Point,b:Point) => a.x*b.x+a.y*b.y;

// Snell's law in vector form. normal points INTO the transmitted medium.
function refract(d:Point,normal:Point,eta:number):Point | null {
  const tangent = subtract(d,{x:normal.x*dot(d,normal),y:normal.y*dot(d,normal)});
  const t={x:tangent.x*eta,y:tangent.y*eta};
  const k=1-dot(t,t);
  return k < 0 ? null : add(t,normal,Math.sqrt(k));
}
function intersect(p:Point,d:Point,a:Point,b:Point) {
  const edge=subtract(b,a);
  const t=cross(subtract(a,p),edge)/cross(d,edge);
  return add(p,d,t);
}
const A={x:265,y:30},B={x:140,y:246.506},C={x:390,y:246.506};
const entry=add(A,subtract(B,A),.50);
const normalIn=vector(30),normalOut=vector(-30);
const spectrum=[
  ["#ed795f",1.61],["#f5ae67",1.618],["#f5dc84",1.626],
  ["#83cbb0",1.635],["#72afe3",1.647],["#ad8cf1",1.66]
] as const;
function PrismSchematic({angle}:{angle:number}) {
  const incident=vector(angle);
  const source=add(entry,incident,(35-entry.x)/incident.x);
  const rays=spectrum.map(([color,n]) => {
    const inside=refract(incident,normalIn,1/n)!;
    const exit=intersect(entry,inside,A,C);
    const outside=refract(inside,normalOut,n);
    if(!outside) return {color,exit,end:exit};
    const right=(560-exit.x)/outside.x;
    const floor=outside.y>0?(292-exit.y)/outside.y:Infinity;
    return {color,exit,end:add(exit,outside,Math.min(right,floor))};
  });
  const coord=(p:Point)=>`${p.x},${p.y}`;
  return (
    <svg className="optics-drawing" viewBox="0 0 580 300" role="img" aria-label="Snell's law: a white ray refracts at the two prism faces into rays of different colours.">
      <defs>
        <linearGradient id="glass-tone" x1="0" x2="1" y1="0" y2="1">
          <stop stopColor="#d9b785" stopOpacity=".19"/><stop offset="1" stopColor="#6c4726" stopOpacity=".035"/>
        </linearGradient>
      </defs>
      <path d={`M${coord(A)} L${coord(B)} L${coord(C)} Z`} fill="url(#glass-tone)" stroke="#aa8759" strokeWidth="1.4"/>
      <path d={`M${coord(source)} L${coord(entry)}`} stroke="#fff5d7" strokeWidth="9" opacity=".16" fill="none"/>
      <path d={`M${coord(source)} L${coord(entry)}`} stroke="#ffefca" strokeWidth="2.2" fill="none"/>
      {rays.map(({color,exit,end}) => <g key={color} fill="none" stroke={color}>
        <path d={`M${coord(entry)} L${coord(exit)} L${coord(end)}`} strokeWidth="7" opacity=".14"/>
        <path d={`M${coord(entry)} L${coord(exit)} L${coord(end)}`} strokeWidth="1.8" opacity=".9"/>
      </g>)}
      <circle cx={entry.x} cy={entry.y} r="3" fill="#fff7d8"/>
      <circle cx={source.x} cy={source.y} r="3.5" fill="#fff7d8"/>
    </svg>
  );
}

export type Moment = "memory" | "collision" | "prism" | "claim";

export function ScenePlay({kind}:{kind:Moment}) {
  const ref=useRef<HTMLDivElement>(null);
  const [open,setOpen]=useState(false);
  const [angle,setAngle]=useState(-19);
  const labels={
    memory:open?"Back to TEDx":"Before TEDx",
    collision:"Replay collision",
    prism:open?"Back to the photo":"Play with light",
    claim:open?"Back to the photo":"Test the claim"
  };
  function onAction() {
    if(kind==="collision") {
      ref.current?.closest("section")?.dispatchEvent(new Event("replay-collision"));
      return;
    }
    setOpen(v=>!v);
  }
  return (
    <div ref={ref} className={`scene-play scene-play-${kind}`} data-open={open?"true":"false"}>
      {kind==="memory" && open && (
        <figure className="moment memory-moment">
          <img src="/images/story/9th-class-exhibition.jpg" alt="Kshitij presenting his school exhibition on time travel and wormholes."/>
          <figcaption>Class 9 · Time travel and wormholes</figcaption>
        </figure>
      )}
      {kind==="prism" && open && (
        <div className="moment optics-moment">
          <PrismSchematic angle={angle}/>
          <label className="optics-control">
            <span>Incidence <strong>{30-angle}°</strong></span>
            <input type="range" min="-25" max="-12" step="1" value={angle} onChange={e=>setAngle(Number(e.target.value))} aria-label="Angle of incidence"/>
          </label>
          <span className="optics-note">Snell’s law · illustrative glass</span>
        </div>
      )}
      {kind==="claim" && open && (
        <div className="moment claim-moment">
          <div><span>Closest conversion in the paper</span><strong>+6.3%</strong><span>above the speed of light</span></div>
          <div className="claim-rule"/>
          <div><span>Implied sunlight travel time</span><strong>5–22 s</strong><span>Actual: about 8 min 19 s</span><div className="time-bars" aria-hidden="true"><i/><i/></div></div>
        </div>
      )}
      <button type="button" className="scene-action" onClick={onAction} {...(kind==="collision"?{}:{"aria-expanded":open})}>
        <i aria-hidden="true" className={kind==="collision"?"replay-mark":"moment-mark"} />
        {labels[kind]}
        {kind!=="collision" && <span aria-hidden="true">{open?"−":"+"}</span>}
      </button>
    </div>
  );
}
