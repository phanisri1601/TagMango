import Link from "next/link";
import Photo from "./Photo";
import { InView, Parallax } from "./motion";
import { idx } from "./stagger";
import { ArrowRight, Button, Em, SectionHeader, TextLink, cx } from "./primitives";
import { Cover } from "@/components/editorial/Blog";
import type { HomeEvent, HomePost } from "@/lib/home/data";

const TZ = "Asia/Kolkata";
const part = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleString("en-IN", { timeZone: TZ, ...o });
const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "medium" });

/** Learning platform introduction: statement + overlapping photographs + three facts. */
export function PlatformIntro() {
  return (
    <section aria-labelledby="intro-title" className="ds-section overflow-hidden bg-white">
      <div className="ds-container grid gap-14 lg:grid-cols-12 lg:items-center">
        <InView aria-hidden className="relative h-[420px] sm:h-[520px] lg:col-span-6" step={160}>
          <div className="m-clip group absolute left-0 top-0 h-[78%] w-[72%] overflow-hidden rounded-[28px]">
            <Parallax speed={0.05} className="absolute inset-[-8%_0]"><Photo k="facilitator" alt="" className="h-full w-full" sizes="(min-width: 1024px) 36vw, 72vw" /></Parallax>
          </div>
          <div className="m-clip group absolute bottom-0 right-0 h-[52%] w-[52%] overflow-hidden rounded-[28px] border-[6px] border-white ds-shadow-lg" style={{ ["--m-base" as string]: "250ms" }}>
            <Photo k="onlineStudent" alt="" className="h-full w-full" sizes="(min-width: 1024px) 26vw, 52vw" />
          </div>
          <div className="m-up absolute bottom-[14%] left-[6%] rounded-2xl bg-ink px-5 py-4 text-white ds-shadow-lg" style={{ ["--m-base" as string]: "600ms" }}>
            <p className="font-serif text-[26px] italic leading-none">Live + online</p>
            <p className="mt-1 text-[12.5px] text-white/60">Classes, replays and feedback in one portal</p>
          </div>
        </InView>
        <div className="lg:col-span-5 lg:col-start-8">
          <SectionHeader id="intro-title" eyebrow="The learning platform" title={<>The work continues <Em className="text-graphite">beyond our sessions</Em></>} description="Join live, revisit recordings, practise in your own week and receive written feedback. Your portal keeps your materials and progress together." />
          <InView as="ul" className="mt-10 space-y-5" step={110} base={300}>
            {[
              ["Join live", "Small live sessions with me, with the replay waiting if you miss one."],
              ["Practise in your week", "A short assignment each week, applied to a real situation."],
              ["Receive feedback", "Written notes from me, and a certificate when you finish."],
            ].map(([t, d], i) => (
              <li key={t} className="m-up flex gap-4 border-t border-line pt-5" style={idx(i)}>
                <span className="font-serif text-[24px] italic text-graphite">{String(i + 1).padStart(2, "0")}</span>
                <span><span className="block text-[17px] font-semibold text-ink">{t}</span><span className="mt-1 block text-[15px] leading-relaxed text-graphite">{d}</span></span>
              </li>
            ))}
          </InView>
          <div className="mt-9"><Button href="/the-human-os" arrow>Explore the programme</Button></div>
        </div>
      </div>
    </section>
  );
}

