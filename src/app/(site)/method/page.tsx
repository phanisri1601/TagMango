import { METHOD_DETAIL, METHOD_STEPS, PROGRAMME_WEEKS } from "@/lib/site/content";
import { cx } from "@/components/home/primitives";
import { InView, Spot } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Display, Em, Heading, Kicker, PageCta, ScrollCue, Statement } from "@/components/editorial/Editorial";
import MethodExplorer from "@/components/editorial/MethodExplorer";
import SectionNav from "@/components/editorial/SectionNav";
import Photo from "@/components/home/Photo";
import type { PhotoKey } from "@/lib/media";

export const metadata = {
  title: "The method",
  description: "Five moves, in order: notice, name, map, change, hold. How the learning experience works, week by week.",
};

const PRINCIPLES = [
  { t: "One pattern at a time", d: "We work on the pattern that is strongest for you, not a long list of everything that could change." },
  { t: "Practice in real situations", d: "Each week ends with something small to try at work or at home, and a short note on what happened." },
  { t: "Feedback you can use", d: "Your coach reads your assignments and replies in writing, so the next week starts from where you actually are." },
  { t: "Measured, not guessed", d: "You take the Pattern Check at the start and again at the end, so the change is visible." },
];
const TOOLS: { t: string; d: string; k: PhotoKey }[] = [
  { t: "Live classes", d: "Small live sessions with a join link in your portal. Missed one? The replay is there.", k: "onlineStudent" },
  { t: "Lessons", d: "Short lessons and notes you can finish in a working week.", k: "studyDesk" },
  { t: "Assignments", d: "A brief, a due date and written feedback from your coach.", k: "deskNotebook" },
  { t: "Reminders", d: "Gentle email and WhatsApp nudges before classes and when work is due.", k: "laptopPair" },
  { t: "Certificate", d: "Issued when you complete the six weeks.", k: "notebookFlat" },
  { t: "Retest", d: "Repeat the Pattern Check and compare your scores.", k: "writing" },
];
const OUTCOMES = ["A clear name for your main pattern, and how it shows up", "A weekly practice you can keep using", "Written feedback on your work from your coach", "A before-and-after Pattern Check score", "A certificate of completion", "Access to your portal and replays"];
const NOT = ["It is not therapy and does not treat any condition.", "It does not promise a result by a fixed date.", "It does not ask you to share more than you choose to."];

const THEORY = [
  { t: "Lessons", d: "Short lessons and notes you can finish in a working week." },
  { t: "Live classes", d: "Small live sessions with a join link in your portal. Missed one? The replay is there." },
];
const PRACTICE = [
  { t: "Assignments", d: "A brief, a due date and written feedback from your coach." },
  { t: "Real situations", d: "Something small to try at work or at home, and a note on what happened." },
];

