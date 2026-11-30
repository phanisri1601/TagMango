"use client";
import { useRef, useState } from "react";
import { cx } from "@/components/home/primitives";

type Stage = { n: string; t: string; d: string; activities: string[]; outcome: string };

/** Interactive learning journey: pick a stage to reveal its description, key activities and expected outcome. */
export default function MethodExplorer({ stages }: { stages: Stage[] }) {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = stages[i];
  const go = (n: number) => {
    const next = (n + stages.length) % stages.length;
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div role="tablist" aria-label="Method stages" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
        {stages.map((st, n) => {
          const on = n === i;
          return (
            <button
              key={st.t}
              ref={(el) => { tabs.current[n] = el; }}
              type="button"
              role="tab"
              id={`stage-tab-${n}`}
              aria-selected={on}
              aria-controls="stage-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setI(n)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); go(n + 1); }
                if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); go(n - 1); }
              }}
              className={cx(
                "group relative flex shrink-0 items-center gap-4 overflow-hidden rounded-2xl border px-5 py-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                on ? "border-white bg-white text-ink" : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
              )}
            >
              <span className={cx("font-serif text-[26px] italic leading-none", on ? "text-ink/40" : "text-white/30")}>{st.n}</span>
              <span className="text-[17px] font-semibold">{st.t}</span>
              <span aria-hidden className={cx("ml-auto hidden h-2 w-2 rounded-full lg:block", on ? "bg-ink" : n < i ? "bg-white/60" : "bg-white/15")} />
            </button>
          );
        })}
      </div>

      <div id="stage-panel" role="tabpanel" aria-labelledby={`stage-tab-${i}`} className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-8 sm:p-12 lg:col-span-8">
        <span aria-hidden key={`n${i}`} className="animate-soft-fade pointer-events-none absolute -right-4 -top-10 font-serif text-[220px] italic leading-none text-white/[0.06]">{s.n}</span>
        <div key={i} className="relative">
          <p className="jr-in text-[12px] font-semibold uppercase tracking-[0.2em] text-white/50">Stage {s.n} of {String(stages.length).padStart(2, "0")}</p>
          <h3 className="jr-in mt-4 font-display text-[44px] font-bold leading-none tracking-[-0.04em] text-white sm:text-[64px]" style={{ ["--jr-d" as string]: "0.06s" }}>{s.t}</h3>
          <p className="jr-in mt-5 max-w-xl text-[17px] leading-relaxed text-white/70" style={{ ["--jr-d" as string]: "0.12s" }}>{s.d}</p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <p className="jr-in text-[12px] font-semibold uppercase tracking-[0.18em] text-white/45" style={{ ["--jr-d" as string]: "0.18s" }}>Key activities</p>
              <ul className="mt-4 space-y-3">
                {s.activities.map((a, k) => (
                  <li key={a} className="jr-in flex items-start gap-3 text-[15.5px] text-white/85" style={{ ["--jr-d" as string]: `${0.22 + k * 0.07}s` }}>
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-ink">
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div className="jr-in rounded-2xl bg-white p-6 text-ink" style={{ ["--jr-d" as string]: "0.3s" }}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">Expected outcome</p>
              <p className="mt-3 font-serif text-[24px] font-medium leading-snug">{s.outcome}</p>
            </div>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <div aria-hidden className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-white transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]" style={{ width: `${((i + 1) / stages.length) * 100}%` }} />
            </div>
            <button type="button" onClick={() => setI((i - 1 + stages.length) % stages.length)} aria-label="Previous stage" className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-ink">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="m15 6-6 6 6 6" /></svg>
            </button>
            <button type="button" onClick={() => setI((i + 1) % stages.length)} aria-label="Next stage" className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition hover:scale-105">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="m9 6 6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
