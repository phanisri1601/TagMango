import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd, { personSchema } from "@/components/site/JsonLd";
import { Art, Band, Btn, DirectAnswer, Faq, Wrap } from "@/components/site/pg";
import { siteData, sitePosts } from "@/lib/site/data";
import { parseBody, readingMinutes } from "@/lib/site/blog";
import { SITE, meta } from "@/lib/site/facts";

export const revalidate = 600;
const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "long" });

async function find(slug: string) {
  const { g } = await siteData();
  const { posts } = await sitePosts(g?.userId);
  return { post: posts.find((p) => p.slug === slug), posts };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { post } = await find((await params).slug);
  if (!post) return { title: "Journal", robots: { index: false } };
  return meta(`${post.title} | ${SITE.name}`, post.excerpt || post.directAnswer || post.title, `/journal/${post.slug}`);
}

/** One template for every article: title, standfirst, direct answer, body, exercise, questions, author, next steps, related. */
export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { post, posts } = await find((await params).slug);
  if (!post) notFound();
  const blocks = parseBody(post.body);
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.excerpt || post.directAnswer, datePublished: post.date, image: post.image || `${SITE.url}/nitienaa-rao.webp`, mainEntityOfPage: `${SITE.url}/journal/${post.slug}`, author: { "@id": personSchema["@id"] } }} />
      <JsonLd data={personSchema} />
      <article>
        <header className="bg-paper pb-10 pt-12 sm:pt-20">
          <Wrap className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <Link href="/journal" className="text-[14px] font-semibold underline underline-offset-4">All notes</Link>
              <p className="mt-8 text-[12px] uppercase tracking-[0.2em] text-graphite">{[post.category, fmt(post.date), `${readingMinutes(post.body)} min read`].filter(Boolean).join(" · ")}</p>
              <h1 className="mt-4 max-w-3xl font-display text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.12] tracking-[-0.025em]">{post.title}</h1>
              {post.excerpt && <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-graphite">{post.excerpt}</p>}
              <p className="mt-6 text-[14px] font-semibold">By {SITE.name}</p>
              {post.illustrative && <p className="mt-2 text-[12.5px] text-graphite">Illustrative article, awaiting approval.</p>}
            </div>
            <Art src={post.image || "journaling"} alt="" ratio="aspect-[4/3]" />
          </Wrap>
        </header>
        {post.directAnswer && <DirectAnswer>{post.directAnswer}</DirectAnswer>}
        <section className="bg-paper py-12">
          <Wrap>
            <div className="max-w-2xl space-y-5 text-[18px] leading-[1.75]">
              {blocks.map((b, i) =>
                b.type === "h2" ? <h2 key={i} id={b.id} className="pt-6 font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">{b.text}</h2>
                : b.type === "p" ? <p key={i}>{b.text}</p>
                : b.type === "ol" ? <ol key={i} className="list-decimal space-y-2 pl-6">{b.items.map((x) => <li key={x}>{x}</li>)}</ol>
                : <ul key={i} className="list-disc space-y-2 pl-6">{b.items.map((x) => <li key={x}>{x}</li>)}</ul>
              )}
            </div>
            {post.tryThis && <aside className="mt-12 max-w-2xl rounded-[24px] border border-ink bg-white p-7"><h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">Reflection prompt</h2><p className="mt-3 text-[17px] leading-relaxed text-graphite">{post.tryThis}</p></aside>}
            {post.faq && <div className="mt-12"><h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">Questions</h2><Faq items={post.faq} /></div>}
          </Wrap>
        </section>
        <Band tone="white">
          <div className="max-w-2xl rounded-[24px] border border-ink/20 p-7">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-graphite">About the author</p>
            <p className="mt-3 text-[17px] leading-relaxed">I&apos;m {SITE.name}, a {SITE.title} with {SITE.years} years of experience. I work with senior professionals stuck in a pattern they can see but can&apos;t stop. <Link href="/about" className="underline underline-offset-4">More about me</Link></p>
            <div className="mt-6 flex flex-wrap gap-3"><Btn href="/journal">Explore more notes</Btn><Btn href="/pattern-check" variant="outline">Get The Pattern Check</Btn></div>
          </div>
        </Band>
        <Band label="Keep reading" title="Related notes">
          {related.length ? (
            <ul className="mt-8 grid gap-5 md:grid-cols-3">{related.map((p) => <li key={p.slug}><Link href={`/journal/${p.slug}`} className="block h-full rounded-[24px] border border-ink/15 bg-white p-6 transition hover:border-ink"><h3 className="font-display text-[22px] font-semibold leading-tight">{p.title}</h3><p className="mt-2 text-[14px] text-graphite">{fmt(p.date)}</p></Link></li>)}</ul>
          ) : (
            <p className="mt-5 max-w-xl text-[17px] text-graphite">More notes are on their way. In the meantime, <Link href="/method" className="font-semibold text-ink underline underline-offset-4">explore my method</Link>.</p>
          )}
        </Band>
      </article>
    </>
  );
}
