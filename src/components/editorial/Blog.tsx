"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, cx } from "@/components/home/primitives";
import Photo from "@/components/home/Photo";
import type { PhotoKey } from "@/lib/media";
import { InView } from "@/components/home/motion";

export type PostCard = { slug: string; title: string; excerpt: string; date: string; image?: string; minutes: number };

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "long" });
const seed = (s: string) => [...s].reduce((n, c) => n + c.charCodeAt(0), 0);
/** Reflective, editorial photos used for posts that have no cover of their own. */
const POST_PHOTOS: PhotoKey[] = ["journaling", "deskNotebook", "notebookFlat", "writing", "studyDesk", "library", "conversation", "mentorWindow"];
export const postPhoto = (slug: string) => POST_PHOTOS[seed(slug) % POST_PHOTOS.length];

/** Article cover: the post's own image, or generated editorial art. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Cover({ post, className = "", dark, priority }: { post: Pick<PostCard, "slug" | "image" | "title">; className?: string; dark?: boolean; priority?: boolean }) {
  return (
    <div className={cx("relative overflow-hidden", className)}>
      {post.image ? (
        // blog images are uploads on arbitrary hosts, so they are not passed through next/image
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]" />
      ) : (
        <Photo k={postPhoto(post.slug)} alt="" className="h-full w-full" sizes="(min-width: 1024px) 60vw, 100vw" priority={priority} />
      )}
    </div>
  );
}

/** Latest articles in a varied editorial rhythm (wide, tall, list rows) with load more. */
export function BlogGrid({ posts }: { posts: PostCard[] }) {
  const PAGE = 6;
  const [shown, setShown] = useState(PAGE);
  const list = posts.slice(0, shown);
  return (
    <>
      <InView as="ul" step={90} className="grid gap-x-6 gap-y-14 md:grid-cols-6">
        {list.map((p, i) => {
          const v = i % 6;
          const wide = v === 0 || v === 3;
          return (
            <li key={p.slug} className={cx("m-up", wide ? "md:col-span-6 lg:col-span-4" : v === 1 || v === 4 ? "md:col-span-3 lg:col-span-2" : "md:col-span-3 lg:col-span-6")} style={{ ["--i" as string]: i % PAGE }}>
              <article className={cx("group relative h-full", (v === 2 || v === 5) && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:border-y lg:border-line lg:py-8")}>
                <Cover post={p} className={cx("rounded-[20px]", wide ? "aspect-[16/9]" : v === 2 || v === 5 ? "aspect-[16/10] lg:col-span-4" : "aspect-[4/5]")} />
                <div className={cx("mt-6", (v === 2 || v === 5) && "lg:col-span-8 lg:mt-0")}>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">{fmt(p.date)} · {p.minutes} min read</p>
                  <h3 className={cx("mt-3 font-display font-semibold leading-[1.1] tracking-[-0.025em] text-ink", wide ? "text-[30px] sm:text-[38px]" : "text-[24px]")}>
                    <Link href={`/blog/${p.slug}`} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 after:absolute after:inset-0 group-hover:bg-[length:100%_2px]">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-graphite">{p.excerpt}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-ink">Read article <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
                </div>
              </article>
            </li>
          );
        })}
      </InView>
      {posts.length > shown && (
        <div className="mt-16 flex flex-col items-center gap-4">
          <p className="text-[14px] text-graphite">Showing {list.length} of {posts.length} articles</p>
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="inline-flex h-12 items-center gap-2 rounded-[10px] border border-line-strong bg-white px-6 text-[15px] font-semibold text-ink transition-all hover:border-ink hover:bg-ink hover:text-white">
            Load more articles
          </button>
        </div>
      )}
    </>
  );
}

/** Share links built from the page's own address (copy link, LinkedIn, X, WhatsApp). */
export function ShareBar({ title, vertical = false }: { title: string; vertical?: boolean }) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => setUrl(window.location.href.split("#")[0]), []);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { n: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, d: "M4 9h4v12H4Zm2-6a2 2 0 1 1-2 2 2 2 0 0 1 2-2Zm4 6h4v2c.6-1 2-2.3 4-2.3 4 0 4.5 2.6 4.5 6V21h-4v-5.3c0-1.3 0-3-1.8-3S15 14 15 15.6V21h-4Z" },
    { n: "X", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, d: "M18.9 2H22l-7 8 8.2 12h-6.4l-5-7.3L6 22H2.9l7.5-8.6L2.5 2h6.6l4.5 6.6L18.9 2Z" },
    { n: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, d: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2s-1 .3-3.4-.7a11.6 11.6 0 0 1-4.5-4 5 5 0 0 1-1.1-2.7 2.9 2.9 0 0 1 .9-2.2 1 1 0 0 1 .7-.3h.5c.2 0 .4 0 .6.5l.8 2a.6.6 0 0 1 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6a8.4 8.4 0 0 0 1.6 2 7.6 7.6 0 0 0 2.3 1.4c.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3a2.3 2.3 0 0 1-.1 1.2Z" },
  ];
  return (
    <div className={cx("flex items-center gap-2", vertical && "lg:flex-col")}>
      <span className={cx("mr-1 text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite", vertical && "lg:mb-1 lg:mr-0")}>Share</span>
      {links.map((l) => (
        <a key={l.n} href={url ? l.href : undefined} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${l.n}`} className="grid h-10 w-10 place-items-center rounded-full border border-line-strong text-ink transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d={l.d} /></svg>
        </a>
      ))}
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            /* clipboard unavailable */
          }
        }}
        aria-label="Copy link"
        className="relative grid h-10 w-10 place-items-center rounded-full border border-line-strong text-ink transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white"
      >
        {copied ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
        )}
        <span role="status" className={cx("pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[12px] text-white transition-opacity", copied ? "opacity-100" : "opacity-0")}>{copied ? "Link copied" : ""}</span>
      </button>
    </div>
  );
}
