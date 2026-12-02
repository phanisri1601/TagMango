"use client";
import Link from "next/link";
import Reveal from "../Reveal";
import { useScrollProgress } from "./motion";
import { accent, eyebrow } from "./type";

const WEEKS = [
  ["See the pattern", "Name yours, and see how strongly it runs."],
  ["Trace where it starts", "Find the moment it switches on."],
  ["What it protects", "Understand what the pattern is guarding."],
  ["The pause", "Build the gap between trigger and response."],
  ["Practise with others", "Try the new response where it counts."],
  ["Hold the change", "Retest, certificate, and the next step."],
];

/** The six-week path: a line fills as you read, and each week lights up when you reach it. */
export default function SixWeeks() {
  const [ref, p] = useScrollProgress<HTMLOListElement>();
  return (
    <section id="programme" className="on-dark relative overflow-hidden bg-[#141413] px-4 py-20 text-white md:py-28">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[#5c5a55] opacity-20 blur-[150px]" />
      <div className="relative mx-auto max-w-[1080px]">
        <Reveal className="text-center">
          <p className={`text-white/55 ${eyebrow}`}>THE HUMAN OS™</p>
          <h2 className="mt-4 font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Six weeks, <span className={accent}>one new way to respond.</span></h2>
        </Reveal>
        <ol ref={ref} className="relative mt-16">
          <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-white/12 md:left-1/2" />
          <span aria-hidden className="absolute left-[19px] top-0 w-px bg-[#f4f2ed] md:left-1/2" style={{ height: `${p * 100}%` }} />
          {WEEKS.map(([t, d], i) => {
            const lit = p >= (i + 0.35) / WEEKS.length;
            const right = i % 2 === 1;
            return (
              <li key={t} className="relative grid pb-10 pl-14 last:pb-0 md:grid-cols-2 md:pb-4 md:pl-0">
                <span aria-hidden className={`absolute left-0 top-4 grid h-10 w-10 place-items-center rounded-full border text-[14px] font-semibold transition-all duration-500 md:left-1/2 md:-translate-x-1/2 ${lit ? "scale-110 border-[#f4f2ed] bg-[#f4f2ed] text-[#141413] shadow-[0_0_30px_4px_rgba(244,242,237,0.25)]" : "border-white/25 bg-[#141413] text-white/50"}`}>{i + 1}</span>
                <div className={`transition-all duration-700 [transition-timing-function:var(--ease-out-expo)] ${right ? "md:col-start-2 md:pl-14" : "md:pr-14 md:text-right"} ${lit ? "translate-x-0 opacity-100" : `opacity-35 ${right ? "md:translate-x-6" : "md:-translate-x-6"}`}`}>
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-6 transition-colors hover:bg-white/[0.08]">
                    <p className="text-[12px] uppercase tracking-[0.2em] text-white/45">Week {i + 1}</p>
                    <h3 className="mt-2 font-display text-[22px] font-bold md:text-[26px]">{t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/65">{d}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <Reveal className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/programme" className="rounded-full bg-[#f4f2ed] px-8 py-4 text-center text-[15px] font-semibold text-[#141413] transition hover:bg-white">See the programme</Link>
          <Link href="/apply" className="rounded-full border border-white/20 px-8 py-4 text-center text-[15px] font-semibold transition hover:border-white">Apply</Link>
        </Reveal>
      </div>
    </section>
  );
}
