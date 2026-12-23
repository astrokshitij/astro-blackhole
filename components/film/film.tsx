import Link from "next/link";
import { preload } from "react-dom";
import { SITE } from "@/lib/content";
import { FilmStage } from "./film-stage";

const PAPER = "https://www.sciencedirect.com/science/article/abs/pii/S2212686425002948";
const PAPER_FREE = "https://arxiv.org/abs/2303.16590";
const YOUTUBE = "https://www.youtube.com/@astrokshitij";
const INSTAGRAM = "https://www.instagram.com/astro.kshitij/";
const NEXT_ORBIT = "https://orbit.astrokshitij.com/";
const out = { target: "_blank", rel: "noopener" } as const;

/** The home page. Words live here; pictures, light and sound live in lib/film/engine.js. */
export function Film() {
  for (const font of ["reg.woff", "hind3.woff2", "dev.woff2"])
    preload(`/film/${font}`, { as: "font", type: font.endsWith("2") ? "font/woff2" : "font/woff", crossOrigin: "anonymous" });
  return (
    <FilmStage email={SITE.email}>
      <noscript>
        <style>{`.film .act{position:static!important;opacity:1!important;visibility:visible!important;margin:12vh 7vw!important}.film #track,.film .film-head button{display:none}.film .film-head .later{display:inline-flex!important}`}</style>
      </noscript>
      <div className="film-head">
        <a href="#top" aria-label={SITE.name}><span>Astro&nbsp;</span>Kshitij</a>
        <div>
          <Link className="later wide" href="/work" prefetch={false}>Work</Link>
          <Link className="later" href="/about" prefetch={false}>About</Link>
          <Link className="later" href="/blog" prefetch={false}>Writing</Link>
          <Link className="later wide" href="/contact" prefetch={false}>Contact</Link>
          <button id="snd" type="button" aria-pressed="false">Sound</button>
          <button id="open" type="button">In short</button>
        </div>
      </div>
      <div id="track" />
      <div id="bar" />
      <div className="moon" aria-hidden="true" />
      <div className="moon" aria-hidden="true" />
      <div className="moon" aria-hidden="true" />

      <section className="act c first" data-b="">
        <h1>Kshitij means horizon. <em>Welcome to mine.</em></h1>
        <div className="links">
          <button className="t k" id="begin" type="button">Begin with sound</button>
          <span className="hint">or just scroll</span>
        </div>
      </section>

      <section className="act c" data-b="">
        <h2>This horizon belongs to a black hole.</h2>
        <p>My research asked what happens near a singularity without one.</p>
        <div className="links">
          <button className="t k" id="naked" type="button" aria-pressed="false">Take the horizon away</button>
          <a href={PAPER} {...out}>Read the paper</a>
        </div>
        <p className="hint" id="nk" aria-live="polite" style={{ margin: 0 }}>&nbsp;</p>
      </section>

      <section className="act r">
        <h2>I failed Class 6.</h2>
        <p>Three years later I was at a national science exhibition, explaining time travel and wormholes.</p>
        <div className="links"><Link className="k" href="/about" prefetch={false}>My story</Link></div>
      </section>

      <section className="act low" data-b="">
        <h2>Now I make people curious.</h2>
        <p>I explain science and physics so they start asking questions of their own.</p>
        <div className="links">
          <a className="k" href={YOUTUBE} {...out}>Watch</a>
          <Link href="/contact" prefetch={false}>Invite me to speak</Link>
          <button className="t" id="talk" type="button" aria-pressed="false">See the Delhi stage</button>
        </div>
      </section>

      <section className="act c" data-b="" id="ladakh">
        <h2 className="sw" id="lq" aria-live="polite">“What did the Big Bang collide with?”</h2>
        <p className="sw" id="ans">A child in Ladakh asked me this. What would you say?</p>
        <div className="links sw" id="opts">
          <button className="t" type="button">Nothing</button>
          <button className="t" type="button">Another universe</button>
          <button className="t" type="button">Empty space</button>
        </div>
      </section>

      <section className="act">
        <h2>See it before you name it.</h2>
        <p>Some ideas are easier to show.</p>
        <p className="hint" id="steer">Move to steer the light.</p>
      </section>

      <section className="act r">
        <h2>“Where can I study physics?”</h2>
        <p>
          Students kept asking, so I built <a className="k" href={NEXT_ORBIT} {...out}>Next Orbit</a>. Pick an exam.
        </p>
        <div className="links" id="exams">
          <button className="t" type="button">JEE Advanced</button>
          <button className="t" type="button">IAT</button>
          <button className="t" type="button">CUET</button>
          <button className="t" type="button">BITSAT</button>
        </div>
        <p className="hint" id="found" aria-live="polite">&nbsp;</p>
      </section>

      <section className="act">
        <h2>What are you curious about?</h2>
        <form id="ask">
          <input id="q" maxLength={200} autoComplete="off" aria-label="Your question" placeholder="Why is the night sky dark?" />
          <button className="t k" type="submit">Ask</button>
        </form>
        <div className="links">
          <Link href="/contact" prefetch={false}>Say hello</Link>
          <Link href="/blog" prefetch={false}>Read my notes</Link>
        </div>
        <p className="hint" id="note" aria-live="polite">Your question opens as an email to me.</p>
      </section>

      <dialog id="short" aria-labelledby="sh">
        <form method="dialog"><button className="t" type="submit">Close</button></form>
        <h2 id="sh">Kshitij, in short</h2>
        <dl>
          <dt>Physics</dt>
          <dd>MSc, astrophysics and cosmology. Co-author of <a href={PAPER} {...out}>a paper on naked singularities</a> (<a href={PAPER_FREE} {...out}>free version</a>)</dd>
          <dt>On stage</dt>
          <dd>TEDx speaker. Science Communicator Award</dd>
          <dt>On screen</dt>
          <dd>{SITE.name} on <a href={YOUTUBE} {...out}>YouTube</a> and <a href={INSTAGRAM} {...out}>Instagram</a></dd>
          <dt>Building</dt>
          <dd><a href={NEXT_ORBIT} {...out}>Next Orbit</a> and Axion</dd>
          <dt>Day job</dt>
          <dd>Content and CLM Manager, BookMyForex by MakeMyTrip</dd>
          <dt>More</dt>
          <dd className="film-nav">
            <Link href="/work" prefetch={false}>Work</Link> <Link href="/about" prefetch={false}>About</Link> <Link href="/blog" prefetch={false}>Writing</Link> <Link href="/contact" prefetch={false}>Contact</Link> <Link href="/privacy" prefetch={false}>Privacy</Link>
          </dd>
          <dt>Write to me</dt>
          <dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd>
        </dl>
      </dialog>
    </FilmStage>
  );
}
