"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "./icon";
import { ArrowRight, ArrowUpRight, Em, TextLink, cx } from "./primitives";
import { CATEGORY_LIST, categoryOf, coursesIn, type Course } from "@/lib/courses/catalog";
import { photo } from "@/lib/media";

/** Cards in the stack; anything beyond is reached through the button under it. */
const STACK = 4;
/** Where the first card sticks (below the menu) and how much of each earlier card stays showing. */
const TOP = 92;
const STEP = 22;
const pad = (n: number) => String(n).padStart(2, "0");
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const TONES = [
  { card: "bg-ink text-white border-ink", soft: "text-white/70", rule: "border-white/15", label: "text-white/45", chip: "bg-paper text-ink", btn: "bg-paper text-ink hover:bg-white", knob: "bg-ink text-white" },
  { card: "bg-white text-ink border-ink/15", soft: "text-graphite", rule: "border-ink/15", label: "text-graphite", chip: "bg-ink text-white", btn: "bg-ink text-white hover:bg-dark", knob: "bg-white text-ink" },
  { card: "bg-mist text-ink border-ink/15", soft: "text-graphite", rule: "border-ink/20", label: "text-graphite", chip: "bg-ink text-white", btn: "bg-ink text-white hover:bg-dark", knob: "bg-white text-ink" },
];

function Cover({ c, className }: { c: Course; className: string }) {
  // a creator's own cover can live behind our file API, so it is served as it is
  // eslint-disable-next-line @next/next/no-img-element
  if (c.imageUrl) return <img src={c.imageUrl} alt="" loading="lazy" className={cx("absolute inset-0 h-full w-full object-cover", className)} />;
  return <Image src={photo(c.image).src} alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className={cx("object-cover", className)} />;
}

