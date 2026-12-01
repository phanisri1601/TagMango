"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { InView } from "./motion";
import { ArrowRight, ArrowUpRight, cx } from "./primitives";
import { categoryOf, type Course } from "@/lib/courses/catalog";
import { photo } from "@/lib/media";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** "6 weeks" becomes a large figure plus words; anything else is shown as words. */
function headline(c: Course) {
  const m = /^(\d+)\s*(.*)$/.exec(c.duration || "");
  return m ? { big: m[1], rest: `${m[2]} · ${c.format.toLowerCase()}` } : { big: "", rest: c.format };
}

/** Up to three short facts for the cards: the course's own outcomes, or what we know about it. */
function facts(c: Course) {
  if (c.outcomes?.length) return c.outcomes.slice(0, 3);
  return [c.format, c.level === "All levels" ? c.level : `${c.level} friendly`, c.free ? "Free to join" : categoryOf(c.category).title];
}

function Picture({ c, className, sizes }: { c: Course; className: string; sizes: string }) {
  // a creator's own cover can live behind our file API, so it is served as it is
  // eslint-disable-next-line @next/next/no-img-element
  if (c.imageUrl) return <img src={c.imageUrl} alt="" className={cx("absolute inset-0 h-full w-full", className)} />;
  return <Image src={photo(c.image).src} alt="" fill sizes={sizes} className={className} />;
}

/** Pill button whose label and arrow roll over on hover. */
function Cta({ c, open }: { c: Course; open: boolean }) {
  const label = c.free ? "Start free" : "View course";
  return (
    <Link href={c.href} aria-label={`${label}: ${c.title}`} className={cx("group/cta inline-flex h-14 shrink-0 items-center gap-2.5 rounded-full px-5 text-[16px] font-semibold transition-colors duration-500", open ? "bg-paper text-ink hover:bg-white" : "bg-ink text-white hover:bg-dark")}>
      <span aria-hidden className="relative block h-[1.25em] overflow-hidden leading-[1.25em]">
        <span className={cx("block transition-transform duration-500 group-hover/cta:-translate-y-full", EASE)}>{label}</span>
        <span className={cx("absolute inset-x-0 top-full block transition-transform duration-500 group-hover/cta:-translate-y-full", EASE)}>{label}</span>
      </span>
      <span aria-hidden className="relative block h-6 w-6 overflow-hidden">
        <ArrowUpRight className={cx("absolute inset-1 h-4 w-4 transition-transform duration-500 group-hover/cta:-translate-y-6 group-hover/cta:translate-x-6", EASE)} />
        <ArrowUpRight className={cx("absolute inset-1 h-4 w-4 -translate-x-6 translate-y-6 transition-transform duration-500 group-hover/cta:translate-x-0 group-hover/cta:translate-y-0", EASE)} />
      </span>
    </Link>
  );
}

/**
 * "What we offer / Courses": full-width rows. One row is open at a time, showing the picture, the length,
 * the description and three facts over a dark backdrop. Rows open on hover, tap or keyboard focus.
 */
