import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowGlyph } from "@/components/site/icons";
import { getPost, getPosts } from "@/lib/posts";
import { SITE, SOCIALS } from "@/lib/content";
import { siteUrl } from "@/lib/site-url";
import { socialMeta, metaDescription, OG_IMAGE, FEED_ALTERNATE } from "@/lib/seo";
import { ArticleReadingTools } from "@/components/site/article-reading-tools";

type Params = { params: Promise<{ slug: string }> };

// Drafts get no route at all, so an unfinished post can never be stumbled on.
export const dynamicParams = false;
export function generateStaticParams() {
  return getPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || post.draft) return { title: "Not found" };

  const description = metaDescription(post.excerpt);
  const shareImage = post.ogImage
    ? { url: post.ogImage, width: 1200, height: 630, alt: post.coverAlt ?? post.title }
    : post.cover
      ? { url: post.cover, alt: post.coverAlt ?? post.title }
      : OG_IMAGE;

  // Search results cut titles at about 60 characters. When the brand suffix
  // would push a title past that, show the title alone.
  const fullTitle = `${post.title} | ${SITE.name}`;

  return {
    title: fullTitle.length > 60 ? { absolute: post.title } : post.title,
    description,
    authors: [{ name: SITE.person, url: `${siteUrl}/about` }],
    keywords: post.topics,
    alternates: { canonical: `/blog/${post.slug}`, types: FEED_ALTERNATE },
    ...socialMeta({
      type: "article",
      title: post.title,
      description,
      path: `/blog/${post.slug}`,
    }),
    openGraph: {
      type: "article",
      title: post.title,
      description,
      url: `/blog/${post.slug}`,
      siteName: SITE.name,
      locale: "en_IN",
      publishedTime: post.date || undefined,
      modifiedTime: post.date || undefined,
      authors: [SITE.person],
      section: post.category,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [shareImage.url],
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post || post.draft) notFound();

  const others = getPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);
  const tocItems = [...post.html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map(
    ([, id, title]) => ({ id, title: title.replace(/<[^>]*>/g, "") }),
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: metaDescription(post.excerpt),
    datePublished: post.date || undefined,
    dateModified: post.date || undefined,
    inLanguage: "en-IN",
    articleSection: post.category,
    abstract: post.summary?.join(" "),
    about: post.topics?.map((name) => ({ "@type": "Thing", name })),
    keywords: post.topics?.join(", "),
    wordCount: post.html
      .replace(/<[^>]*>/g, " ")
      .split(/\s+/)
      .filter(Boolean).length,
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: SITE.person,
      alternateName: SITE.name,
      jobTitle: "Physicist & Science Communicator",
      description:
        "M.Sc. in Physics (Astrophysics & Cosmology), TEDx speaker, Science Communicator Award recipient, and co-author of peer-reviewed research on high-energy particle collisions near naked singularities.",
      url: `${siteUrl}/about`,
      sameAs: [
        ...SOCIALS.map((s) => s.href),
        "https://www.sciencedirect.com/science/article/abs/pii/S2212686425002948",
      ],
    },
    publisher: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: SITE.person,
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    image: `${siteUrl}${post.ogImage ?? post.cover ?? OG_IMAGE.url}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Writing", item: `${siteUrl}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${siteUrl}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <ArticleReadingTools
        items={tocItems}
        title={post.title}
        url={`${siteUrl}/blog/${post.slug}`}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article className="article-shell" data-ladakh={post.slug === "the-trouble-with-making-science-simple" ? "" : undefined}>
        <header className="article-hero relative isolate overflow-hidden border-b border-white/10 bg-black pt-32 sm:pt-40">
          <div className="mx-auto max-w-3xl px-5 pb-14 sm:px-8">
            <Link
              href="/blog"
              className="font-sans inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-white/70 transition-colors hover:text-[#f0b545]"
            >
              <ArrowGlyph className="h-3.5 w-3.5 rotate-180" />
              All writing
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="font-sans rounded-full border border-[#f0b545]/40 bg-[#f0b545]/10 px-3.5 py-1 text-sm font-bold uppercase tracking-[0.08em] text-[#f0b545]">
                {post.category}
              </span>
              {post.readTime ? (
                <span className="font-sans text-sm font-bold uppercase tracking-[0.06em] text-white/70">
                  {post.readTime}
                </span>
              ) : null}
              {post.dateLabel ? (
                <>
                  <span aria-hidden className="h-px w-4 bg-white/20" />
                  <time
                    dateTime={post.date}
                    className="font-sans text-sm font-bold uppercase tracking-[0.06em] text-white/70"
                  >
                    {post.dateLabel}
                  </time>
                </>
              ) : null}
            </div>

            <h1 className="font-display mt-5 text-[clamp(2rem,4.2vw,3rem)] font-black leading-[1.12] tracking-tight text-white">
              {post.title}
            </h1>

            {post.quote ? (
              <blockquote className="article-lede mt-6 border-l-2 border-[#f0b545] pl-5 italic leading-relaxed text-white/90">
                {post.quote}
              </blockquote>
            ) : (
              <p className="article-lede mt-6 leading-relaxed">{post.excerpt}</p>
            )}

            <p className="font-sans mt-7 text-sm font-bold uppercase tracking-[0.08em] text-white/70">
              {SITE.person}
            </p>
          </div>
        </header>

        {post.cover ? (
          <div
            className="article-cover relative w-full border-b border-white/10"
            style={{
              aspectRatio: post.coverSize
                ? `${post.coverSize.width} / ${post.coverSize.height}`
                : "21 / 9",
            }}
          >
            <Image
              src={post.cover}
              alt={post.coverAlt ?? ""}
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>
        ) : null}

        <div id="article-contents" className="article-body bg-black">
          {post.summary?.length ? (
            <section
              aria-label="Summary"
              className="article-summary mx-auto max-w-[68ch] px-5 pt-14 sm:px-8 sm:pt-16"
            >
              <div className="article-summary__box">
                <p className="font-sans text-sm font-bold uppercase tracking-[0.08em]">
                  In short
                </p>
                <ul className="article-summary__list">
                  {post.summary.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </section>
          ) : null}
          <div
            className="prose-astro mx-auto max-w-[68ch] px-5 py-16 sm:px-8 sm:py-20"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </div>
      </article>

      {others.length ? (
        <section className="article-related border-t border-white/10 bg-black">
          <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
            <p className="font-sans text-sm font-bold uppercase tracking-[0.08em] text-[#f0b545]">
              Read next
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {others.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/blog/${other.slug}`}
                    className="group block overflow-hidden rounded-[10px] border border-white/12 bg-[#111319] shadow-[0_3px_24px_rgba(0,0,0,0.45)] transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#f0b545]/50"
                  >
                    {other.cover ? (
                      <div className="relative aspect-[16/7] overflow-hidden border-b border-white/10">
                        <Image
                          src={other.cover}
                          alt={other.coverAlt ?? ""}
                          fill
                          sizes="(min-width: 640px) 384px, 100vw"
                          className="object-cover opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                        />
                      </div>
                    ) : null}
                    <span className="block p-5">
                      <span className="font-sans text-sm font-bold uppercase tracking-[0.06em] text-[#f0b545]">
                        {other.category}
                        {other.readTime ? ` · ${other.readTime}` : ""}
                      </span>
                      <span className="font-display mt-2 block text-xl font-bold text-white sm:text-2xl">
                        {other.title}
                      </span>
                      <ArrowGlyph className="mt-5 h-4 w-4 text-[#f0b545] transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/blog"
              className="font-sans mt-10 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-white/75 transition-colors hover:text-[#f0b545]"
            >
              <ArrowGlyph className="h-4 w-4 rotate-180" />
              Back to all writing
            </Link>
          </div>
        </section>
      ) : null}
    </>
  );
}
