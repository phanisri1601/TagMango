import Link from "next/link";
import Reveal from "@/components/Reveal";
import { Band, Btn, Hero, Lines, Points, AlsoOn, Art } from "@/components/site/pg";
import { siteData, sitePosts } from "@/lib/site/data";
import { readingMinutes } from "@/lib/site/blog";
import { meta } from "@/lib/site/facts";

export const revalidate = 600;
export const metadata = meta(
  "The Journal: leadership, patterns and plateaus | Nitienaa Rao",
  "Notes on career plateaus, burnout in high performers and the patterns capable people get stuck in. By Nitienaa Rao.",
  "/journal"
);

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "long" });

export default async function Journal() {
  const { g } = await siteData();
  const { posts } = await sitePosts(g?.userId);
  const [first, ...rest] = posts;
  return (
    <>
      <Hero aside={<Art src="writing" ratio="aspect-[4/3]" />} eyebrow="Journal" title="Notes on the things we rarely question" sub="I write about leadership, identity, ambition and the everyday responses that quietly shape our lives. These are invitations to think differently, not instructions for how to live.">
        <Btn href="#notes">Read my latest notes</Btn>
      </Hero>
      <Band id="notes" tone="white">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_0.8fr]">
          <div>
            {first ? (
              <>
                <Reveal>
                  <Link href={`/journal/${first.slug}`} className="block rounded-[24px] border border-ink bg-paper p-7 transition hover:bg-mist/60">
                    <p className="text-[12px] uppercase tracking-[0.18em] text-graphite">Latest · {fmt(first.date)} · {readingMinutes(first.body)} min read</p>
                    <h2 className="mt-3 font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">{first.title}</h2>
                    {first.excerpt && <p className="mt-3 text-[17px] leading-relaxed text-graphite">{first.excerpt}</p>}
                  </Link>
                </Reveal>
                {rest.length > 0 && <ul className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
                  {rest.map((p) => (
                    <li key={p.slug}><Link href={`/journal/${p.slug}`} className="block py-6"><h3 className="font-display text-[26px] font-semibold leading-tight hover:underline">{p.title}</h3>{p.excerpt && <p className="mt-2 text-[16px] text-graphite">{p.excerpt}</p>}<p className="mt-2 text-[12px] uppercase tracking-[0.18em] text-graphite">{fmt(p.date)} · {readingMinutes(p.body)} min read</p></Link></li>
                  ))}
                </ul>}
              </>
            ) : (
              <Reveal><p className="max-w-xl font-display text-[26px] leading-snug">The first notes are on their way. Get the Pattern Check and you&apos;ll hear when they land.</p></Reveal>
            )}
          </div>
          <aside><Reveal><div className="rounded-[24px] border border-ink p-6"><h2 className="font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">Get the Pattern Check</h2><p className="mt-3 text-graphite">A free PDF. Five minutes. Mildly uncomfortable.</p><div className="mt-5"><Btn href="/pattern-check">Get the PDF</Btn></div></div></Reveal></aside>
        </div>
      </Band>
      <Band label="Themes" title="What I write about">
        <Points cols={2} items={[
          { t: "Patterns", d: "The responses we run so often we stop seeing them." },
          { t: "Leadership", d: "What actually changes in a senior role, and what only looks like change." },
          { t: "Burnout and plateaus", d: "Why high performers rarely call it burnout, and what it looks like instead." },
          { t: "Working abroad", d: "The patterns senior professionals in the Gulf, and NRIs, pack with them." },
        ]} />
      </Band>
      <Band label="On the way" title="What I'm writing next" tone="white">
        <Lines items={["The career plateau no one warns senior professionals about", "Feeling stuck in a senior role? Check for these four patterns", "Burnout in high performers rarely looks like burnout", "What a six-week leadership cohort can and can't do", "Leading from the Gulf: the patterns senior NRIs pack with them", "Why good advice doesn't stick, even when you agree with it"]} />
        <p className="mt-6 max-w-2xl text-[16px] text-graphite">Want to hear when each one lands? <Link href="/pattern-check" className="font-semibold text-ink underline underline-offset-4">Get the Pattern Check</Link> and you&apos;re on the list.</p>
      </Band>
      <AlsoOn href="/blog" label="Read the blog" text="More articles and ideas are on the blog." />
    </>
  );
}
