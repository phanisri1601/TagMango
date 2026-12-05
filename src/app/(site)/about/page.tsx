import { meta } from "@/lib/site/facts";
import Image from "next/image";
import { siteData } from "@/lib/site/data";
import { MENTOR } from "@/lib/home/content";
import { Button, cx } from "@/components/home/primitives";
import { InView, Spot } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Display, EditorialImage, Em, Heading, Kicker, PageCta, QuoteBlock, ScrollCue, WordBand } from "@/components/editorial/Editorial";
import SectionNav from "@/components/editorial/SectionNav";
import Photo from "@/components/home/Photo";
import JsonLd, { personSchema } from "@/components/site/JsonLd";
import { Band, Lines } from "@/components/site/pg";
import { CREDENTIALS, SITE } from "@/lib/site/facts";

export const metadata = meta("About Nitienaa Rao | Identity and Leadership Coach", "Nitienaa Rao is a Transformational Identity and Leadership Coach with 25+ years of experience, working with senior professionals stuck in a pattern.", "/about");

const BELIEFS = [
  { t: "Awareness without blame.", d: "A pattern formed for a reason. I help you see it clearly, so you can choose a different response." },
  { t: "Practice over theory.", d: "Insight is the start. What you try in your own week is where the work happens." },
  { t: "Honest feedback.", d: "I read your work and reply plainly, so the next step starts from where you actually are." },
  { t: "Privacy.", d: "You decide what to share, and your story is yours." },
];

const VALUES = [
  { t: "Clarity over noise", d: "I work on one pattern at a time: the one that is strongest for you, not a long list of everything that could change." },
  { t: "Small repeats", d: "Each week ends with something small to try at work or at home, and a short note on what happened." },
  { t: "Written replies", d: "I answer your work in writing, so you can come back to it." },
  { t: "Measured, not guessed", d: "The Pattern Check at the start and again at the end helps you see what has shifted." },
  { t: "Your pace", d: "You never have to share more than you choose to." },
];

const DIFFERENT = [
  { k: "01", t: "A method, not motivation", d: "Five moves in order (notice, name, map, change, hold), each small enough for a working week." },
  { k: "02", t: "Live, with replays", d: "Small live sessions with a join link in your portal. Missed one? The replay is there." },
  { k: "03", t: "Written feedback", d: "Your assignments come back with written notes from me, not a score." },
  { k: "04", t: "Gentle reminders", d: "Email and WhatsApp nudges before classes and when work is due." },
  { k: "05", t: "Proof of progress", d: "A retest of the Pattern Check and a certificate when you complete the six weeks." },
];

const FOR_YOU = [
  "You say yes before you check whether you have the time",
  "You rehearse conversations more than you have them",
  "A lukewarm reply stays with you for days",
  "You compare your progress with other people's scoreboards",
  "You know what to do, and do the other thing",
  "You want a method, not just motivation",
];

