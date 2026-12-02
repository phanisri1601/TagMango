"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import Reveal from "../Reveal";
import { DEFAULT_PATTERNS, DEFAULT_RULES } from "@/lib/growth/model";
import { accent, eyebrow } from "./type";

const SHADES = ["#f4f2ed", "#cfcbc2", "#a29e95", "#77746d"];

/** A short, live version of the Pattern Check: tick what sounds true and the rings fill. */
export default function Mirror() {
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const [tab, setTab] = useState(0);
  const rows = useMemo(() => DEFAULT_PATTERNS.map((p) => {
    const max = p.bullets.reduce((a, b) => a + b.score, 0);
    const got = p.bullets.filter((b) => picked[b.id]).reduce((a, b) => a + b.score, 0);
    return { id: p.id, name: p.name, blurb: p.blurb, pct: Math.round((got / max) * 100), n: p.bullets.filter((b) => picked[b.id]).length };
  }), [picked]);
  const any = Object.values(picked).some(Boolean);
  const top = [...rows].sort((a, b) => b.pct - a.pct)[0];
  const strong = top && top.pct >= DEFAULT_RULES.present ? top : null;
  const p = DEFAULT_PATTERNS[tab];

  return (
    <section id="pattern-check" className="scroll-mt-20 bg-[#f4f2ed] px-4 py-20 md:py-28">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <p className={`text-[#5c5a55] ${eyebrow}`}>The Pattern Check</p>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Which one sounds <span className={accent}>like you?</span></h2>
          <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#5c5a55]">Tick the statements that feel true. Watch which pattern is running the loudest.</p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="min-w-0">
            <div className="flex h-full flex-col rounded-[28px] border border-[#141413]/10 bg-white p-4 sm:p-7">
              <div role="tablist" className="flex gap-2 overflow-x-auto pb-1">
                {rows.map((r, i) => (
                  <button key={r.id} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className={`shrink-0 rounded-full border px-4 py-2 text-[13px] font-medium transition ${tab === i ? "border-[#141413] bg-[#141413] text-white" : "border-[#141413]/15 hover:border-[#141413]"}`}>
                    {r.name.replace(/^The /, "")}{r.n > 0 && <span className={`ml-2 rounded-full px-1.5 text-[11px] ${tab === i ? "bg-white text-[#141413]" : "bg-[#141413] text-white"}`}>{r.n}</span>}
                  </button>
                ))}
              </div>
              <div key={p.id} className="mt-6 flex-1">
                <p className={`animate-soft-fade text-[24px] leading-snug ${accent}`}>{p.blurb}</p>
                <div className="mt-5 space-y-2.5">
                  {p.bullets.map((b, i) => {
                    const on = !!picked[b.id];
                    return (
                      <button key={b.id} type="button" aria-pressed={on} onClick={() => setPicked((s) => ({ ...s, [b.id]: !s[b.id] }))} style={{ ["--delay" as string]: `${i * 0.06}s` }} className={`animate-rise flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left text-[15px] transition-colors duration-300 ${on ? "border-[#141413] bg-[#141413] text-white" : "border-[#141413]/10 bg-[#f4f2ed] hover:border-[#141413]/50"}`}>
                        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[12px] transition ${on ? "scale-110 border-white bg-white text-[#141413]" : "border-[#141413]/30 text-transparent"}`}>✓</span>
                        {b.text}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between text-[14px]">
                <button type="button" onClick={() => setPicked({})} className="text-[#5c5a55] underline underline-offset-4 disabled:opacity-40" disabled={!any}>Start again</button>
                <button type="button" onClick={() => setTab((tab + 1) % DEFAULT_PATTERNS.length)} className="rounded-full border border-[#141413] px-5 py-2 font-semibold transition hover:bg-[#141413] hover:text-white">Next pattern →</button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="min-w-0">
            <div className="on-dark flex h-full flex-col items-center rounded-[28px] bg-[#141413] p-6 text-white sm:p-8">
              <div className="relative aspect-square w-full max-w-[300px]">
                <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" aria-hidden>
                  {rows.map((r, i) => {
                    const radius = 90 - i * 17, c = 2 * Math.PI * radius;
                    return (
                      <g key={r.id}>
                        <circle cx="100" cy="100" r={radius} fill="none" stroke="#fff" strokeOpacity="0.08" strokeWidth="10" />
                        <circle cx="100" cy="100" r={radius} fill="none" stroke={SHADES[i]} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - r.pct / 100)} opacity={r.pct ? 1 : 0} className="transition-all duration-700 [transition-timing-function:var(--ease-out-expo)]" />
                      </g>
                    );
                  })}
                </svg>
                <div className="absolute inset-0 grid place-items-center"><span className="font-display text-[34px] font-bold tabular-nums">{any ? `${top.pct}%` : "?"}</span></div>
              </div>
              <ul className="mt-6 grid w-full grid-cols-2 gap-x-4 gap-y-2 text-[12.5px] text-white/75">
                {rows.map((r, i) => <li key={r.id} className="flex items-center gap-2"><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: SHADES[i] }} /><span className="truncate">{r.name.replace(/^The /, "")}</span><b className="ml-auto tabular-nums text-white">{r.pct}%</b></li>)}
              </ul>
              <p aria-live="polite" className={`mt-6 min-h-[64px] text-center text-[24px] leading-snug ${accent}`}>{!any ? "Your pattern shows up here." : strong ? `${strong.name} is running strongly.` : "Keep ticking. No pattern is running strongly yet."}</p>
              <Link href="/pattern-check" className="mt-4 w-full rounded-full bg-[#f4f2ed] py-3.5 text-center text-[15px] font-semibold text-[#141413] transition hover:bg-white">Take the full free check</Link>
              <p className="mt-3 text-center text-[12px] text-white/45">This preview is not saved. It is a coaching reflection, not a diagnosis.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
