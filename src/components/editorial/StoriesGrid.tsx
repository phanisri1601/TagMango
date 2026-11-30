"use client";
import { useState } from "react";
import { cx } from "@/components/home/primitives";
import { InView } from "@/components/home/motion";

export type Story = { id: string; name: string; answers: string[]; voiceUrl?: string };

const QUESTIONS = ["Before", "What changed", "Their advice"];
const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
const PAGE = 6;

/** Asymmetric editorial grid of learner stories, six at a time, with a load-more control. */
export default function StoriesGrid({ stories }: { stories: Story[] }) {
  const [shown, setShown] = useState(PAGE);
  const list = stories.slice(0, shown);
  // repeating 6-slot rhythm: wide dark, tall, two compact, wide outlined, compact
  const span = ["md:col-span-4 md:row-span-2", "md:col-span-2 md:row-span-2", "md:col-span-2", "md:col-span-2", "md:col-span-4", "md:col-span-2"];
  return (
    <>
      <InView as="ul" step={90} className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-6">
        {list.map((s, i) => {
          const v = i % 6;
          const dark = v === 0;
          const lead = s.answers[1] || s.answers[0] || "";
          return (
            <li key={s.id} className={cx("m-up", span[v])} style={{ ["--i" as string]: i % PAGE }}>
              <article
                className={cx(
                  "group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-7 transition-all duration-500 hover:-translate-y-1 sm:p-9",
                  dark ? "bg-ink text-white" : v === 4 ? "border border-ink bg-transparent" : v === 1 ? "bg-mist" : "border border-line bg-white hover:ds-shadow-lg"
                )}
              >
                <span aria-hidden className={cx("pointer-events-none absolute -right-2 -top-8 font-serif text-[180px] leading-none transition-transform duration-700 group-hover:-translate-y-2 group-hover:rotate-6", dark ? "text-white/10" : "text-ink/[0.06]")}>&ldquo;</span>
                <div className="relative">
                  <p className={cx("text-[11.5px] font-semibold uppercase tracking-[0.2em]", dark ? "text-white/50" : "text-graphite")}>{s.answers[1] ? QUESTIONS[1] : QUESTIONS[0]}</p>
                  <blockquote className={cx("mt-4 font-serif font-medium leading-[1.25]", dark || v === 1 ? "text-[26px] sm:text-[34px]" : "text-[22px] sm:text-[24px]", dark ? "text-white" : "text-ink", v >= 2 && "line-clamp-6")}>
                    {lead}
                  </blockquote>
                  {(dark || v === 1) && s.answers[2] && (
                    <p className={cx("mt-5 text-[15px] leading-relaxed", dark ? "text-white/60" : "text-graphite")}>
                      <span className="font-semibold">{QUESTIONS[2]}: </span>
                      {s.answers[2]}
                    </p>
                  )}
                </div>
                <footer className="relative mt-8 flex items-center gap-3">
                  <span className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-full text-[13px] font-semibold transition-transform duration-500 group-hover:scale-110", dark ? "bg-white text-ink" : "bg-ink text-white")}>{initials(s.name)}</span>
                  <span className={cx("text-[15px] font-semibold", dark ? "text-white" : "text-ink")}>{s.name}</span>
                  {s.voiceUrl && (
                    <a href={s.voiceUrl} target="_blank" rel="noopener noreferrer" className={cx("ml-auto rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors", dark ? "border-white/30 hover:bg-white hover:text-ink" : "border-line-strong hover:bg-ink hover:text-white")}>
                      Voice note
                    </a>
                  )}
                </footer>
              </article>
            </li>
          );
        })}
      </InView>
      {stories.length > shown && (
        <div className="mt-12 flex flex-col items-center gap-4">
          <p className="text-[14px] text-graphite">Showing {list.length} of {stories.length} stories</p>
          <div aria-hidden className="h-[3px] w-48 overflow-hidden rounded-full bg-line-strong"><div className="h-full bg-ink transition-[width] duration-700" style={{ width: `${(list.length / stories.length) * 100}%` }} /></div>
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="group inline-flex h-12 items-center gap-2 rounded-[10px] border border-line-strong bg-white px-6 text-[15px] font-semibold text-ink transition-all hover:border-ink hover:bg-ink hover:text-white">
            Load more stories
            <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M12 5v14M6 13l6 6 6-6" /></svg>
          </button>
        </div>
      )}
    </>
  );
}
