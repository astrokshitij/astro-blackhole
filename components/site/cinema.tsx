import { lightChapters } from "@/lib/content";
import { AmbientPhoto } from "./ambient-photo";
import { JourneyMotion } from "./journey-motion";

const collisionPaths = ["M45 121 Q270 135 329 321", "M575 252 Q412 211 329 321"] as const;

function Diagram() {
  return (
    <svg viewBox="0 0 600 600" aria-hidden="true">
      <defs>
        <radialGradient id="collision-glow">
          <stop stopColor="#fff6d0" />
          <stop offset=".15" stopColor="#ffbc5a" stopOpacity=".86" />
          <stop offset="1" stopColor="#ff8710" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#ffba63">
        {Array.from({ length: 26 }, (_, j) => j + 1).map((i) => (
          <ellipse key={i} cx="300" cy={300 + 105 * Math.exp(-i / 5)}
            rx={i * 10} ry={i * 5} strokeOpacity={0.4 - i * 0.012} />
        ))}
        {Array.from({ length: 36 }, (_, i) => (
          <path key={i} strokeOpacity=".18"
            d={`M${300 + 260 * Math.cos((i * Math.PI) / 18)} ${300 + 130 * Math.sin((i * Math.PI) / 18)} Q300 300 300 405`} />
        ))}
        {collisionPaths.map((d, i) => (
          <g key={d}>
            <path className="path" d={d} stroke={i ? "#fff4db" : "#ffcb7d"} strokeWidth="1.6" />
            <circle className="particle" r="10" fill="url(#collision-glow)" stroke="none"
              style={{ offsetPath: `path('${d}')` }} />
          </g>
        ))}
        <circle className="flash" cx="329" cy="321" r="54" fill="url(#collision-glow)" stroke="none" />
      </g>
    </svg>
  );
}

export function Cinema({ page }: { page: keyof typeof lightChapters }) {
  const chapters = lightChapters[page];
  return (
    <div className="cinema" data-page={page} data-flow>
      {chapters.map((s, i) => {
        const Title = i ? "h2" : "h1";
        const [first, second] = s.title.split("<br>");
        const archive = "caption" in s;
        return (
          <section
            id={page === "Home" && s.id === "builder" ? "work" : "chapter-" + (i + 1)}
            key={s.label}
            className={s.style}
          >
            <div className="layer">
              {archive ? (
                <figure className="photo-print">
                  <img
                    alt={s.caption}
                    src={s.src}
                    loading={i > 1 ? "lazy" : "eager"}
                  />
                  <figcaption>{s.caption}</figcaption>
                </figure>
              ) : s.style.startsWith("motion") ? (
                <Diagram />
              ) : (
                <>
                  <img
                    className="bg"
                    loading={i > 1 ? "lazy" : "eager"}
                    fetchPriority={i === 0 ? "high" : "low"}
                    alt={
                      s.style === "stage"
                        ? "Kshitij Pandey speaking at TEDx"
                        : ""
                    }
                    src={s.src}
                  />
                  {(s.id === "horizon" || s.id === "ladakh" || s.id === "chai" || s.id === "prism") && (
                    <AmbientPhoto kind={s.id} />
                  )}
                </>
              )}
            </div>
            <div className="copy">
              <small>{s.label}</small>
              <Title className="headline">
                {first}
                {second && (
                  <>
                    <br />
                    <em>{second.replace(/<\/?em>/g, "")}</em>
                  </>
                )}
              </Title>
              {s.body && <p>{s.body}</p>}
              {s.style === "stage" && (
                <div className="credits">
                  100+ talks · TEDx speaker · Perimeter SciComm Collider
                </div>
              )}
              <div className={s.style === "index" ? "archive-links" : "links"}>
                {s.links.map((a) => (
                  <a
                    className={s.style === "index" ? "row" : undefined}
                    href={a.url}
                    key={a.text}
                    {...(a.url.startsWith("https:")
                      ? { target: "_blank", rel: "noopener" }
                      : {})}
                  >
                    {a.text}
                  </a>
                ))}
              </div>
            </div>
          </section>
        );
      })}
      <JourneyMotion page={page} labels={chapters.map((s) => s.label)} ids={chapters.map((s,i) => page === "Home" && s.id === "builder" ? "work" : "chapter-" + (i + 1))} />
    </div>
  );
}
