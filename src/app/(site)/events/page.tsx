import { SITE, isExample } from "@/lib/site/facts";
import { store } from "@/lib/db";
import { siteData, siteMasterclasses } from "@/lib/site/data";
import { Button, cx } from "@/components/home/primitives";
import { InView, Magnetic, Spot } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Display, EmptyNote, Em, Heading, Kicker, PageCta, ScrollCue } from "@/components/editorial/Editorial";
import EventsList, { type EventItem } from "@/components/editorial/EventsList";
import Photo from "@/components/home/Photo";
import Link from "next/link";
import { ArrowRight } from "@/components/home/primitives";

export const metadata = {
  alternates: { canonical: `${SITE.url}/workshops` },
  title: "Events and workshops",
  description: "Free live masterclasses and workshops. Reserve a seat, get reminders, and catch the replay if you miss it.",
};

const TZ = "Asia/Kolkata";
const part = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleString("en-IN", { timeZone: TZ, ...o });

const AGENDA = [
  { t: "Arrive and settle in", m: 10, d: "A short welcome and what we will cover." },
  { t: "How a pattern works", m: 40, d: "The idea behind the Pattern Check, with examples." },
  { t: "Map your own", m: 45, d: "A guided exercise on the situation where you keep reacting the same way." },
  { t: "Questions and next step", m: 25, d: "Open questions, then how to book a short one-to-one conversation." },
];
const REMINDERS = [
  { t: "On booking", d: "Confirmation email with your seat number and join link." },
  { t: "24 hours before", d: "A WhatsApp reminder, if you opted in." },
  { t: "3 hours and 1 hour", d: "Two more nudges with the join link." },
  { t: "10 minutes", d: "A last reminder as we start." },
];