function StackCard({ c, n, total }: { c: Course; n: number; total: number }) {
  const t = TONES[(n - 1) % TONES.length];
  const cat = categoryOf(c.category);
  const flag = c.sample ? "Sample" : c.free ? "Free" : c.isNew ? "New" : "Programme";
  const cta = c.sample ? "View sample details" : c.free ? "Start free" : "View programme";
  return (
    <article className={cx("sc-card group relative grid origin-top overflow-hidden rounded-[28px] border shadow-[0_-18px_50px_-30px_rgba(20,20,19,0.5)] lg:h-[520px] lg:grid-cols-[1.05fr_1fr]", t.card)}>
      <div className="order-2 flex min-w-0 flex-col p-6 sm:p-9 lg:order-1 lg:p-11">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className={cx("rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]", t.chip)}>{flag}</span>
          <span className={cx("flex items-center gap-1.5 text-[13px]", t.soft)}><Icon name={cat.icon} className="h-4 w-4" />{cat.title}</span>
          <span className={cx("ml-auto font-serif text-[22px] font-medium italic leading-none", t.soft)}>{pad(n)}<span className="text-[15px]"> / {pad(total)}</span></span>
        </div>
        <h3 className="mt-5 font-display text-[28px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[36px] xl:text-[44px]">{c.title}</h3>
        <p className={cx("mt-3 line-clamp-3 max-w-[520px] text-[15px] leading-relaxed xl:text-[16.5px]", t.soft)}>{c.desc}</p>
        {c.outcomes && (
          <ul className="mt-5 hidden space-y-2 lg:block">
            {c.outcomes.slice(0, 3).map((o) => (
              <li key={o} className="flex items-start gap-2.5 text-[14.5px]">
                <svg viewBox="0 0 24 24" className="mt-1 h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                {o}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 lg:mt-auto">
          <dl className={cx("grid grid-cols-3 border-y py-3", t.rule)}>
            {[["Format", c.format], ["Length", c.duration || "Self-paced"], ["Level", c.level]].map(([k, v], i) => (
              <div key={k} className={cx("min-w-0 pr-2", i > 0 && cx("border-l pl-3 sm:pl-4", t.rule))}>
                <dt className={cx("text-[10.5px] font-semibold uppercase tracking-[0.16em]", t.label)}>{k}</dt>
                <dd className="mt-1 truncate text-[13.5px] font-semibold sm:text-[14.5px]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href={c.href} className={cx("group/cta inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-[14.5px] font-semibold transition-colors", t.btn)}>
              {cta}
              <span className={cx("grid h-9 w-9 place-items-center rounded-full transition-transform duration-500 group-hover/cta:rotate-45", t.knob)}><ArrowUpRight className="h-4 w-4" /></span>
            </Link>
            <span className={cx("text-[13px]", t.soft)}>{c.instructor ? `With ${c.instructor}` : "Instructor to be confirmed"}</span>
          </div>
        </div>
      </div>

      <div className="relative order-1 h-[clamp(150px,24svh,260px)] p-2.5 lg:order-2 lg:h-auto lg:p-3">
        <div className="relative h-full w-full overflow-hidden rounded-[20px] bg-dark">
          <Cover c={c} className="object-[50%_16%] grayscale-[0.7] transition-[filter,transform] duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:grayscale-0" />
        </div>
      </div>

      {/* darkens as later cards slide over */}
      <span aria-hidden className="sc-shade pointer-events-none absolute inset-0 bg-ink opacity-0" />
    </article>
  );
}

/** Cards stick under the menu one after another; the ones underneath shrink and dim as the next arrives. */
function Stack({ courses }: { courses: Course[] }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const items = [...el.children] as HTMLElement[];
      let depth = 0; // how many cards lie on top of this one, counting a part-way card as a fraction
      for (let i = items.length - 1; i >= 0; i--) {
        const next = items[i + 1];
        if (next) {
          const r = items[i].getBoundingClientRect();
          depth += Math.min(1, Math.max(0, (r.top + r.height - next.getBoundingClientRect().top) / Math.max(1, r.height - STEP)));
        }
        const card = items[i].firstElementChild as HTMLElement | null;
        if (!card) continue;
        card.style.transform = depth ? `scale(${(1 - depth * 0.035).toFixed(4)})` : "";
        const shade = card.querySelector<HTMLElement>(".sc-shade");
        if (shade) shade.style.opacity = Math.min(0.4, depth * 0.16).toFixed(3);
      }
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [courses]);

  return (
    <ol ref={list} className="mt-10 flex flex-col gap-8 lg:mt-14 lg:gap-[12vh]">
      {courses.map((c, i) => (
        <li key={c.slug} className="[@media(min-height:640px)]:sticky" style={{ top: TOP + i * STEP }}>
          <StackCard c={c} n={i + 1} total={courses.length} />
        </li>
      ))}
    </ol>
  );
}

/**
 * Homepage course discovery: full-width course cards that stack as you scroll. Featured / New / Free filters
 * sit above, the subject index below.
 */
export default function CourseDiscovery({ courses }: { courses: Course[] }) {
  const tabs = useMemo(() => {
    const t: { key: string; label: string; list: Course[] }[] = [
      { key: "featured", label: "Featured", list: [...courses.filter((c) => c.featured), ...courses.filter((c) => !c.featured)] },
      { key: "new", label: "New", list: courses.filter((c) => c.isNew) },
      { key: "free", label: "Free to start", list: courses.filter((c) => c.free) },
    ];
    return t.filter((x) => x.list.length);
  }, [courses]);
  const [tab, setTab] = useState(tabs[0]?.key);
  const list = (tabs.find((t) => t.key === tab) || tabs[0])?.list || [];
  const shown = list.slice(0, STACK);

  return (
    <section id="courses" aria-labelledby="courses-title" className="ds-section bg-paper">
      <div className="ds-container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-graphite"><span aria-hidden className="h-px w-10 bg-ink" />Programme discovery</p>
            <h2 id="courses-title" className="mt-5 font-display text-ink text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Start with a course built to <Em className="text-graphite">change how you work</Em></h2>
            <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-graphite">Expert-led programmes, live sessions and free ways in. Scroll to look through them.</p>
          </div>
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div role="tablist" aria-label="Programme lists" className="flex max-w-full gap-6 overflow-x-auto border-b border-line-strong">
              {tabs.map((t) => (
                <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)} className={cx("relative whitespace-nowrap pb-3 text-[15px] font-semibold transition-colors", tab === t.key ? "text-ink" : "text-graphite hover:text-ink")}>
                  {t.label}<sup className="ml-1 text-[11px] font-semibold">{pad(t.list.length)}</sup>
                  <span aria-hidden className={cx("absolute inset-x-0 -bottom-px h-[2px] origin-left bg-ink transition-transform duration-500", EASE, tab === t.key ? "scale-x-100" : "scale-x-0")} />
                </button>
              ))}
            </div>
            <TextLink href="/courses">Explore all courses</TextLink>
          </div>
        </div>

        <Stack key={tab} courses={shown} />
        {list.length > shown.length && (
          <div className="mt-10 flex justify-center">
            <Link href="/courses" className="inline-flex items-center gap-2 rounded-full border border-ink px-7 py-3.5 text-[15px] font-semibold text-ink transition hover:bg-ink hover:text-white">See all {list.length} courses <ArrowRight className="h-4 w-4" /></Link>
          </div>
        )}

        {/* subject index */}
        <div className="mt-16">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">Browse the index</p>
          <ul className="mt-4 grid border-t border-ink/25 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
            {CATEGORY_LIST.map((c) => {
              const n = coursesIn(c.key, courses).length;
              return (
                <li key={c.key} className="border-b border-ink/25">
                  <Link href={`/courses?category=${c.key}#all`} className="group flex items-center gap-3 py-4 text-ink">
                    <Icon name={c.icon} className="h-[18px] w-[18px] shrink-0" />
                    <span className="min-w-0 flex-1 truncate text-[14.5px] font-semibold transition-transform duration-300 group-hover:translate-x-1">{c.title}</span>
                    <span className="font-serif text-[17px] italic text-graphite">{pad(n)}</span>
                  </Link>
                </li>
              );
            })}
            <li className="border-b border-ink/25">
              <Link href="/courses" className="group flex items-center justify-between py-4 text-[14.5px] font-semibold text-ink">All courses<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
