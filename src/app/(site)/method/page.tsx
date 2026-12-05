import { cx } from "@/components/home/primitives";
import { InView } from "@/components/home/motion";
import { Display, Em, Kicker, ScrollCue } from "@/components/editorial/Editorial";
import { Band, Btn, Close, DirectAnswer, Lines, Points, Strip } from "@/components/site/pg";
import { MethodSteps } from "@/components/site/HomeInteractive";
import { SITE, meta } from "@/lib/site/facts";

export const metadata = meta(
  "Identity coaching for professionals: the method | Nitienaa Rao",
  "Spot it, call it, change it. A three-step identity coaching method for senior professionals who already know better.",
  "/method"
);

const STEPS = [
  { n: "01", t: "Spot it", d: "Patterns hide in plain sight, usually inside a sentence that starts with “I always” or “I just”. I help you find the moment yours switches on: the meeting, the email, the family WhatsApp group." },
  { n: "02", t: "Call it what it is", d: "A pattern with a name loses some of its grip. Not a diagnosis. A plain, slightly unflattering, accurate name you'll recognise next time." },
  { n: "03", t: "Change what happens next", d: "Not your personality. Just the next move. One small response, practised weekly in real situations until it's the new default." },
];

export default function Method() {
  return (
    <>
      {/* Hero: the three steps as a staircase */}
      <section aria-labelledby="method-title" className="relative overflow-hidden bg-paper">
        <div className="ds-container grid gap-14 pb-20 pt-14 lg:min-h-[calc(100vh-var(--header-h))] lg:grid-cols-2 lg:items-center">
          <InView threshold={0}>
            <Kicker n="—" className="m-up">The method</Kicker>
            <Display id="method-title" className="mt-7 text-ink text-[clamp(30px,3.5vw,46px)] font-semibold leading-[1.12] tracking-[-0.025em]">
              The moment before your usual response <Em className="text-graphite">is where the work begins.</Em>
            </Display>
            <p className="m-blur mt-8 max-w-[480px] text-[18px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "600ms" }}>
              First, I help you notice when a pattern appears. Next, we name it without judgement and explore what it does for you. Finally, we practise a different response in the situations that matter.
            </p>
            <div className="m-up mt-9 flex flex-wrap gap-3" style={{ ["--m-base" as string]: "750ms" }}><Btn href="/the-human-os">Explore {SITE.programme}</Btn><Btn href="/pattern-check" variant="outline">Try The Pattern Check</Btn></div>
            <div className="m-up mt-10" style={{ ["--m-base" as string]: "850ms" }}><ScrollCue /></div>
          </InView>

          <InView aria-hidden className="relative h-[340px] sm:h-[420px]" threshold={0} base={300}>
            <div className="absolute inset-0 flex items-end gap-3 sm:gap-4">
              {STEPS.map((s, i) => (
                <div key={s.n} className="flex h-full flex-1 flex-col justify-end">
                  <div className="m-grow-y relative flex flex-col justify-between overflow-hidden rounded-t-[18px] p-4 sm:p-5" style={{ height: `${38 + i * 25}%`, background: i === 2 ? "var(--color-ink)" : i === 1 ? "var(--color-mist)" : "#fff", ["--i" as string]: i } as React.CSSProperties}>
                    <span className={cx("font-serif text-[26px] italic sm:text-[34px]", i === 2 ? "text-white/50" : "text-ink/30")}>{s.n}</span>
                    <span className={cx("text-[12px] font-semibold uppercase tracking-[0.14em] sm:text-[13px]", i === 2 ? "text-white" : "text-ink")}>{s.t}</span>
                  </div>
                </div>
              ))}
            </div>
            <span className="m-line absolute inset-x-0 bottom-0 h-px bg-ink" />
          </InView>
        </div>
      </section>

      <DirectAnswer>My identity coaching method is a three-step way to work on one behaviour pattern at a time. First you spot the moment the pattern runs. Then we give it a plain name, without blame. Then you change one small thing about what happens next, practise it weekly, and check whether it held.</DirectAnswer>

      <Band label="Who it's for" title="Identity coaching for professionals who already know better">
        <p className="mt-6 max-w-2xl text-[18px] leading-relaxed text-graphite">You can explain your plateau perfectly well. Explaining it was never the problem. The work is in the moment before you do it again.</p>
      </Band>

      <MethodSteps onMethodPage />

      <Band label="The three steps" title="In a little more detail" tone="paper"><Points items={STEPS.map((s) => ({ t: `${s.t}.`, d: s.d }))} /></Band>

      <Strip words={["Spot it", "Call it", "Change it"]} />

      <Band label="Be clear" title="What it isn't" tone="white">
        <Lines items={["Not therapy. If you need clinical care, I'll tell you.", "Not a personality test that hands you four letters and a coffee mug.", "Not a motivational weekend. The point is what you practise afterwards."]} />
      </Band>

      <Close title="Six weeks to see it, name it and practise something different." primary={[`Explore ${SITE.programme}`, "/the-human-os"]} secondary={["Try The Pattern Check", "/pattern-check"]} />
    </>
  );
}