export default async function Events() {
  const { g } = await siteData();
  const upcoming = g ? await siteMasterclasses(g.userId) : [];
  const [allMcs, workshopRows] = g ? await Promise.all([store.find("masterclasses", [["userId", g.userId]]), store.find("workshops", [["userId", g.userId]])]) : [[], []];
  const past = allMcs
    .filter((m) => m.published !== false && !isExample(m.title) && new Date(String(m.startsAt)).getTime() + Number(m.duration || 120) * 60000 <= Date.now())
    .sort((a, b) => String(b.startsAt).localeCompare(String(a.startsAt)))
    .slice(0, 8);
  const workshops = workshopRows.filter((w) => w.active !== false && !isExample(w.title));
  const reserve = g ? `/m/${g.slug}` : undefined;

  const [next, ...later] = upcoming;
  const items: EventItem[] = [
    ...later.map((m) => ({ id: String(m.id), kind: "Masterclass" as const, title: String(m.title), startsAt: String(m.startsAt), duration: Number(m.duration) || undefined, seats: Number(m.seats) || undefined, href: reserve })),
    ...workshops.map((w) => ({ id: String(w.id), kind: "Workshop" as const, title: String(w.title), description: w.description ? String(w.description) : undefined })),
  ];
  const totalMin = AGENDA.reduce((n, a) => n + a.m, 0);

  return (
    <>
      {/* 1 — Hero */}
      <section aria-labelledby="events-title" className="relative overflow-hidden bg-paper">
        <div className="ds-container grid gap-14 pb-20 pt-14 lg:min-h-[calc(100vh-var(--header-h))] lg:grid-cols-12 lg:items-center">
          <InView className="lg:col-span-7" threshold={0}>
            <Kicker n="—" className="m-up">Events and workshops</Kicker>
            <Display id="events-title" className="mt-7 text-ink text-[clamp(32px,4.2vw,54px)] font-semibold leading-[1.04] tracking-[-0.025em]">
              Where ideas, people and learning <Em className="text-graphite">come together.</Em>
            </Display>
            <p className="m-blur mt-8 max-w-[520px] text-[18px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "600ms" }}>
              Free live masterclasses with numbered seats, reminders before you start, and a replay if you miss it.
            </p>
            <div className="m-up mt-12" style={{ ["--m-base" as string]: "800ms" }}><ScrollCue /></div>
          </InView>

          {/* date tile */}
          <InView className="relative lg:col-span-5" threshold={0} base={300}>
            <div aria-hidden className="m-clip group absolute -right-6 -top-6 hidden h-[78%] w-[70%] overflow-hidden rounded-[28px] sm:block lg:-right-10"><Photo k="stageTalk" alt="" className="h-full w-full" sizes="35vw" priority /></div>
            <div className="m-scale relative mx-auto max-w-[380px] sm:ml-0 sm:mt-24">
              <div aria-hidden className="absolute inset-0 translate-x-5 translate-y-5 rounded-[28px] border border-ink" />
              <div className="relative overflow-hidden rounded-[28px] bg-ink text-white ds-shadow-lg">
                <div className="flex items-center justify-between border-b border-white/10 px-7 py-5">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/60">{next ? "Next live session" : "Next live session"}</span>
                  <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60" /><span className="relative h-2.5 w-2.5 rounded-full bg-white" /></span>
                </div>
                <div className="px-7 pb-8 pt-6">
                  {next ? (
                    <>
                      <p className="font-display text-[120px] font-bold leading-none tracking-[-0.06em]">{part(String(next.startsAt), { day: "2-digit" })}</p>
                      <p className="mt-2 font-serif text-[30px] italic">{part(String(next.startsAt), { month: "long", year: "numeric" })}</p>
                      <p className="mt-4 text-[15px] text-white/65">{part(String(next.startsAt), { weekday: "long", hour: "numeric", minute: "2-digit" })} IST</p>
                    </>
                  ) : (
                    <>
                      <p className="font-display text-[96px] font-bold leading-none tracking-[-0.06em] text-white/20">— —</p>
                      <p className="mt-4 font-serif text-[30px] italic">Announced soon</p>
                      <p className="mt-3 text-[15px] text-white/60">The next date will be published here.</p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </InView>
        </div>
      </section>

      {/* 2 — Featured event */}
      <section aria-labelledby="featured-event" className="bg-ink py-24 text-white sm:py-32">
        <div className="ds-container">
          <Kicker n="01" inverse>Featured event</Kicker>
          {next ? (
            <InView className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-end" step={120}>
              <div className="lg:col-span-7">
                <p className="m-up text-[12px] font-semibold uppercase tracking-[0.2em] text-white/50">Free live masterclass · Online</p>
                <h2 id="featured-event" className="m-up mt-5 font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]" style={idx(1)}>{String(next.title)}</h2>
                {next.description ? <p className="m-up mt-6 max-w-xl text-[17px] leading-relaxed text-white/65" style={idx(2)}>{String(next.description)}</p> : null}
              </div>
              <dl className="m-right grid grid-cols-2 gap-px overflow-hidden rounded-[22px] bg-white/10 lg:col-span-5" style={idx(2)}>
                {[
                  ["Date", part(String(next.startsAt), { dateStyle: "medium" })],
                  ["Time", `${part(String(next.startsAt), { hour: "numeric", minute: "2-digit" })} IST`],
                  ["Format", "Live online"],
                  ["Length", next.duration ? `${next.duration} minutes` : "About 2 hours"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-ink p-6">
                    <dt className="text-[12px] font-semibold uppercase tracking-[0.18em] text-white/45">{k}</dt>
                    <dd className="mt-2 text-[18px] font-semibold">{v}</dd>
                  </div>
                ))}
                {reserve && (
                  <div className="col-span-2 bg-ink p-6">
                    <Magnetic className="w-full"><Button href={reserve} variant="inverse" size="lg" arrow className="m-sheen w-full">Reserve a free seat{next.seats ? ` · ${next.seats} seats` : ""}</Button></Magnetic>
                  </div>
                )}
              </dl>
            </InView>
          ) : (
            <InView className="mt-12 grid gap-10 lg:grid-cols-12">
              <h2 id="featured-event" className="m-blur font-serif italic lg:col-span-8 text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">The next free masterclass will be announced here.</h2>
              <div className="m-up lg:col-span-4" style={idx(1)}>
                <p className="text-[16px] leading-relaxed text-white/60">Get the free resource and you will hear about the next date first.</p>
                <div className="mt-6"><Button href="/free-resource" variant="inverse" arrow>Get the free resource</Button></div>
              </div>
            </InView>
          )}
        </div>
      </section>

      {/* Event types offered on the platform */}
      <section aria-labelledby="types-title" className="bg-white py-24 sm:py-32">
        <div className="ds-container">
          <Heading kicker="Ways to join" id="types-title" title={<>Three ways to <Em className="text-graphite">learn live</Em></>} />
          <InView as="ul" className="mt-14 grid gap-5 lg:grid-cols-3" step={130}>
            {[
              { k: "groupSession" as const, t: "Free masterclass", d: "Two hours, live, with numbered seats: how a pattern works, a guided exercise and open questions.", meta: "Free · Online · About 2 hours", href: "#upcoming", cta: "See dates" },
              { k: "brickWorkshop" as const, t: "Workshops", d: workshops.length ? `${workshops.length} workshop${workshops.length === 1 ? "" : "s"} currently listed. Focused sessions on one theme.` : "Focused sessions on one theme, listed here when they are scheduled.", meta: "Small groups", href: "#upcoming", cta: "See workshops" },
              { k: "mentoring" as const, t: "Discovery conversation", d: "A short one-to-one conversation to see whether the programme fits where you are.", meta: "One to one · Online", href: g?.slug ? `/call/${g.slug}` : "/apply", cta: "Book a conversation" },
            ].map((x, i) => (
              <li key={x.t} className="m-up group" style={idx(i)}>
                <Link href={x.href} className="flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:ds-shadow-lg">
                  <div className="relative aspect-[16/10]"><Photo k={x.k} className="h-full w-full" sizes="(min-width: 1024px) 33vw, 100vw" /></div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-graphite">{x.meta}</p>
                    <h3 className="mt-3 font-display text-[24px] font-bold tracking-tight text-ink">{x.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-graphite">{x.d}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[14.5px] font-semibold text-ink">{x.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  </div>
                </Link>
              </li>
            ))}
          </InView>
        </div>
      </section>

      {/* 3–5 — Upcoming events (with filter when both types exist) */}
      <section id="upcoming" aria-labelledby="upcoming-title" className="scroll-mt-24 bg-paper py-24 sm:py-32">
        <div className="ds-container">
          <Heading n="02" kicker="Upcoming" id="upcoming-title" title={<>More ways to <Em className="text-graphite">learn live</Em></>} />
          <div className="mt-14">
            {items.length ? <EventsList items={items} /> : <EmptyNote title="No other events are scheduled yet." text="New masterclass dates and workshops appear here as soon as they are published." />}
          </div>
        </div>
      </section>

      {/* Inside the masterclass: agenda as proportional time blocks */}
      <section aria-labelledby="inside-title" className="bg-white py-24 sm:py-32">
        <div className="ds-container">
          <Heading n="03" kicker="What to expect" id="inside-title" title={<>Inside the <Em className="text-graphite">free masterclass</Em></>} lead="Two hours, live, with numbered seats so everyone can take part." />
          <InView className="mt-16" step={140} base={200}>
            <div aria-hidden className="hidden h-16 overflow-hidden rounded-2xl md:flex">
              {AGENDA.map((a, i) => (
                <div key={a.t} className={cx("m-clip-x flex items-center justify-center border-r border-paper text-[13px] font-semibold last:border-0", i % 2 ? "bg-mist text-ink" : "bg-ink text-white")} style={{ width: `${(a.m / totalMin) * 100}%`, ["--m-base" as string]: `${200 + i * 160}ms` }}>
                  {a.m} min
                </div>
              ))}
            </div>
            <ol className="mt-8 grid gap-8 md:grid-cols-4">
              {AGENDA.map((a, i) => (
                <li key={a.t} className="m-up" style={idx(i)}>
                  <p className="font-serif text-[22px] italic text-graphite">{String(i + 1).padStart(2, "0")} <span className="md:hidden">· {a.m} min</span></p>
                  <h3 className="mt-2 font-display text-[22px] font-semibold tracking-tight text-ink">{a.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-graphite">{a.d}</p>
                </li>
              ))}
            </ol>
          </InView>
        </div>
      </section>

      {/* Reminders: a horizontal countdown */}
      <section aria-labelledby="remind-title" className="bg-paper py-24 sm:py-32">
        <div className="ds-container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Heading n="04" kicker="Reminders" id="remind-title" title="You will not forget it" lead="Everyone who registered gets the replay for 48 hours, and the date of the next class." />
          </div>
          <InView as="ol" className="relative grid gap-4 sm:grid-cols-2 lg:col-span-8" step={120}>
            {REMINDERS.map((r, i) => (
              <li key={r.t} className="m-up" style={idx(i)}>
                <Spot tilt={3} className={cx("h-full rounded-[22px] p-7", i === REMINDERS.length - 1 ? "bg-ink text-white" : "border border-line bg-white")}>
                  <div className="relative z-[1]">
                    <span className={cx("inline-flex rounded-full px-3 py-1 text-[12px] font-semibold", i === REMINDERS.length - 1 ? "bg-white text-ink" : "bg-paper text-ink")}>{r.t}</span>
                    <p className={cx("mt-5 text-[16px] leading-relaxed", i === REMINDERS.length - 1 ? "text-white/75" : "text-graphite")}>{r.d}</p>
                  </div>
                </Spot>
              </li>
            ))}
          </InView>
        </div>
      </section>

      {/* Highlights: what a live session feels like */}
      <section aria-labelledby="feel-title" className="overflow-hidden bg-white py-24 sm:py-32">
        <div className="ds-container">
          <Heading kicker="Event highlights" id="feel-title" title={<>What a live session <Em className="text-graphite">feels like</Em></>} lead="Focused, practical and human: you leave with a clearer view of your own pattern." />
          <InView aria-hidden className="mt-14 grid auto-rows-[180px] gap-4 sm:grid-cols-4 sm:auto-rows-[200px]" step={110}>
            {([["audience", "sm:col-span-2 sm:row-span-2"], ["facilitator", ""], ["microphone", ""], ["tableMeeting", "sm:col-span-2"]] as const).map(([k, cls], i) => (
              <div key={k} className={cx("m-clip group relative overflow-hidden rounded-[22px]", cls)} style={{ ["--m-base" as string]: `${i * 120}ms` }}><Photo k={k} alt="" className="h-full w-full" sizes={i === 0 ? "50vw" : "25vw"} /></div>
            ))}
          </InView>
          <p className="mt-4 text-[12px] text-graphite">Illustrative photography, not from a specific event.</p>
        </div>
      </section>

      {/* 6 — Past events archive (only when there are past sessions) */}
      {past.length > 0 && (
        <section aria-labelledby="past-title" className="bg-white py-24 sm:py-32">
          <div className="ds-container">
            <Heading n="05" kicker="Archive" id="past-title" title="Past sessions" />
            <InView as="ul" className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4" step={70}>
              {past.map((m, i) => (
                <li key={String(m.id)} className="m-up bg-white p-6" style={idx(i)}>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">{part(String(m.startsAt), { dateStyle: "medium" })}</p>
                  <p className="mt-3 font-display text-[19px] font-semibold leading-snug tracking-tight text-ink">{String(m.title)}</p>
                </li>
              ))}
            </InView>
          </div>
        </section>
      )}

      {/* 8 — Community CTA */}
      <PageCta kicker="Join the next one" title={<>Save your seat for the <Em className="text-mist">next session.</Em></>} text="Get the free resource and hear about new dates first, or apply for the full programme." primary={reserve && next ? ["Reserve a free seat", reserve] : ["Get the free resource", "/free-resource"]} secondary={["Apply", "/apply"]} />
    </>
  );
}
