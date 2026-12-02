import { SITE } from "@/lib/site/facts";
import Link from "next/link";
import SiteForm from "@/components/site/SiteForm";
import { siteData, sitePosts } from "@/lib/site/data";
import { readingMinutes } from "@/lib/site/blog";
import { DEFAULT_CONSENT } from "@/lib/growth/model";
import { MENTOR } from "@/lib/home/content";
import { ArrowRight, cx } from "@/components/home/primitives";
import { InView } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Display, Em, Heading, Kicker, PageCta } from "@/components/editorial/Editorial";
import { BlogGrid, Cover, type PostCard } from "@/components/editorial/Blog";
import Photo from "@/components/home/Photo";

export const metadata = {
  alternates: { canonical: `${SITE.url}/journal` },
  title: "Blog",
  description: "Articles and ideas on patterns, choices and growth, from Nitienaa Rao.",
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "long" });

export default async function Blog() {
  const { g } = await siteData();
  const { posts, sample } = await sitePosts(g?.userId);
  const cards: PostCard[] = posts.map((p) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt, date: p.date, image: p.image, minutes: readingMinutes(p.body) }));
  const [featured, ...rest] = cards;
  const author = g?.coachName || MENTOR.name;

  return (
    <>
      {/* 1 — Editorial hero: oversized type over a fanned stack of covers */}
      <section aria-labelledby="blog-title" className="relative overflow-hidden bg-paper">
        <div className="ds-container grid gap-14 pb-16 pt-14 lg:grid-cols-12 lg:items-center lg:pb-24">
          <InView className="lg:col-span-7" threshold={0}>
            <Kicker n="—" className="m-up">The journal</Kicker>
            <Display id="blog-title" className="mt-7 text-ink text-[clamp(32px,4.2vw,54px)] font-semibold leading-[1.04] tracking-[-0.025em]">
              Ideas that inspire learning and <Em className="text-graphite">growth.</Em>
            </Display>
            <p className="m-blur mt-8 max-w-[520px] text-[18px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "600ms" }}>
              Short reads on patterns, choices and the small repeats that change how you respond.
            </p>
            {sample && <p className="m-up mt-6 inline-block rounded-full border border-line-strong bg-white px-4 py-1.5 text-[13px] text-graphite" style={{ ["--m-base" as string]: "800ms" }}>Sample articles. Add your own under Website › Blog posts in the dashboard and these are replaced.</p>}
          </InView>
          <InView aria-hidden className="relative hidden h-[460px] lg:col-span-5 lg:block" threshold={0} base={250} step={140}>
            {cards.slice(0, 3).map((p, i) => (
              <div key={p.slug} className="m-scale absolute w-[62%]" style={{ left: `${i * 18}%`, top: `${i * 14}%`, zIndex: 3 - i, ["--i" as string]: i }}>
                <div className="m-float rounded-[20px] bg-white p-3 ds-shadow-lg" style={{ ["--float-d" as string]: `${-i * 1.5}s`, rotate: `${(i - 1) * 4}deg` }}>
                  <Cover post={p} className="aspect-[4/5] rounded-[14px]" dark={i !== 1} />
                  <p className="mt-3 line-clamp-1 px-1 text-[13px] font-semibold text-ink">{p.title}</p>
                </div>
              </div>
            ))}
          </InView>
        </div>
      </section>

      {/* 2 — Featured article */}
      {featured && (
        <section aria-labelledby="featured-article" className="bg-white py-20 sm:py-28">
          <div className="ds-container">
            <Kicker n="01" className="mb-10">Featured</Kicker>
            <InView className="group relative grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="m-clip lg:col-span-7">
                <Cover post={featured} className="aspect-[16/11] rounded-[24px]" dark />
              </div>
              <div className="lg:col-span-5">
                <p className="m-up text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite" style={idx(1)}>Article · {fmt(featured.date)} · {featured.minutes} min read</p>
                <h2 id="featured-article" className="m-up mt-5 font-display text-ink text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]" style={idx(2)}>
                  <Link href={`/blog/${featured.slug}`} className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_3px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 after:absolute after:inset-0 group-hover:bg-[length:100%_3px]">{featured.title}</Link>
                </h2>
                <p className="m-up mt-5 text-[18px] leading-relaxed text-graphite" style={idx(3)}>{featured.excerpt}</p>
                <div className="m-up mt-8 flex items-center justify-between gap-4 border-t border-line pt-6" style={idx(4)}>
                  <span className="text-[15px] font-semibold text-ink">By {author}</span>
                  <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink">Read <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
                </div>
              </div>
            </InView>
          </div>
        </section>
      )}

      {/* 4/8 — Latest articles with load more */}
      {rest.length > 0 && (
        <section aria-labelledby="latest-title" className="bg-paper py-24 sm:py-32">
          <div className="ds-container">
            <Heading n="02" kicker="Latest" id="latest-title" title={<>Fresh <Em className="text-graphite">thinking</Em></>} className="mb-14" />
            <BlogGrid posts={rest} />
          </div>
        </section>
      )}

      {/* Expert perspective: who writes here */}
      <section aria-labelledby="perspective-title" className="overflow-hidden bg-white py-24 sm:py-32">
        <div className="ds-container grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[28px] lg:col-span-5">
            <Photo k="mentor" className="h-full w-full" sizes="(min-width: 1024px) 40vw, 100vw" imgClassName="object-[50%_18%]" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <Heading kicker="Expert perspective" id="perspective-title" title={<>Written by someone who has <Em className="text-graphite">been in the room</Em></>} lead={`${author} spent 20+ years in brand and communications and raised ₹170 Cr+ as a co-founder. Now she writes about the patterns that keep capable people stuck.`} />
            <InView className="mt-10 border-l-2 border-ink pl-6">
              {cards.some((c) => c.slug === "the-pattern-behind-the-pattern") ? (
                <>
                  <p className="m-blur font-serif text-[28px] font-medium italic leading-snug text-ink sm:text-[34px]">&ldquo;The first move is not to fix it. It is to name it, clearly enough that you can see it start.&rdquo;</p>
                  <p className="m-up mt-4 text-[14px] text-graphite" style={idx(1)}>From &ldquo;The pattern behind the pattern&rdquo;</p>
                </>
              ) : (
                <p className="m-blur font-serif text-[28px] font-medium italic leading-snug text-ink sm:text-[34px]">&ldquo;When a pattern has a name, it loses some of its grip.&rdquo;</p>
              )}
            </InView>
            <div className="mt-8"><Link href="/about" className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink"><span className="m-underline">About {author}</span> <ArrowRight className="h-4 w-4" /></Link></div>
          </div>
        </div>
      </section>

      {/* Reading list: every article, compact */}
      {cards.length > 1 && (
        <section aria-labelledby="list-title" className="bg-paper py-24 sm:py-28">
          <div className="ds-container grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Heading kicker="Start here" id="list-title" title={<>The <Em className="text-graphite">reading list</Em></>} lead={`${cards.length} articles, newest first.`} />
            </div>
            <InView as="ol" className="divide-y divide-line border-y border-line lg:col-span-8" step={70}>
              {cards.map((p, i) => (
                <li key={p.slug} className="m-up" style={idx(i)}>
                  <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 py-5">
                    <span className="font-serif text-[22px] italic text-graphite">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block font-display text-[20px] font-semibold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1">{p.title}</span>
                      <span className="mt-0.5 block text-[13.5px] text-graphite">{fmt(p.date)} · {p.minutes} min read</span>
                    </span>
                    <ArrowRight className="h-5 w-5 text-ink transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </InView>
          </div>
        </section>
      )}

      {/* 7 — Email: the working free-resource form (no separate newsletter integration exists) */}
      <section aria-labelledby="guide-title" className="bg-ink py-24 text-white sm:py-28">
        <div className="ds-container grid gap-12 lg:grid-cols-12 lg:items-center">
          <InView className="lg:col-span-6">
            <Kicker n="03" inverse className="m-up">Free guide</Kicker>
            <Display as="h2" id="guide-title" className="mt-5 text-white text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Want to name your <Em className="text-mist">own pattern?</Em></Display>
            <p className="m-blur mt-5 max-w-md text-[17px] leading-relaxed text-white/65" style={{ ["--m-base" as string]: "500ms" }}>Get the free guide by email and take the five-minute Pattern Check.</p>
          </InView>
          <InView className="lg:col-span-5 lg:col-start-8">
            <div className={cx("m-scale rounded-[24px] bg-white p-6 text-ink sm:p-8")}>
              <SiteForm kind="resource" consent={g?.consentLine || DEFAULT_CONSENT} cta="Send me the guide" done={<><p className="text-[22px] font-semibold">Check your email.</p><p className="mt-2 text-[15px]">Your free resource is on its way.</p></>} />
            </div>
          </InView>
        </div>
      </section>

      <PageCta kicker="Go deeper" title={<>From reading to <Em className="text-mist">practice.</Em></>} text="The programme turns these ideas into six weeks of live classes, practice and feedback." primary={["See the programme", "/programme"]} secondary={["Apply", "/apply"]} />
    </>
  );
}