export default async function About() {
  const { g } = await siteData();
  const coach = g?.coachName || MENTOR.name;
  const programme = g?.programme || "THE HUMAN OS™";

  const CHAPTERS = [
    { k: "Foundations", t: "Educated at Harvard, IIM Bangalore and Symbiosis", d: "Three institutions that shaped how I think about people, brands and decisions." },
    { k: "25+ years", t: "25+ years in brand, PR and communications", d: "Boardrooms and high-performance rooms, where I have watched the same human patterns show up under pressure." },
    { k: "The shift", t: `${coach}, ${MENTOR.role}`, d: "I help capable people see the pattern that keeps them stuck, and practise a different response." },
    { k: "Today", t: programme, d: "My six-week live cohort: from seeing the pattern to practising a different response, with feedback." },
  ];

  return (
    <>
      <JsonLd data={personSchema} />
      {/* 1 — Cinematic brand hero: magazine cover */}
      <section aria-labelledby="about-title" className="relative overflow-hidden bg-paper">
        <div aria-hidden className="pointer-events-none absolute -left-10 top-6 select-none font-display text-[34vw] font-bold leading-none tracking-[-0.06em] text-ink/[0.035] lg:text-[26vw]">About</div>
        <div className="ds-container relative grid gap-12 pb-16 pt-12 lg:min-h-[calc(100vh-var(--header-h))] lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-20">
          <InView className="lg:col-span-7" threshold={0}>
            <Kicker n="01" className="m-up">About Nitienaa</Kicker>
            <Display id="about-title" className="mt-7 text-ink text-[clamp(30px,3.5vw,46px)] font-semibold leading-[1.12] tracking-[-0.025em]">
              I&apos;m {coach}. <Em className="text-graphite">I work with the person behind the role.</Em>
            </Display>
            <p className="m-blur mt-8 max-w-[520px] text-[18px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "600ms" }}>
              My career in brand, PR and communications has shown me that expertise and self-awareness do not always translate into different behaviour. I now work with professionals who want to understand the responses they have outgrown. My approach is practical, personal and rooted in reflection.
            </p>
            <p className="m-up mt-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite" style={{ ["--m-base" as string]: "700ms" }}>{SITE.positioning}</p>
            <div className="m-up mt-7" style={{ ["--m-base" as string]: "750ms" }}><Button href="/method" arrow>Explore my method</Button></div>
            <div className="m-up mt-12 flex flex-wrap items-center gap-8" style={{ ["--m-base" as string]: "800ms" }}>
              <ScrollCue />
              <span className="text-[13px] text-graphite">{coach} · {MENTOR.role}</span>
            </div>
          </InView>

          <div className="relative lg:col-span-5">
            <div aria-hidden className="absolute -right-6 -top-6 bottom-16 left-16 rounded-[28px] bg-ink lg:-right-20" />
            <EditorialImage src={MENTOR.photo} alt={`${coach}, ${MENTOR.role}`} priority sizes="(min-width: 1024px) 40vw, 90vw" className="aspect-[4/5] rounded-[24px] ds-shadow-lg" imgClassName="object-cover object-[50%_18%]" base={200} />
            <InView className="absolute -bottom-6 -left-4 sm:-left-10" threshold={0}>
              <div className="m-left rounded-2xl border border-line bg-white px-5 py-4 ds-shadow-lg" style={{ ["--m-base" as string]: "1000ms" }}>
                <p className="font-serif text-[30px] font-medium italic leading-none text-ink">25+</p>
                <p className="mt-1 text-[12.5px] text-graphite">years in brand, PR and communications</p>
              </div>
            </InView>
          </div>
        </div>
      </section>

      <WordBand words={["Notice", "Name", "Map", "Change", "Hold"]} inverse speed={45} />

      {/* 2 — Brand introduction */}
      <section aria-labelledby="intro-title" className="bg-white py-20 sm:py-24">
        <div className="ds-container">
          <InView threshold={0.15} step={110}>
            <Kicker n="02" className="m-up">Introduction</Kicker>
            <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-16">
              <h2 id="intro-title" className="m-up font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink lg:col-span-7" style={idx(1)}>
                Most of what we call personality is a set of <Em className="text-graphite">patterns</Em> that formed for good reasons and now run without a vote.
              </h2>
              <p className="m-up self-end border-l-2 border-ink pl-6 text-[17px] leading-relaxed text-graphite lg:col-span-5" style={idx(2)}>I work with people who are capable, well-liked and still stuck in a loop: the same reaction, the same regret, a different day.</p>
            </div>
          </InView>

          <InView as="ul" step={110} className="mt-12 grid overflow-hidden rounded-[24px] border border-ink/15 bg-paper md:grid-cols-3 md:divide-x md:divide-ink/15" threshold={0.1}>
            {[
              ["Capable, and still stuck", "Not a lack of skill. A response run so often it stopped being a choice."],
              ["A name loosens the grip", "Plain, accurate and without blame. A named pattern loses some of its hold."],
              ["A six-week path", `${programme}: from seeing the pattern to practising a different response.`],
            ].map(([t, d], i) => (
              <li key={t} className="m-up border-b border-ink/15 p-7 last:border-b-0 md:border-b-0" style={idx(i)}>
                <span className="font-display text-[15px] font-semibold text-graphite [font-variant-numeric:lining-nums]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-[clamp(18px,1.7vw,21px)] font-semibold leading-snug text-ink">{t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-graphite">{d}</p>
              </li>
            ))}
          </InView>
        </div>
      </section>

      {/* 3 — Our story: sticky portrait + chapters */}
      <section id="story" aria-labelledby="story-title" className="scroll-mt-24 bg-paper py-24 sm:py-32">
        <div className="ds-container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Heading n="03" kicker="My journey" id="story-title" title={<>From boardrooms to <Em className="text-graphite">breakthroughs</Em></>} />
              <div className="mt-10 hidden lg:block">
                <EditorialImage src={MENTOR.photo} alt="" className="aspect-[5/4] rounded-[20px] grayscale" imgClassName="object-cover object-[50%_25%]" parallax={0.06} />
              </div>
            </div>
          </div>
          <ol className="relative lg:col-span-6 lg:col-start-7">
            <span aria-hidden className="absolute bottom-2 left-[27px] top-2 w-px bg-line-strong" />
            {CHAPTERS.map((c, i) => (
              <li key={c.k}>
                <InView className="relative grid grid-cols-[56px_1fr] gap-6 pb-10 last:pb-0">
                  <span className="m-scale relative z-10 grid h-14 w-14 place-items-center rounded-full border border-ink bg-paper font-serif text-[20px] italic text-ink">{String(i + 1).padStart(2, "0")}</span>
                  <div className="pt-2">
                    <p className="m-up text-[12px] font-semibold uppercase tracking-[0.2em] text-graphite">{c.k}</p>
                    <h3 className="m-up mt-3 font-display text-[clamp(18px,1.7vw,21px)] font-semibold leading-snug text-ink" style={idx(1)}>{c.t}</h3>
                    <p className="m-up mt-2 max-w-md text-[15px] leading-relaxed text-graphite" style={idx(2)}>{c.d}</p>
                  </div>
                </InView>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4 — Mission and vision: two visually distinct blocks */}
      <section id="mission" aria-label="Mission and vision" className="scroll-mt-24 bg-white">
        <div className="grid lg:grid-cols-2">
          <InView className="relative overflow-hidden bg-ink px-6 py-20 text-white sm:px-12 sm:py-28 lg:px-16">
            <div aria-hidden className="m-spin-slow pointer-events-none absolute -bottom-40 -right-40 h-[420px] w-[420px] rounded-full border border-dashed border-white/15" />
            <Kicker n="04" inverse className="m-up">Mission</Kicker>
            <p className="m-blur relative mt-10 font-display text-[34px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[48px]" style={{ ["--m-base" as string]: "200ms" }}>
              To help you see the pattern that keeps you stuck, and <Em className="text-mist">practise a different response.</Em>
            </p>
          </InView>
          <InView className="relative overflow-hidden bg-paper px-6 py-20 sm:px-12 sm:py-28 lg:px-16" base={150}>
            <span aria-hidden className="pointer-events-none absolute -right-4 -top-10 select-none font-serif text-[220px] italic leading-none text-ink/[0.05]">V</span>
            <Kicker inverse={false} className="m-up">Vision</Kicker>
            <p className="m-blur relative mt-10 font-serif text-[36px] font-medium italic leading-[1.15] text-ink sm:text-[50px]" style={{ ["--m-base" as string]: "350ms" }}>
              A world where people choose their response, instead of replaying an old one.
            </p>
          </InView>
        </div>
      </section>

      {/* Our approach: how learning happens, with learning-environment photography */}
      <section id="approach" aria-labelledby="approach-title" className="scroll-mt-24 overflow-hidden bg-paper py-24 sm:py-32">
        <div className="ds-container grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Heading kicker="My approach" id="approach-title" title={<>Live, practical and <Em className="text-graphite">personal</Em></>} lead="The work happens in three places: in a live conversation, in your week, and in the feedback that closes the loop." />
            <InView as="ol" className="mt-10 space-y-6" step={110}>
              {[["Live conversations", "Small live sessions with me, and a replay if you miss one."], ["Real-world practice", "A short practice to try at work or at home, then a note on what happened."], ["Feedback", "My written replies on your work, so next week starts where you actually are."]].map(([t, d], i) => (
                <li key={t} className="m-up grid grid-cols-[44px_1fr] gap-4" style={idx(i)}>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ink font-serif text-[18px] italic text-white">{i + 1}</span>
                  <span><span className="block text-[18px] font-semibold text-ink">{t}</span><span className="mt-1 block text-[15.5px] leading-relaxed text-graphite">{d}</span></span>
                </li>
              ))}
            </InView>
          </div>
          <InView aria-hidden className="relative h-[460px] sm:h-[560px] lg:col-span-6 lg:col-start-7" step={150}>
            <div className="m-clip group absolute right-0 top-0 h-[64%] w-[74%] overflow-hidden rounded-[26px]"><Photo k="workshopRoom" alt="" className="h-full w-full" sizes="(min-width: 1024px) 36vw, 74vw" /></div>
            <div className="m-clip group absolute bottom-0 left-0 h-[50%] w-[56%] overflow-hidden rounded-[26px] border-[6px] border-paper" style={{ ["--m-base" as string]: "220ms" }}><Photo k="journaling" alt="" className="h-full w-full" sizes="(min-width: 1024px) 28vw, 56vw" /></div>
            <p className="m-up absolute bottom-6 right-0 max-w-[200px] text-right text-[12px] text-graphite" style={{ ["--m-base" as string]: "600ms" }}>Illustrative photography of learning environments.</p>
          </InView>
        </div>
      </section>

      {/* 5 — Philosophy: oversized lines that open on hover/focus */}
      <section id="philosophy" aria-labelledby="philosophy-title" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="ds-container">
          <Heading n="05" kicker="My beliefs" id="philosophy-title" title="What I believe" />
          <InView as="ul" className="mt-16 border-t border-ink" step={120}>
            {BELIEFS.map((b, i) => (
              <li key={b.t} className="m-up group border-b border-line" style={idx(i)}>
                <div tabIndex={0} className="grid gap-4 py-7 outline-none transition-colors duration-500 focus-visible:bg-paper md:grid-cols-12 md:items-baseline">
                  <span className="font-serif text-[22px] italic text-graphite md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <p className="font-display text-[clamp(22px,2.4vw,32px)] font-semibold leading-[1.15] tracking-[-0.015em] text-ink transition-transform duration-500 group-hover:translate-x-3 md:col-span-7">{b.t}</p>
                  <p className="text-[16px] leading-relaxed text-graphite transition-all duration-500 md:col-span-4 md:translate-y-2 md:opacity-60 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">{b.d}</p>
                </div>
              </li>
            ))}
          </InView>
        </div>
      </section>

      {/* 6 — Core values: differentiated editorial grid */}
      <section id="values" aria-labelledby="values-title" className="scroll-mt-24 bg-paper py-24 sm:py-32">
        <div className="ds-container">
          <Heading n="06" kicker="Core values" id="values-title" title={<>Five values, <Em className="text-graphite">practised</Em> every week</>} />
          <InView className="mt-14 grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto]" step={100}>
            <div className="m-scale md:col-span-3 md:row-span-2">
              <Spot dark className="flex h-full min-h-[360px] flex-col justify-between rounded-[24px] bg-ink p-8 text-white sm:p-10">
                <span className="relative z-[1] font-serif text-[120px] italic leading-none text-white/15">01</span>
                <div className="relative z-[1]">
                  <h3 className="font-display text-[34px] font-bold leading-tight tracking-tight sm:text-[44px]">{VALUES[0].t}</h3>
                  <p className="mt-3 max-w-sm text-[16px] leading-relaxed text-white/65">{VALUES[0].d}</p>
                </div>
              </Spot>
            </div>
            {VALUES.slice(1).map((v, i) => (
              <div key={v.t} className={cx("m-up", i < 2 ? "md:col-span-3 lg:col-span-3" : "md:col-span-3")} style={idx(i + 1)}>
                <Spot tilt={3} className={cx("h-full rounded-[24px] p-8", i === 0 ? "border border-ink bg-white" : i === 1 ? "bg-mist" : i === 2 ? "border border-dashed border-line-strong bg-transparent" : "bg-white")}>
                  <div className="relative z-[1] flex items-start justify-between gap-6">
                    <div>
                      <h3 className="font-display text-[22px] font-semibold tracking-tight text-ink">{v.t}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-graphite">{v.d}</p>
                    </div>
                    <span className={cx("shrink-0 font-display text-[44px] font-bold leading-none", i % 2 ? "t-outline text-ink/40" : "text-ink/10")}>{String(i + 2).padStart(2, "0")}</span>
                  </div>
                </Spot>
              </div>
            ))}
          </InView>
        </div>
      </section>

      {/* 7 — What makes us different: split screen */}
      <section id="difference" aria-labelledby="difference-title" className="scroll-mt-24 bg-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[520px] overflow-hidden bg-dark lg:min-h-0">
            <div className="lg:sticky lg:top-0 lg:h-screen">
              <Image src={MENTOR.photo} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_20%] opacity-60" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
              <InView className="absolute inset-x-0 bottom-0 p-8 text-white sm:p-14">
                <Kicker n="07" inverse className="m-up">What makes us different</Kicker>
                <Display as="h2" id="difference-title" className="mt-6 text-white text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Built for people who want a <Em className="text-mist">method</Em>.</Display>
              </InView>
            </div>
          </div>
          <ol className="divide-y divide-line px-6 py-10 sm:px-12 lg:px-16 lg:py-24">
            {DIFFERENT.map((d) => (
              <li key={d.k}>
                <InView className="group grid grid-cols-[64px_1fr] gap-4 py-10">
                  <span className="m-scale font-serif text-[40px] italic leading-none text-ink/25 transition-colors duration-500 group-hover:text-ink">{d.k}</span>
                  <div>
                    <h3 className="m-up font-display text-[26px] font-semibold tracking-tight text-ink sm:text-[30px]">{d.t}</h3>
                    <p className="m-up mt-3 text-[16.5px] leading-relaxed text-graphite" style={idx(1)}>{d.d}</p>
                  </div>
                </InView>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8 — Learning community: the people this is for */}
      <section id="community" aria-labelledby="community-title" className="scroll-mt-24 overflow-hidden bg-paper py-24 sm:py-32">
        <div className="ds-container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading n="08" kicker="Learning community" id="community-title" title={<>For people who are capable and <Em className="text-graphite">still stuck</Em> in a loop</>} lead="You do well at work and for others. The same reaction keeps coming back anyway. You are in good company." />
            <div className="mt-10"><Button href="/proof" variant="secondary" arrow>Read participant stories</Button></div>
            <InView aria-hidden className="mt-12 grid grid-cols-2 gap-3" step={140}>
              <div className="m-clip group relative aspect-[4/5] overflow-hidden rounded-[20px]"><Photo k="mentorWindow" alt="" className="h-full w-full" sizes="(min-width: 1024px) 20vw, 50vw" /></div>
              <div className="m-clip group relative mt-10 aspect-[4/5] overflow-hidden rounded-[20px]" style={{ ["--m-base" as string]: "200ms" }}><Photo k="casualTalk" alt="" className="h-full w-full" sizes="(min-width: 1024px) 20vw, 50vw" /></div>
            </InView>
          </div>
          <InView as="ul" className="lg:col-span-6 lg:col-start-7" step={80}>
            {FOR_YOU.map((f, i) => (
              <li key={f} className="m-right group flex items-center gap-5 border-b border-line py-5" style={idx(i)}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-[13px] font-semibold text-ink transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">{i + 1}</span>
                <span className="text-[18px] leading-snug text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-[20px]">{f}</span>
              </li>
            ))}
          </InView>
        </div>
        <div className="ds-container mt-24">
          <QuoteBlock quote="When a pattern has a name, it loses some of its grip." by={coach} role={MENTOR.role} />
        </div>
      </section>

      {/* Platform highlights */}
      <SectionNav items={[{ id: "story", label: "Journey" }, { id: "mission", label: "Mission" }, { id: "approach", label: "Approach" }, { id: "philosophy", label: "Beliefs" }, { id: "values", label: "Values" }, { id: "difference", label: "Difference" }, { id: "community", label: "Community" }]} />

      {/* Added from the scope review: credentials and beliefs */}
      <Band label="Background" title="My credentials" id="credentials"><Lines items={[`${SITE.years} years in ${SITE.background}`, ...CREDENTIALS.map((c) => `${c.place}: ${c.what}${c.when ? `, ${c.when}` : ""}`)]} /><p className="mt-6 max-w-2xl text-[16px] text-graphite">Coaching is not therapy or clinical care. When something needs a clinician, I will point you to one.</p></Band>
      {/* 9 — Final CTA */}
      <PageCta kicker="Begin" title={<>Start by naming your <Em className="text-mist">pattern</Em>.</>} text="The free Pattern Check takes five minutes. Or apply to work with me." primary={["Get The Pattern Check", "/pattern-check"]} secondary={["Apply", "/apply"]} />
    </>
  );
}