export default function Method() {
  const stages = METHOD_STEPS.map((s) => ({ ...s, ...(METHOD_DETAIL[s.t] || { activities: [], outcome: "" }) }));
  return (
    <>
      {/* 1 — Hero: split screen with a building staircase of the five moves */}
      <section aria-labelledby="method-title" className="relative overflow-hidden bg-paper">
        <div className="ds-container grid gap-14 pb-20 pt-14 lg:min-h-[calc(100vh-72px)] lg:grid-cols-2 lg:items-center">
          <InView threshold={0}>
            <Kicker n="—" className="m-up">The method</Kicker>
            <Display id="method-title" className="mt-7 text-[52px] text-ink sm:text-[76px] lg:text-[88px]">
              Learning designed around <Em className="text-graphite">real growth.</Em>
            </Display>
            <p className="m-blur mt-8 max-w-[480px] text-[18px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "600ms" }}>
              Five moves, in order. Each one is small enough to do in a working week.
            </p>
            <div className="m-up mt-12" style={{ ["--m-base" as string]: "800ms" }}><ScrollCue /></div>
          </InView>

          <InView aria-hidden className="relative h-[380px] sm:h-[460px]" threshold={0} base={300}>
            <div className="absolute inset-0 flex items-end gap-2 sm:gap-3">
              {METHOD_STEPS.map((s, i) => (
                <div key={s.n} className="flex h-full flex-1 flex-col justify-end">
                  <div className="m-grow-y relative flex flex-col justify-between overflow-hidden rounded-t-[18px] p-3 sm:p-4" style={{ height: `${28 + i * 18}%`, background: i === 4 ? "var(--color-ink)" : i % 2 ? "var(--color-mist)" : "#fff", ["--i" as string]: i }}>
                    <span className={cx("font-serif text-[22px] italic sm:text-[30px]", i === 4 ? "text-white/50" : "text-ink/30")}>{s.n}</span>
                    <span className={cx("text-[12px] font-semibold uppercase tracking-[0.14em] [writing-mode:vertical-rl] sm:text-[13px] sm:[writing-mode:horizontal-tb]", i === 4 ? "text-white" : "text-ink")}>{s.t}</span>
                  </div>
                </div>
              ))}
            </div>
            <span className="m-line absolute inset-x-0 bottom-0 h-px bg-ink" />
          </InView>
        </div>
      </section>

      {/* 2 — Philosophy */}
      <section id="philosophy" aria-labelledby="mphil-title" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="ds-container">
          <Kicker n="01" className="mb-10">Our learning philosophy</Kicker>
          <h2 id="mphil-title" className="sr-only">Our learning philosophy</h2>
          <Statement className="max-w-5xl">Change comes from a gap you <Em className="text-graphite">widen a little</Em> each week, not from one dramatic decision.</Statement>
          <InView className="mt-16 grid gap-10 md:grid-cols-3" step={120}>
            {["Start from a real situation, not a theory: the moment where you keep reacting the same way.", "Give it a plain name. When a pattern has a name, it loses some of its grip.", "Practise between classes, get written feedback, and measure the change at the end."].map((t, i) => (
              <p key={t} className="m-up border-t border-ink pt-6 text-[17px] leading-relaxed text-graphite" style={idx(i)}><span className="mb-3 block font-serif text-[28px] italic text-ink">{String(i + 1).padStart(2, "0")}</span>{t}</p>
            ))}
          </InView>
        </div>
      </section>

      {/* 3 — The learning framework: connected steps with an animated progress line */}
      <section id="framework" aria-labelledby="framework-title" className="scroll-mt-24 bg-paper py-24 sm:py-32">
        <div className="ds-container">
          <Heading n="02" kicker="The learning framework" id="framework-title" title={<>Five moves, <Em className="text-graphite">in order</Em></>} />
          <InView as="ol" className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-4" step={140} base={200}>
            <span aria-hidden className="m-line absolute left-0 right-0 top-7 hidden h-[2px] bg-ink md:block" style={{ ["--m-base" as string]: "200ms" }} />
            {METHOD_STEPS.map((s, i) => (
              <li key={s.n} className="m-up relative flex gap-5 md:flex-col md:gap-0" style={idx(i)}>
                <span className={cx("relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-ink font-serif text-[20px] italic", i === METHOD_STEPS.length - 1 ? "bg-ink text-white" : "bg-paper text-ink")}>{s.n}</span>
                <div className="md:mt-8 md:pr-4">
                  <h3 className="font-display text-[30px] font-bold tracking-[-0.03em] text-ink">{s.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-graphite">{s.d}</p>
                </div>
              </li>
            ))}
          </InView>
        </div>
      </section>

      {/* 4 — Interactive learning journey */}
      <section id="journey" aria-labelledby="explore-title" className="scroll-mt-24 bg-ink py-24 text-white sm:py-32">
        <div className="ds-container">
          <Heading n="03" inverse kicker="Explore each stage" id="explore-title" title={<>Walk through the <Em className="text-mist">journey</Em></>} lead="Choose a stage to see what you do and what you leave with." />
          <div className="mt-14"><MethodExplorer stages={stages} /></div>
        </div>
      </section>

      {/* 5 — Theory meets practice */}
      <section id="practice" aria-labelledby="practice-title" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="ds-container">
          <Heading center n="04" kicker="Theory meets practice" id="practice-title" title={<>What you learn, <Em className="text-graphite">you use</Em></>} lead="Every week pairs a little knowledge with a real-world try, and closes the loop with feedback." />
          <InView className="relative mt-16 grid gap-4 lg:grid-cols-[1fr_auto_1fr] lg:items-stretch" step={150}>
            {[{ k: "Learn", sub: "Knowledge", items: THEORY, dark: false }, null, { k: "Do", sub: "Application", items: PRACTICE, dark: true }].map((col, i) =>
              col ? (
                <div key={col.k} className={cx(i === 0 ? "m-left" : "m-right")}>
                  <Spot dark={col.dark} className={cx("h-full rounded-[28px] p-8 sm:p-12", col.dark ? "bg-ink text-white" : "border border-line bg-paper")}>
                    <div className="relative z-[1]">
                      <p className={cx("text-[12px] font-semibold uppercase tracking-[0.2em]", col.dark ? "text-white/50" : "text-graphite")}>{col.sub}</p>
                      <p className="mt-3 font-display text-[64px] font-bold leading-none tracking-[-0.05em] sm:text-[88px]">{col.k}</p>
                      <ul className="mt-10 space-y-6">
                        {col.items.map((it) => (
                          <li key={it.t} className={cx("border-t pt-5", col.dark ? "border-white/15" : "border-line-strong")}>
                            <h3 className="text-[19px] font-semibold">{it.t}</h3>
                            <p className={cx("mt-1.5 text-[15px] leading-relaxed", col.dark ? "text-white/65" : "text-graphite")}>{it.d}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Spot>
                </div>
              ) : (
                <div key="plus" className="m-scale flex items-center justify-center" style={idx(1)}>
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-ink bg-white font-serif text-[34px] italic text-ink ds-shadow lg:h-20 lg:w-20">&amp;</span>
                </div>
              )
            )}
          </InView>
          <InView className="mx-auto mt-10 max-w-2xl text-center">
            <p className="m-blur text-[16px] leading-relaxed text-graphite">Then feedback: your coach replies in writing, so the next week starts from where you actually are.</p>
          </InView>
          <InView aria-hidden className="mt-14 grid gap-4 sm:grid-cols-3" step={140}>
            {(["teamWorkshop", "whiteboardPair", "tableMeeting"] as PhotoKey[]).map((k, i) => (
              <div key={k} className={cx("m-clip group relative aspect-[4/3] overflow-hidden rounded-[20px]", i === 1 && "sm:translate-y-8")} style={{ ["--m-base" as string]: `${i * 140}ms` }}><Photo k={k} alt="" className="h-full w-full" sizes="(min-width: 640px) 33vw, 100vw" /></div>
            ))}
          </InView>
        </div>
      </section>

      {/* 6 — Continuous growth: six weeks as a rising sequence */}
      <section id="growth" aria-labelledby="growth-title" className="scroll-mt-24 overflow-hidden bg-paper py-24 sm:py-32">
        <div className="ds-container">
          <Heading n="05" kicker="Continuous growth" id="growth-title" title={<>From first step to <Em className="text-graphite">confident</Em></>} lead="Six weeks, each building on the last." />
          <InView as="ol" className="mt-16 grid grid-cols-2 items-end gap-3 sm:grid-cols-3 lg:grid-cols-6" step={110} base={200}>
            {PROGRAMME_WEEKS.map((w, i) => {
              const [wk, title] = w.split(" · ");
              return (
                <li key={w} className="m-up" style={idx(i)}>
                  <div className={cx("flex flex-col justify-between rounded-[20px] p-5 transition-transform duration-500 hover:-translate-y-2", i === PROGRAMME_WEEKS.length - 1 ? "bg-ink text-white" : i % 2 ? "bg-white" : "bg-mist")} style={{ minHeight: `${180 + i * 40}px` }}>
                    <span className={cx("text-[12px] font-semibold uppercase tracking-[0.18em]", i === PROGRAMME_WEEKS.length - 1 ? "text-white/60" : "text-graphite")}>{wk}</span>
                    <span className="font-display text-[20px] font-semibold leading-tight tracking-tight">{title}</span>
                  </div>
                </li>
              );
            })}
          </InView>
          <div aria-hidden className="mt-6 flex items-center justify-between text-[12px] font-semibold uppercase tracking-[0.2em] text-graphite">
            <span>Starting out</span>
            <span className="mx-6 h-px flex-1 bg-gradient-to-r from-line-strong to-ink" />
            <span className="text-ink">Confident</span>
          </div>
        </div>
      </section>

      {/* Learning activities: the tools you use every week */}
      <section id="activities" aria-labelledby="activities-title" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="ds-container">
          <Heading kicker="Learning activities" id="activities-title" title={<>The tools you use <Em className="text-graphite">every week</Em></>} />
          <InView as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" step={90}>
            {TOOLS.map((t, i) => (
              <li key={t.t} className="m-up group" style={idx(i)}>
                <div className="relative aspect-[16/10] overflow-hidden rounded-[20px]"><Photo k={t.k} className="h-full w-full" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" /></div>
                <div className="mt-5 flex items-baseline gap-3">
                  <span className="font-serif text-[20px] italic text-graphite">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-[22px] font-semibold tracking-tight text-ink">{t.t}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-graphite">{t.d}</p>
                  </div>
                </div>
              </li>
            ))}
          </InView>
        </div>
      </section>

      {/* Learning outcomes */}
      <section id="outcomes" aria-labelledby="outcomes-title" className="scroll-mt-24 overflow-hidden bg-ink py-24 text-white sm:py-32">
        <div className="ds-container grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Heading inverse kicker="Learning outcomes" id="outcomes-title" title={<>Six weeks <Em className="text-mist">from now</Em></>} lead="What you leave the programme with." />
            <InView as="ul" className="mt-10 divide-y divide-white/10 border-y border-white/10" step={80}>
              {OUTCOMES.map((o, i) => (
                <li key={o} className="m-right flex items-center gap-4 py-4 text-[17px]" style={idx(i)}>
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white text-ink"><svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>
                  {o}
                </li>
              ))}
            </InView>
          </div>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[26px] lg:col-span-5 lg:col-start-8">
            <Photo k="mentoring" className="h-full w-full" sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
        </div>
      </section>

      {/* 7 — Why this method works */}
      <section id="why" aria-labelledby="why-title" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="ds-container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading n="06" kicker="Why it works" id="why-title" title={<>What makes the <Em className="text-graphite">method</Em> work</>} />
            <InView className="mt-12 rounded-[24px] border border-dashed border-line-strong p-8">
              <p className="m-up text-[12px] font-semibold uppercase tracking-[0.2em] text-graphite">Good to know: what it is not</p>
              <ul className="mt-5 space-y-4">
                {NOT.map((n, i) => (
                  <li key={n} className="m-up flex gap-3 text-[15.5px] leading-relaxed text-ink" style={idx(i + 1)}>
                    <span aria-hidden className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-ink text-[12px]">×</span>
                    {n}
                  </li>
                ))}
              </ul>
            </InView>
          </div>
          <InView as="ul" className="grid gap-4 sm:grid-cols-2 lg:col-span-7" step={110}>
            {PRINCIPLES.map((p, i) => (
              <li key={p.t} className={cx("m-up", i % 2 === 1 && "sm:translate-y-12")} style={idx(i)}>
                <Spot tilt={4} className="group h-full rounded-[24px] border border-line bg-paper p-8 transition-colors duration-300 hover:border-ink">
                  <div className="relative z-[1]">
                    <span className="font-display text-[56px] font-bold leading-none text-ink/10 transition-colors duration-500 group-hover:text-ink">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-8 font-display text-[22px] font-semibold tracking-tight text-ink">{p.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-graphite">{p.d}</p>
                  </div>
                </Spot>
              </li>
            ))}
          </InView>
        </div>
      </section>

      <SectionNav items={[{ id: "philosophy", label: "Philosophy" }, { id: "framework", label: "Framework" }, { id: "journey", label: "Stages" }, { id: "practice", label: "Practice" }, { id: "growth", label: "Growth" }, { id: "activities", label: "Activities" }, { id: "outcomes", label: "Outcomes" }, { id: "why", label: "Why it works" }]} />

      {/* 8 — CTA */}
      <PageCta kicker="See whether it fits" title={<>Begin with the <Em className="text-mist">first move.</Em></>} text="Apply for the programme, or explore what it includes first." primary={["Apply", "/apply"]} secondary={["The programme", "/programme"]} />
    </>
  );
}