/** Community: what learning together looks like, as a photo mosaic. */
export function Community() {
  const tiles: { k: Parameters<typeof Photo>[0]["k"]; cls: string; label?: string }[] = [
    { k: "groupSession", cls: "sm:col-span-2 sm:row-span-2", label: "Live sessions" },
    { k: "mentoring", cls: "", label: "One-to-one conversations" },
    { k: "stickyWall", cls: "" },
    { k: "teamLaptops", cls: "sm:col-span-2", label: "Practice together" },
  ];
  return (
    <section aria-labelledby="community-title" className="ds-section bg-white">
      <div className="ds-container">
        <SectionHeader id="community-title" eyebrow="Community" title={<>Growth is personal. <Em className="text-graphite">It need not be solitary.</Em></>} description="Work alongside people who are willing to examine their own responses and learn from one another." action={<TextLink href="/about#community">See who this is for</TextLink>} />
        <InView className="mt-12 grid auto-rows-[200px] gap-4 sm:grid-cols-4 sm:auto-rows-[220px]" step={110}>
          {tiles.map((t, i) => (
            <div key={t.k} className={cx("m-clip group relative overflow-hidden rounded-[22px]", t.cls)} style={{ ["--m-base" as string]: `${i * 120}ms` }}>
              <Photo k={t.k} className="h-full w-full" sizes={i === 0 ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 25vw, 100vw"} />
              {t.label && <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3 py-1.5 text-[13px] font-semibold text-ink backdrop-blur">{t.label}</span>}
            </div>
          ))}
        </InView>
        <p className="mt-4 text-[12px] text-graphite">Illustrative photography.</p>
      </div>
    </section>
  );
}

/** Upcoming live sessions from the dashboard; an honest invitation when none are scheduled. */
export function HomeEvents({ events }: { events: HomeEvent[] }) {
  return (
    <section aria-labelledby="events-title" className="ds-section bg-ink text-white">
      <div className="ds-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader inverse id="events-title" eyebrow="Upcoming events" title={<>Learn live, <Em className="text-mist">for free</Em></>} description="Free masterclasses with numbered seats, reminders before you start, and a replay if you miss it." />
          <div className="group relative mt-10 aspect-[4/3] overflow-hidden rounded-[22px]">
            <Photo k="speakerCrowd" className="h-full w-full" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          {events.length ? (
            <InView as="ul" className="divide-y divide-white/10 border-y border-white/10" step={100}>
              {events.map((e, i) => (
                <li key={e.id} className="m-up" style={idx(i)}>
                  <div className="group grid grid-cols-[88px_1fr] items-center gap-5 py-7">
                    <div className="text-center">
                      <p className="font-display text-[48px] font-bold leading-none tracking-[-0.05em]">{part(e.startsAt, { day: "2-digit" })}</p>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/50">{part(e.startsAt, { month: "short" })}</p>
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/45">Free masterclass · Online</p>
                      <h3 className="mt-1.5 font-display text-[22px] font-semibold tracking-tight">{e.title}</h3>
                      <p className="mt-1 text-[14px] text-white/60">{part(e.startsAt, { weekday: "long", hour: "numeric", minute: "2-digit" })} IST{e.seats ? ` · ${e.seats} seats` : ""}</p>
                      {e.href && <Link href={e.href} className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold"><span className="m-underline">Reserve a seat</span> <ArrowRight className="h-4 w-4" /></Link>}
                    </div>
                  </div>
                </li>
              ))}
            </InView>
          ) : (
            <InView className="flex h-full flex-col justify-center rounded-[24px] border border-dashed border-white/20 p-8 sm:p-12">
              <p className="m-blur font-serif text-[32px] font-medium italic leading-tight sm:text-[40px]">The next free masterclass will be announced soon.</p>
              <p className="m-up mt-4 max-w-md text-[16px] leading-relaxed text-white/60" style={idx(1)}>Get the free guide and you will hear about the next date first.</p>
              <div className="m-up mt-8 flex flex-wrap gap-3" style={idx(2)}>
                <Button href="/events" variant="inverse" arrow>See events</Button>
                <Button href="/free-resource" variant="inverse-outline">Get the free guide</Button>
              </div>
            </InView>
          )}
        </div>
      </div>
    </section>
  );
}

/** Latest three articles, magazine layout: one lead, two stacked. */
export function HomeArticles({ posts, sample }: { posts: HomePost[]; sample: boolean }) {
  if (!posts.length) return null;
  const [lead, ...rest] = posts;
  return (
    <section aria-labelledby="articles-title" className="ds-section bg-paper">
      <div className="ds-container">
        <SectionHeader id="articles-title" eyebrow="Latest articles" title={<>Notes on the things <Em className="text-graphite">we rarely question</Em></>} description={sample ? "Sample articles, replaced automatically when you publish your own." : undefined} action={<TextLink href="/blog">Read the blog</TextLink>} />
        <InView className="mt-12 grid gap-8 lg:grid-cols-12" step={120}>
          <article className="m-up group relative lg:col-span-7">
            <Cover post={lead} className="aspect-[16/10] rounded-[24px]" />
            <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">{fmt(lead.date)} · {lead.minutes} min read</p>
            <h3 className="mt-2 font-display text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[36px]"><Link href={`/blog/${lead.slug}`} className="after:absolute after:inset-0">{lead.title}</Link></h3>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-graphite">{lead.excerpt}</p>
          </article>
          <div className="space-y-8 lg:col-span-5">
            {rest.map((p, i) => (
              <article key={p.slug} className="m-up group relative grid grid-cols-[140px_1fr] gap-5 sm:grid-cols-[180px_1fr]" style={idx(i + 1)}>
                <Cover post={p} className="aspect-square rounded-[18px]" />
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-graphite">{fmt(p.date)} · {p.minutes} min</p>
                  <h3 className="mt-2 font-display text-[20px] font-semibold leading-snug tracking-tight text-ink"><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                  <p className="mt-1.5 line-clamp-2 text-[14.5px] text-graphite">{p.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </InView>
      </div>
    </section>
  );
}
