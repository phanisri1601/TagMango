"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { InView } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { ArrowUpRight, cx } from "@/components/home/primitives";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const Eyebrow = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p className={cx("flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em]", light ? "text-white/60" : "text-graphite")}><span aria-hidden className={cx("h-px w-10", light ? "bg-white/60" : "bg-ink")} />{children}</p>
);

const PATTERNS = [
  { t: "The Why-Bother Wall", d: "You get things done, but the enthusiasm has faded." },
  { t: "The Quiet Ceiling", d: "You have stopped asking what comes next." },
  { t: "The Yes Reflex", d: "You agree before considering the cost." },
  { t: "The Rehearsal", d: "You keep preparing for a conversation you never have." },
];

/** Sticky heading on the left, an index of patterns on the right. A row opens on hover, focus or tap. */
export function SoundFamiliar() {
  const [on, setOn] = useState(0);
  return (
    <section aria-labelledby="patterns-title" className="bg-paper py-20 sm:py-28">
      <div className="ds-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <InView className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start" threshold={0.2}>
          <div className="m-up"><Eyebrow>Sound familiar?</Eyebrow></div>
          <h2 id="patterns-title" className="m-up mt-5 font-display text-ink text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]" style={idx(1)}>What keeps showing up <em className="font-display font-semibold italic text-graphite">in your life?</em></h2>
          <p className="m-up mt-6 max-w-md text-[18px] leading-relaxed text-graphite" style={idx(2)}>None of this is a character flaw. It is a response that keeps repeating, and you can learn to notice it.</p>
          <div className="m-up mt-8" style={idx(3)}><Link href="/pattern-check" className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-black">Find your pattern <ArrowUpRight className="h-4 w-4" /></Link></div>
        </InView>

        <InView as="ul" step={90} className="lg:col-span-7" threshold={0.1}>
          {PATTERNS.map((p, i) => {
            const open = i === on;
            return (
              <li key={p.t} className="m-up border-t border-ink/20 last:border-b" style={idx(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}>
                <button type="button" aria-expanded={open} onClick={() => setOn(i)} onFocus={() => setOn(i)} className="flex w-full items-center gap-5 py-6 text-left sm:gap-8 sm:py-7">
                  <span className={cx("w-8 shrink-0 font-display text-[18px] font-semibold tabular-nums transition-colors duration-500 [font-variant-numeric:lining-nums]", open ? "text-ink" : "text-graphite/60")}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={cx("min-w-0 flex-1 font-display text-[clamp(26px,3vw,38px)] font-semibold leading-tight tracking-[-0.015em] transition-all duration-500", EASE, open ? "translate-x-1 text-ink" : "text-graphite")}>{p.t}</span>
                  <span aria-hidden className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500", open ? "rotate-45 border-ink bg-ink text-white" : "border-ink/25 text-ink")}><ArrowUpRight className="h-4 w-4" /></span>
                </button>
                <div className={cx("grid transition-[grid-template-rows,opacity] duration-700", EASE, open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="min-h-0 overflow-hidden"><p className="max-w-lg pb-7 pl-[52px] text-[17px] leading-relaxed text-graphite sm:pl-[68px]">{p.d}</p></div>
                </div>
              </li>
            );
          })}
        </InView>
      </div>
    </section>
  );
}

const STEPS = [
  { w: "Spot it.", d: "Patterns hide in plain sight, usually inside a sentence that starts with “I always” or “I just”. I help you find the moment yours switches on.", tags: ["The meeting", "The email", "The family WhatsApp group"] },
  { w: "Call it what it is.", d: "A pattern with a name loses some of its grip. Not a diagnosis. A plain, slightly unflattering, accurate name you'll recognise next time.", tags: ["Plain", "Accurate", "No blame"] },
  { w: "Change what happens next.", d: "Not your personality. Just the next move. One small response, practised weekly in real situations until it's the new default.", tags: ["One small response", "Practised weekly", "Checked after six weeks"] },
];

/** A dark panel: three steps on the left, the active step explained on the right. Cycles by itself until you touch it. */
export function MethodSteps({ onMethodPage = false }: { onMethodPage?: boolean }) {
  const [on, setOn] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setOn((v) => (v + 1) % STEPS.length), 5200);
    return () => clearInterval(t);
  }, [held]);
  const s = STEPS[on];
  return (
    <section aria-labelledby="method3-title" className="bg-white py-20 sm:py-28">
      <div className="ds-container">
        <InView className="flex flex-wrap items-end justify-between gap-6" threshold={0.2}>
          <div>
            <div className="m-up"><Eyebrow>How change happens</Eyebrow></div>
            <h2 id="method3-title" className="m-up mt-5 max-w-3xl font-display text-ink text-[clamp(26px,3vw,40px)] font-semibold leading-[1.15] tracking-[-0.02em]" style={idx(1)}>Notice the moment. Name the pattern. <em className="font-display font-semibold italic text-graphite">Choose your next move.</em></h2>
            <p className="m-up mt-4 max-w-2xl text-[17px] leading-relaxed text-graphite" style={idx(2)}>I help you identify the response that keeps repeating, understand what drives it and practise an alternative in everyday situations.</p>
          </div>
          {!onMethodPage && <Link href="/method" className="m-up inline-flex items-center gap-2 rounded-full border border-ink px-7 py-3.5 text-[15px] font-semibold text-ink transition hover:bg-ink hover:text-white" style={idx(2)}>Explore my method <ArrowUpRight className="h-4 w-4" /></Link>}
        </InView>

        <InView className="m-up on-dark mt-12 grid overflow-hidden rounded-[32px] bg-ink text-white lg:grid-cols-[1fr_1fr]" threshold={0.15}>
          <div onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} className="relative border-b border-white/10 p-6 sm:p-10 lg:border-b-0 lg:border-r">
            <ol>
              {STEPS.map((x, i) => (
                <li key={x.w}>
                  <button type="button" onClick={() => setOn(i)} aria-current={i === on} className="group relative block w-full py-5 text-left sm:py-6">
                    <span className="flex items-baseline gap-4 sm:gap-6">
                      <span className={cx("font-display text-[18px] font-semibold [font-variant-numeric:lining-nums] transition-colors duration-500", i === on ? "text-white" : "text-white/35")}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={cx("font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.1] tracking-[-0.015em] transition-all duration-500", EASE, i === on ? "translate-x-1 text-white" : "text-white/35 group-hover:text-white/70")}>{x.w}</span>
                    </span>
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-white/15"><span key={on === i ? `a${held}` : "i"} className={cx("block h-px origin-left bg-white", i === on ? "scale-x-100" : "scale-x-0")} style={i === on && !held ? { animation: "fc-bar 5.2s linear both" } : undefined} /></span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative flex min-h-[280px] flex-col justify-center p-6 sm:p-10" aria-live="polite">
            <span aria-hidden className="pointer-events-none absolute right-6 top-2 select-none font-display text-[180px] font-semibold italic leading-none text-white/[0.06] [font-variant-numeric:lining-nums]">{on + 1}</span>
            <p key={on} className="relative max-w-md text-[19px] leading-relaxed text-white/85 animate-soft-fade">{s.d}</p>
            <ul key={`t${on}`} className="relative mt-8 flex flex-wrap gap-2.5">
              {s.tags.map((t, i) => <li key={t} className="animate-rise rounded-full border border-white/25 px-4 py-2 text-[14px] text-white/90" style={{ ["--delay" as string]: `${i * 0.08}s` }}>{t}</li>)}
            </ul>
          </div>
        </InView>
      </div>
    </section>
  );
}
