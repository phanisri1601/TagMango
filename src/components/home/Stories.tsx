"use client";
import { useState } from "react";
import { Button, ChevronLeft, ChevronRight, Em, Quote, SectionHeader, cx } from "./primitives";
import { InView } from "./motion";
import { idx } from "./stagger";
import type { HomeStory } from "@/lib/home/data";

const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

function Stars({ n }: { n: number }) {
  return (
    <p className="flex gap-0.5" aria-label={`Rated ${n} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={cx("h-4 w-4", i < n ? "text-ink" : "text-mist")} fill="currentColor" aria-hidden><path d="m10 1.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" /></svg>
      ))}
    </p>
  );
}

/** Learner stories: only approved, named testimonials with permission. With none yet, an honest editorial empty state. */
export default function Stories({ stories }: { stories: HomeStory[] }) {
  const [i, setI] = useState(0);
  const has = stories.length > 0;
  const s = stories[i];

  return (
    <section aria-labelledby="stories-title" className="ds-section bg-paper">
      <div className="ds-container">
        <SectionHeader
          id="stories-title"
          eyebrow="Learner success stories"
          title={<>Real learners. <Em className="text-graphite">Real</Em> change.</>}
          description="Every story here comes from a named learner who gave permission, and is approved before it appears."
          action={has && stories.length > 1 ? (
            <div className="flex gap-3">
              <button type="button" aria-label="Previous story" onClick={() => setI((i - 1 + stories.length) % stories.length)} className="grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-white text-ink transition hover:border-ink hover:bg-ink hover:text-white"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" aria-label="Next story" onClick={() => setI((i + 1) % stories.length)} className="grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-white text-ink transition hover:border-ink hover:bg-ink hover:text-white"><ChevronRight className="h-5 w-5" /></button>
            </div>
          ) : undefined}
        />

        {has ? (
          <InView className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12">
            <figure key={s.id} aria-live="polite" className="m-left animate-soft-fade relative overflow-hidden rounded-[24px] bg-ink p-8 text-white sm:p-12 lg:col-span-8">
              <Quote className="h-10 w-10 text-white/25" />
              <blockquote className="mt-6 font-serif text-[26px] font-medium leading-[1.3] sm:text-[32px]">{s.text}</blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                {s.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.photo} alt="" className="h-14 w-14 rounded-full object-cover" />
                ) : (
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-white/10 font-semibold">{initials(s.name)}</span>
                )}
                <span>
                  <span className="block text-[16px] font-semibold">{s.name}</span>
                  {s.role && <span className="block text-[14px] text-white/60">{s.role}</span>}
                </span>
                {s.rating ? <span className="ml-auto [&_svg]:text-white [&_.text-mist]:text-white/20"><Stars n={s.rating} /></span> : null}
              </figcaption>
            </figure>
            <ul className="m-right grid gap-3 lg:col-span-4" aria-label="All stories">
              {stories.map((t, n) => (
                <li key={t.id}>
                  <button type="button" onClick={() => setI(n)} aria-current={n === i} className={cx("flex w-full items-center gap-3 rounded-2xl border p-4 text-left transition", n === i ? "border-ink bg-white" : "border-line bg-white/60 hover:border-line-strong hover:bg-white")}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mist text-[13px] font-semibold text-ink">{initials(t.name)}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-[14.5px] font-semibold text-ink">{t.name}</span>
                      <span className="block truncate text-[13px] text-graphite">{t.text}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </InView>
        ) : (
          <InView step={120} className="mt-12 grid overflow-hidden rounded-[24px] border border-line bg-white lg:mt-16 lg:grid-cols-12">
            <div className="m-left relative overflow-hidden bg-ink p-8 text-white sm:p-12 lg:col-span-7">
              <span aria-hidden className="m-spin-slow pointer-events-none absolute -bottom-40 -right-40 h-[360px] w-[360px] rounded-full border border-dashed border-white/15" />
              <span className="m-float inline-block"><Quote className="h-10 w-10 text-white/25" /></span>
              <p className="relative mt-6 font-serif text-[28px] font-medium leading-[1.25] sm:text-[36px]">
                The first stories from our learners will appear here, in their own words.
              </p>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/60">
                We do not publish made-up quotes, anonymous numbers or ratings we cannot stand behind.
              </p>
            </div>
            <div className="m-right flex flex-col justify-center gap-6 p-8 sm:p-12 lg:col-span-5" style={{ ["--m-base" as string]: "150ms" }}>
              <ul className="space-y-4 text-[15px] text-graphite">
                {["Asked after the programme, in writing", "Shared only with the learner's permission", "Named, and approved before it appears"].map((t, n) => (
                  <li key={t} className="m-up flex items-start gap-3" style={{ ...idx(n), ["--m-base" as string]: "500ms" }}>
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink text-white"><svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <Button href="/stories" variant="secondary" arrow>Read learner stories</Button>
              </div>
            </div>
          </InView>
        )}
      </div>
    </section>
  );
}
