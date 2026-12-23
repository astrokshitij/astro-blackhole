# astrokshitij.com

Personal brand site for Astro Kshitij (Kshitij Pandey), science communicator.
Live at https://astrokshitij.com. Owner is **not a developer**: explain in plain
steps, never assume a terminal, and check the real result rather than trusting
that a change took effect.

## Stack

Next.js 16 (App Router) + React 19 + TypeScript + Tailwind v4, deployed from
GitHub to Vercel on push to `main`. The home page is a WebGL scroll film.

Palette ("Prism Light", one accent only): obsidian `#08090c` base, soft pearl
`#f2efe8` text, beam gold `#f0b545` accent (hover `#f8cd78`; `#8a5a00` on the
light reading theme, which passes 4.5:1 on white). The prism's beam is tinted
the same warm white, so the gold reads as the colour of the light. Rainbow colours
appear in exactly three deliberate places: the hero prism, the 1px hairline
(`.credibility::before`, `footer::before`), and the home-only scroll fan
(`spectrum-scroll.tsx`). Do not add rainbow colour anywhere else.

Routes: `/`, `/about`, `/blog`, `/blog/[slug]`, `/contact`, `/privacy`, plus 404, sitemap, robots. Old `/workshops*` URLs
redirect to `/` (see `next.config.ts`).

## Where things are

- `lib/content.ts` — **all editable text**: SITE, SOCIALS,
  STATS, EDITORIAL and PAGE_COPY. Change copy here, not in components.
- `lib/seo.ts` — `socialMeta()`. Every route must build its `openGraph` and
  `twitter` blocks from this. See the trap below.
- `lib/posts.ts` — reads `content/blog/*.md` (gray-matter + marked).
  `draft: true` in frontmatter means no route is generated at all.
- `lib/site-url.ts` — the canonical origin, in one constant.
- `components/site/ui.tsx` — the design system: `ButtonLink`, `Section` (the one
  source of vertical rhythm), `SectionHeading`, `Eyebrow`, `NextPage`. Use these
  rather than writing new inline spacing or button styles.
- `components/site/site-header.tsx` — nav, with the mobile panel.
- **Home page = the film** (`components/film/film.tsx` for every word and link,
  `lib/film/engine.js` for scroll, light and sound, `lib/film/shaders.js` for the GPU programs,
  `app/film.css` for styles, `public/film/` for photos and fonts). One WebGL canvas, eight scenes
  joined by one line of light. All styles are scoped to `.film`; the shared header and footer are
  hidden on this page only. The question box opens an email to `SITE.email`; nothing is stored.
  The last scene is a rendered Blender shot (`public/film/chai`, 96 frames; `chai-s`, 48 for phones) that
  plays once on arrival, then live steam takes over; source in `scripts/render/chai_horizon.py`.
  College examples sit in `EX` in the engine and were checked against 2026 admissions.
  The previous home (`<Cinema page="Home" />`) is still in the repo: swap it back in `app/page.tsx`.
- `components/ui/prism-hero.tsx` — the earlier WebGL prism hero (`components/site/hero-visual.tsx`
  and `components/ui/black-hole-hero-section.tsx` kept in repo for swappability).
- `app/editorial.css` — editorial layouts, palette and responsive rules.
- `components/site/enquiry-form.tsx` — Contact enquiry form.
- `content/blog/*.md` — one file per post.
- **Slow or missing graphics**: the engine shows still pictures (`FALL` in `lib/film/engine.js`, class
  `.flat`) when WebGL is missing, late, lost, or runs under about four frames a second.
- **Contact form** opens an email. Set `CONTACT.formSaves` to true in `lib/content.ts` only after
  `DATABASE_URL` exists in Vercel, and update `/privacy` at the same time.
- **Typography & layout hierarchy**: Hind (self-hosted in `fonts/`, still exposed as `--font-lato` in
  `app/layout.tsx`) across display headings (`900`), UI/card subheads (`700`), compact `64px` sticky
  underline header with gradient pill CTA, elevated `10px`-radius cards, and body copy (`400`).

## Conventions

- Unified typography is Hind (`--font-lato` for `font-display` and `font-sans`); `GeistMono` is reserved
  for code blocks only. Headings use bold `700`/`900` hierarchy and sentence case with tight tracking.
- **No text below 14px in active UI** (all labels, eyebrows, buttons, and body copy stay readable).
- Mono UI labels ("IN SHORT", "PREVIOUSLY") are `<p>`, never headings. Heading
  levels are for real section titles only.
- Every text colour must clear 4.5:1 on black. White at 50% or more is safe.
- Grid children that contain long strings need `min-w-0`, or they blow the
  track open and the page scrolls sideways on a 320px phone.
- Do not change `SITE.email` to a `@astrokshitij.com` address until mail
  actually exists on the domain.

## Verify before claiming a change works

1. `npm run build` and `npx tsc --noEmit` must both pass.
2. Then **look at it**, at 320px and at 1440px. Measurements alone are not
   enough: the mobile menu once passed every DOM check while rendering as an
   invisible 6px sliver.
3. `npm run dev` is fine locally. In a sandbox without websockets use
   `next build` + `next start`.

## Traps that have cost real time

- **`backdrop-filter` makes an ancestor the containing block for a
  `position: fixed` descendant.** The mobile nav panel must stay a sibling of
  `<header>`, not a child of it.
- **Next replaces a parent `openGraph` object wholesale** when a route declares
  its own, instead of merging field by field. A page that sets only a title
  silently loses `og:site_name`, `og:locale`, `og:type` and `og:image`. Always
  spread `socialMeta()`.
- **File-convention images (`app/opengraph-image.png`) get hashed URLs**, so
  they cannot be referenced literally. The OG card lives at `public/og.jpg`.
- **Tailwind v4 emits `oklab()` colours.** A contrast checker that regex-matches
  numbers out of `getComputedStyle().color` returns nonsense. Paint the colour
  to a 1x1 canvas and read the pixel back.
- **Never rebuild while a production server is running against `.next`.** The
  CSS chunk starts returning 500 and the page renders unstyled, which looks
  exactly like a CSS bug.
- A Windows clone checks out CRLF while the repo stores LF. `.gitattributes`
  pins `eol=lf`; if `git status` ever reports every file modified with equal
  insertions and deletions, that is this, not a real diff.

## Open items

1. **Database setup is required in Vercel.** Connect Neon Postgres so Vercel
   provides `DATABASE_URL`. Add `WEB3FORMS_ACCESS_KEY` as an environment
   variable only if email notifications are wanted.
2. **Contact is a gmail address.** Set up mail on the domain, then change
   `SITE.email` in one place.
3. **Credential years need owner review.** The legacy content list says 2023,
   while an About photo caption says 2024. New summaries omit years.
4. **About and blog copy are AI drafts in Kshitij's voice**, not his writing.
5. **A dedicated `/work` route** can expand the current `#work` showcase into
   full native PM case studies once employer-metrics policy is settled.
6. **Run PageSpeed Insights** on the live site; real FCP/LCP were never measured.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
