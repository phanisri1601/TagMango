"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { InView } from "./motion";
import { ArrowUpRight, cx } from "./primitives";
import { PATHS } from "@/lib/home/content";
import { photo } from "@/lib/media";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
// the path people can join today comes first, so it is the one open when the section appears
const LIST = [...PATHS].sort((a, b) => Number(b.status === "open") - Number(a.status === "open"));

/** Pill button whose label and arrow roll over on hover. */
function Cta({ href, label, title, open }: { href: string; label: string; title: string; open: boolean }) {
  return (
    <Link href={href} aria-label={`${label}: ${title}`} className={cx("group/cta inline-flex h-14 shrink-0 items-center gap-2.5 rounded-full px-5 text-[16px] font-semibold transition-colors duration-500", open ? "bg-paper text-ink hover:bg-white" : "bg-ink text-white hover:bg-dark")}>
      <span aria-hidden className="relative block h-[1.25em] overflow-hidden whitespace-nowrap leading-[1.25em]">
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
 * Learning paths as full-width numbered rows. One row is open at a time, showing the picture, what the path
 * covers and its skills over a dark backdrop. Rows open on hover, tap or keyboard focus.
 */
export default function Paths() {
  const [active, setActive] = useState(0);
  const locked = useRef(0);
  // Only real pointer movement opens a row, and not while the last one is still moving,
  // so rows sliding under a resting mouse do not set each other off.
  const hover = (i: number, e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || i === active || Date.now() < locked.current) return;
    locked.current = Date.now() + 650;
    setActive(i);
  };

  return (
    <section id="paths" aria-labelledby="paths-title" className="bg-paper py-20 md:py-24">
      <InView className="ds-container text-center" threshold={0.2}>
        <h2 id="paths-title" className="m-up font-display text-[38px] font-bold leading-[1.15] tracking-[-0.025em] text-ink sm:text-[52px] lg:text-[64px]">Popular learning paths</h2>
        <p className="m-up mx-auto mt-5 max-w-2xl text-[17px] font-medium leading-relaxed text-graphite sm:text-[18px]" style={{ ["--i" as string]: 1 }}>Structured programmes with a clear destination. Register your interest in upcoming paths and we will tell you first when they open.</p>
      </InView>

      <ul className="mt-14 border-b border-ink/30">
        {LIST.map((p, i) => {
          const open = i === active;
          const live = p.status === "open";
          const src = photo(p.photo).src;
          return (
            <li key={p.title} onPointerMove={(e) => hover(i, e)} onFocus={() => setActive(i)} className={cx("relative border-t border-ink/30 transition-colors duration-700", open ? "bg-ink text-white" : "text-ink")}>
              {/* backdrop: the path picture, blurred and darkened */}
              <div aria-hidden className={cx("pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-700", open ? "opacity-100" : "opacity-0")}>
                <Image src={src} alt="" fill sizes="100vw" className={cx("object-cover blur-2xl brightness-[0.55] grayscale transition-transform duration-[2s]", EASE, open ? "scale-[1.45]" : "scale-125")} />
                <span className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-ink/75" />
              </div>

              {!open && <button type="button" onClick={() => setActive(i)} aria-expanded={false} aria-label={`Show ${p.title}`} className="absolute inset-0 z-[1] w-full cursor-pointer" />}

              <div className="ds-container relative grid gap-x-8 py-8 md:py-10 lg:grid-cols-[435px_1fr]">
                {/* left: number and picture */}
                <div className="flex items-start gap-6">
                  <span className="w-8 shrink-0 text-[20px] font-semibold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <div className={cx("relative hidden flex-1 overflow-hidden rounded-[20px] transition-[height,opacity] duration-700 motion-reduce:transition-none lg:block", EASE, open ? "h-[500px] opacity-100" : "h-0 opacity-0")}>
                    <Image src={src} alt="" fill sizes="390px" className={cx("object-cover grayscale-[0.9] contrast-[1.05] transition-transform duration-[1.4s]", EASE, open ? "scale-100" : "scale-125")} />
                  </div>
                </div>

                {/* right: title and button, then the details */}
                <div className={cx("mt-3 flex min-w-0 flex-col justify-between lg:mt-0", open ? "lg:min-h-[500px]" : "lg:min-h-[118px]")}>
                  <div className="flex flex-wrap items-center justify-between gap-5 xl:flex-nowrap">
                    <div className="min-w-0">
                      <p className={cx("flex items-center gap-2 text-[16px] font-medium transition-colors duration-500", open ? "text-white/80" : "text-graphite")}>
                        {live && <span aria-hidden className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" /><span className="relative h-2 w-2 rounded-full bg-current" /></span>}
                        {live ? "Enrolling now" : "Coming soon"}
                      </p>
                      <h3 className="mt-3 font-display text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[36px] xl:text-[40px]">{p.title}</h3>
                    </div>
                    <div className="relative z-[2]"><Cta href={p.href} title={p.title} open={open} label={live ? "View programme" : "Register interest"} /></div>
                  </div>

                  <div inert={!open} className={cx("grid transition-[grid-template-rows,opacity] duration-700 motion-reduce:transition-none", EASE, open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <div className="min-h-0 overflow-hidden">
                      <div className={cx("pt-8 transition-transform delay-100 duration-700", EASE, open ? "translate-y-0" : "translate-y-8")}>
                        <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden rounded-[20px] lg:hidden"><Image src={src} alt="" fill sizes="100vw" className="object-cover grayscale-[0.9]" /></div>
                        <p className="text-[24px] font-bold leading-tight sm:text-[32px]"><span className="mr-2 text-[40px] sm:text-[48px]">{p.skills.length}</span>skills covered</p>
                        <p className="mt-4 max-w-[720px] text-[16px] font-medium leading-relaxed text-white/85 sm:text-[18px]">{p.desc}</p>
                        <ul aria-label="Skills covered" className="mt-6 flex flex-wrap gap-2.5 sm:gap-3">
                          {p.skills.map((s, k) => (
                            <li key={s} className={cx("flex min-h-[48px] items-center justify-center rounded-[14px] bg-paper px-5 py-2.5 text-center text-[14px] font-medium leading-snug text-ink transition-all duration-700 sm:min-h-[56px] sm:min-w-[132px] sm:text-[15px]", EASE, open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")} style={{ transitionDelay: open ? `${200 + k * 90}ms` : "0ms" }}>{s}</li>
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
    </section>
  );
}
