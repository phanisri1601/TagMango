import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteData, sitePosts } from "@/lib/site/data";
import { parseBody, readingMinutes } from "@/lib/site/blog";
import { MENTOR } from "@/lib/home/content";
import { ArrowRight, ChevronLeft } from "@/components/home/primitives";
import { InView, ScrollProgress } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Display, Em, Kicker, PageCta } from "@/components/editorial/Editorial";
import { Cover, ShareBar } from "@/components/editorial/Blog";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "long" });

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { g } = await siteData();
  const { posts } = await sitePosts(g?.userId);
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article" };
  return { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: "article", ...(post.image ? { images: [post.image] } : {}) } };
}

/** One template for every article. */
export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { g } = await siteData();
  const { posts } = await sitePosts(g?.userId);
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const blocks = parseBody(post.body);
  const toc = blocks.filter((b): b is Extract<typeof b, { type: "h2" }> => b.type === "h2");
  const minutes = readingMinutes(post.body);
  const author = g?.coachName || MENTOR.name;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <ScrollProgress />
      <article aria-labelledby="article-title">
        {/* Header */}
        <header className="bg-paper">
          <div className="ds-container pb-12 pt-10 sm:pt-14">
            <Link href="/blog" className="group inline-flex items-center gap-2 text-[14px] font-semibold text-ink">
              <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> <span className="m-underline">All articles</span>
            </Link>
            <InView className="mx-auto mt-12 max-w-4xl text-center" threshold={0}>
              <Kicker className="m-up justify-center">{fmt(post.date)} · {minutes} min read</Kicker>
              <Display id="article-title" className="mt-7 text-ink text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">{post.title}</Display>
              {post.excerpt && <p className="m-blur mx-auto mt-6 max-w-2xl text-[19px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "500ms" }}>{post.excerpt}</p>}
              <div className="m-up mt-10 flex flex-wrap items-center justify-center gap-6" style={{ ["--m-base" as string]: "650ms" }}>
                <span className="flex items-center gap-3">
                  <Image src={MENTOR.photo} alt="" width={44} height={44} className="h-11 w-11 rounded-full object-cover object-top" />
                  <span className="text-left">
                    <span className="block text-[15px] font-semibold text-ink">{author}</span>
                    <span className="block text-[13px] text-graphite">{MENTOR.role}</span>
                  </span>
                </span>
                <span aria-hidden className="hidden h-8 w-px bg-line-strong sm:block" />
                <ShareBar title={post.title} />
              </div>
            </InView>
          </div>
          <div className="ds-container">
            <InView threshold={0}>
              <div className="m-clip" style={{ ["--m-base" as string]: "300ms" }}>
                <Cover post={post} className="aspect-[16/7] rounded-t-[28px]" dark />
              </div>
            </InView>
          </div>
        </header>

        {/* Body */}
        <div className="bg-white py-16 sm:py-24">
          <div className="ds-container grid gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-3">
              <div className="space-y-10 lg:sticky lg:top-28">
                {toc.length >= 2 && (
                  <nav aria-label="Contents">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">Contents</p>
                    <ol className="mt-4 space-y-2.5 border-l border-line pl-4">
                      {toc.map((h) => (
                        <li key={h.id}><a href={`#${h.id}`} className="m-underline text-[14.5px] text-ink/80 hover:text-ink">{h.text}</a></li>
                      ))}
                    </ol>
                  </nav>
                )}
                <div className="hidden lg:block"><ShareBar title={post.title} vertical /></div>
              </div>
            </aside>

            <div className={`prose-article max-w-[680px] lg:col-span-7 ${blocks[0]?.type === "p" ? "has-dropcap" : ""}`}>
              {blocks.map((b, i) =>
                b.type === "h2" ? (
                  <h2 key={i} id={b.id}>{b.text}</h2>
                ) : b.type === "p" ? (
                  <p key={i} className="whitespace-pre-wrap">{b.text}</p>
                ) : b.type === "ol" ? (
                  <ol key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ol>
                ) : (
                  <ul key={i}>{b.items.map((it) => <li key={it}>{it}</li>)}</ul>
                )
              )}
            </div>
          </div>

          {/* author card */}
          <div className="ds-container mt-20">
            <InView className="mx-auto flex max-w-3xl flex-col items-start gap-6 rounded-[24px] border border-line bg-paper p-8 sm:flex-row sm:items-center">
              <Image src={MENTOR.photo} alt="" width={88} height={88} className="m-scale h-20 w-20 shrink-0 rounded-full object-cover object-top" />
              <div className="m-up" style={idx(1)}>
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">Written by</p>
                <p className="mt-1 font-display text-[22px] font-semibold text-ink">{author}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-graphite">{MENTOR.role}. Helping capable people see the pattern that keeps them stuck, and change it.</p>
              </div>
              <Link href="/about" className="m-up inline-flex shrink-0 items-center gap-1.5 text-[14.5px] font-semibold text-ink sm:ml-auto" style={idx(2)}>
                <span className="m-underline">About</span> <ArrowRight className="h-4 w-4" />
              </Link>
            </InView>
          </div>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="bg-paper py-20 sm:py-28">
          <div className="ds-container">
            <div className="flex items-end justify-between gap-6">
              <InView>
                <Kicker className="m-up">Keep reading</Kicker>
                <Display as="h2" id="related-title" className="mt-4 text-ink text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Related <Em className="text-graphite">articles</Em></Display>
              </InView>
              <Link href="/blog" className="hidden items-center gap-1.5 text-[15px] font-semibold text-ink sm:inline-flex"><span className="m-underline">All articles</span> <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <InView as="ul" className="mt-12 grid gap-8 md:grid-cols-3" step={110}>
              {related.map((p, i) => (
                <li key={p.slug} className="m-up" style={idx(i)}>
                  <article className="group relative">
                    <Cover post={p} className="aspect-[4/3] rounded-[20px]" />
                    <p className="mt-5 text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">{fmt(p.date)} · {readingMinutes(p.body)} min read</p>
                    <h3 className="mt-2 font-display text-[22px] font-semibold leading-snug tracking-tight text-ink">
                      <Link href={`/blog/${p.slug}`} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 after:absolute after:inset-0 group-hover:bg-[length:100%_2px]">{p.title}</Link>
                    </h3>
                  </article>
                </li>
              ))}
            </InView>
          </div>
        </section>
      )}

      <PageCta kicker="Next step" title={<>Want to name your <Em className="text-mist">own pattern?</Em></>} text="Get the free guide and take the five-minute Pattern Check." primary={["Get the free resource", "/free-resource"]} secondary={["Apply", "/apply"]} />
    </>
  );
}