export default function Offerings({ courses }: { courses: Course[] }) {
  const list = courses.filter((c) => !c.sample).slice(0, 5);
  const [active, setActive] = useState(0);
  const locked = useRef(0);
  // Only real pointer movement opens a row, and not while the last one is still moving,
  // so rows sliding under a resting mouse do not set each other off.
  const hover = (i: number, e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || i === active || Date.now() < locked.current) return;
    locked.current = Date.now() + 650;
    setActive(i);
  };
  if (!list.length) return null;

  return (
    <section id="courses" aria-labelledby="courses-title" className="bg-paper py-20 md:py-24">
      <InView className="ds-container text-center" threshold={0.2}>
        <h2 id="courses-title" className="m-up font-display text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[52px] lg:text-[64px]">What we offer / Courses</h2>
        <p className="m-up mx-auto mt-5 max-w-xl text-[17px] font-medium leading-relaxed text-graphite sm:text-[18px]" style={{ ["--i" as string]: 1 }}>Live cohorts, free classes and guides to help you see your pattern and change it.</p>
      </InView>

      <ul className="mt-14 border-b border-ink/30">
        {list.map((c, i) => {
          const open = i === active;
          const h = headline(c);
          return (
            <li key={c.slug} onPointerMove={(e) => hover(i, e)} onFocus={() => setActive(i)} className={cx("relative border-t border-ink/30 transition-colors duration-700", open ? "bg-ink text-white" : "text-ink")}>
              {/* backdrop: the course picture, blurred and darkened */}
              <div aria-hidden className={cx("pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700", open ? "opacity-100" : "opacity-0")}>
                <Picture c={c} sizes="100vw" className={cx("scale-125 object-cover blur-2xl brightness-[0.55] grayscale transition-transform duration-[2s]", EASE, open && "!scale-[1.45]")} />
                <span className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/75" />
              </div>

              {!open && <button type="button" onClick={() => setActive(i)} aria-expanded={false} aria-label={`Show ${c.title}`} className="absolute inset-0 z-[1] w-full cursor-pointer" />}

              <div className="ds-container relative grid gap-x-8 py-8 md:py-10 lg:grid-cols-[435px_1fr]">
                {/* left: number and picture */}
                <div className="flex items-start gap-6">
                  <span className="w-8 shrink-0 text-[20px] font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div className={cx("relative hidden flex-1 overflow-hidden rounded-[20px] transition-[height,opacity] duration-700 motion-reduce:transition-none lg:block", EASE, open ? "h-[500px] opacity-100" : "h-0 opacity-0")}>
                    <Picture c={c} sizes="390px" className={cx("object-cover object-top transition-transform duration-[1.4s]", EASE, open ? "scale-100" : "scale-125")} />
                  </div>
                </div>

                {/* right: title and button, then the details */}
                <div className={cx("mt-3 flex min-w-0 flex-col justify-between lg:mt-0", open ? "lg:min-h-[500px]" : "lg:min-h-[118px]")}>
                  <div className="flex flex-wrap items-center justify-between gap-5">
                    <div className="min-w-0">
                      <p className={cx("text-[16px] font-medium transition-colors duration-500", open ? "text-white/80" : "text-graphite")}>{categoryOf(c.category).title}</p>
                      <h3 className="mt-3 font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[40px] xl:text-[48px]">{c.title}</h3>
                    </div>
                    <div className="relative z-[2]"><Cta c={c} open={open} /></div>
                  </div>

                  <div inert={!open} className={cx("grid transition-[grid-template-rows,opacity] duration-700 motion-reduce:transition-none", EASE, open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <div className="min-h-0 overflow-hidden">
                      <div className={cx("pt-8 transition-transform delay-100 duration-700", EASE, open ? "translate-y-0" : "translate-y-8")}>
                        <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-[20px] lg:hidden"><Picture c={c} sizes="100vw" className="object-cover object-top" /></div>
                        <p className="text-[24px] font-bold leading-tight sm:text-[32px]">{h.big && <span className="mr-2 text-[40px] sm:text-[48px]">{h.big}</span>}{h.rest}</p>
                        <p className="mt-4 max-w-[720px] text-[16px] font-medium leading-relaxed text-white/85 sm:text-[18px]">{c.desc}</p>
                        <ul className="mt-6 grid gap-4 sm:grid-cols-3 sm:gap-5">
                          {facts(c).map((f, k) => (
                            <li key={f} className={cx("flex min-h-[72px] items-center rounded-[24px] bg-paper p-5 sm:min-h-[112px] sm:p-6 text-[19px] font-medium leading-snug text-ink transition-all duration-700 xl:text-[22px]", EASE, open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")} style={{ transitionDelay: open ? `${200 + k * 90}ms` : "0ms" }}>{f}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="ds-container mt-12 text-center">
        <Link href="/courses" className="inline-flex items-center gap-2 rounded-full border border-ink px-7 py-3.5 text-[15px] font-semibold text-ink transition hover:bg-ink hover:text-white">Explore all courses <ArrowRight className="h-4 w-4" /></Link>
      </div>
    </section>
  );
}
