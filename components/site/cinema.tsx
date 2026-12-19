import { lightChapters } from "@/lib/content";
import { AmbientPhoto } from "./ambient-photo";
import { JourneyMotion } from "./journey-motion";

import { CollisionDiagram, ScenePlay, type Moment } from "./scene-play";

export function Cinema({ page }: { page: keyof typeof lightChapters }) {
  const chapters = lightChapters[page];
  return (
    <div className="cinema" data-page={page} data-flow>
      {chapters.map((s, i) => {
        const Title = i ? "h2" : "h1";
        const [first, second] = s.title.split("<br>");
        const archive = "caption" in s;
        const play: Moment | undefined = page === "Home" ? ({stage:"memory",motion:"collision",prism:"prism",claim:"claim"} as Record<string,Moment>)[s.style] : undefined;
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
                <CollisionDiagram />
              ) : (
                <div className="scene-art">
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
                </div>
              )}
            </div>
            {play && <ScenePlay kind={play} />}
            <div className="copy">
              {(!("eyebrow" in s) || s.eyebrow) && <small>{s.label}</small>}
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
      {page === "Home" && <div className="journey-trace" aria-hidden="true"><span /></div>}
      <JourneyMotion page={page} labels={chapters.map((s) => s.label)} ids={chapters.map((s,i) => page === "Home" && s.id === "builder" ? "work" : "chapter-" + (i + 1))} />
    </div>
  );
}
