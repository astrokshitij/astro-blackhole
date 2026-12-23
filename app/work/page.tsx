import { EDITORIAL, selectedWork, STATS } from "@/lib/content";
import { socialMeta, FEED_ALTERNATE } from "@/lib/seo";
const title = "Selected work";
const description =
  "Explore Kshitij Pandey’s physics videos, gravitation research, AI products and growth work.";
export const metadata = {
  title,
  description,
  alternates: { canonical: "/work", types: FEED_ALTERNATE },
  ...socialMeta({ path: "/work", title, description }),
};
export default function Work() {
  const [talk, paper, audit, portfolio] = EDITORIAL.explorations;
  return (
    <div className="collection">
      <header className="work-intro">
        <div>
          <small>Kshitij Pandey &nbsp; / &nbsp; Selected work</small>
          <h1>Physics in public.</h1>
          <p>{selectedWork.intro}</p>
          <nav aria-label="Browse work">
            <a href="#science">Science ↓</a>
            <a href="#projects">Projects ↓</a>
          </nav>
        </div>
      </header>
      <div className="work-body">
        <div className="byline">
          {STATS.map((item) => (
            <span key={item.label}>
              {item.to}
              {item.suffix} {item.label.toLowerCase()}
            </span>
          ))}
          <span>TEDx speaker</span>
          <span>Perimeter SciComm Collider</span>
        </div>
        <section id="science" aria-label="Science">
          <article>
            <img
              alt="Kshitij on stage at TEDx"
              src="/images/home/tedx/3.jpg"
              style={{ objectPosition: "center 22%" }}
            />
            <div>
              <small>01 &nbsp; / &nbsp; Film</small>
              <h2>Physics in Hindi</h2>
              <p>
                How do you get from a physics degree to a life in research? It’s
                a question I’ve heard from students for years.
              </p>
              <a href="https://www.youtube.com/watch?v=maWTSFqY4nw">
                Watch the career guide ↗
              </a>
              <a href="https://www.instagram.com/astro.kshitij/">
                Short experiments ↗
              </a>
            </div>
          </article>
          {[audit, paper, talk].map((entry, i) => (
            <article key={entry.href}>
              <img
                loading="lazy"
                src={entry.image}
                alt={entry.alt}
                style={{ objectPosition: entry.focus }}
              />
              <div>
                <small>
                  0{i + 2} &nbsp; / &nbsp; {entry.category}
                </small>
                <h2>{entry.title}</h2>
                <p>{entry.description}</p>
                <a href={entry.href}>{entry.cta} ↗</a>
                {entry === paper && (
                  <a href="https://arxiv.org/abs/2303.16590">Free version ↗</a>
                )}
              </div>
            </article>
          ))}
        </section>
        <section id="projects" aria-label="Projects">
          <small>05 &nbsp; / &nbsp; Projects</small>
          <div className="projects">
            {selectedWork.projects.map((item, i) => (
              <div key={item.name}>
                <svg viewBox="0 0 300 90" aria-hidden="true">
                  {i === 0 ? (
                    <g fill="none" stroke="#ffc371">
                      {[0, 1, 2].map((n) => (
                        <ellipse
                          key={n}
                          cx="145"
                          cy="45"
                          rx={49 + 17 * n}
                          ry={12 + n * 6}
                          transform="rotate(-19 145 45)"
                        />
                      ))}
                      <circle cx="145" cy="45" r="5" fill="#ffc371" />
                      <circle cx="223.5" cy="18" r="3" fill="#ffc371" />
                    </g>
                  ) : (
                    Array.from({ length: 52 }, (_, n) => {
                      const y =
                        3 +
                        Math.pow(Math.sin(n / 16.24), 2) *
                          (12 + 21 * Math.abs(Math.cos(n * 0.56)));
                      return (
                        <path
                          key={n}
                          d={`M${22 + n * 5} ${45 - y}v${2 * y}`}
                          stroke="#a9ceeb"
                          strokeWidth="2"
                        />
                      );
                    })
                  )}
                </svg>
                <small>{item.label}</small>
                <h2>{item.name}</h2>
                <p>{item.body}</p>
                <a href={item.url}>{item.cta} ↗</a>
              </div>
            ))}
          </div>
          <a href={portfolio.href}>Product case studies ↗</a>
          <a href="/contact">Get in touch →</a>
        </section>
      </div>
    </div>
  );
}
