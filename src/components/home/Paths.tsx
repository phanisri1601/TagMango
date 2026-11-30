"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, SectionHeader, cx } from "./primitives";
import Photo from "./Photo";
import { InView, Spot } from "./motion";
import { idx } from "./stagger";
import { PATHS } from "@/lib/home/content";

/**
 * Learning paths on a snap-scrolling track: cards sweep in from the right, drag with the mouse, tilt with a
 * spotlight on hover, and a scrubber under the track shows where you are.
 */
export default function Paths() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [pos, setPos] = useState({ p: 0, w: 0.3 });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 8 });
    const max = Math.max(1, t.scrollWidth - t.clientWidth);
    setPos({ p: t.scrollLeft / max, w: Math.min(1, t.clientWidth / t.scrollWidth) });
  }, []);
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (dir: 1 | -1) => {
    const t = track.current;
    const card = t?.querySelector("li");
    if (!t || !card) return;
    t.scrollBy({ left: dir * (card.getBoundingClientRect().width + 24), behavior: "smooth" });
  };

  // drag to scroll with a mouse; touch keeps native scrolling
  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const t = track.current;
    if (!d || !t) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      t.style.scrollSnapType = "none";
      t.style.scrollBehavior = "auto";
    }
    if (d.moved) t.scrollLeft = d.left - dx;
  };
  const onUp = () => {
    const t = track.current;
    if (t && drag.current?.moved) {
      t.style.scrollSnapType = "";
      t.style.scrollBehavior = "";
    }
    // keep the flag one tick so the click that ends a drag does not follow the card link
    setTimeout(() => (drag.current = null), 0);
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current?.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const Arrow = ({ dir }: { dir: 1 | -1 }) => {
    const disabled = dir === -1 ? edge.start : edge.end;
    return (
      <button
        type="button"
        onClick={() => move(dir)}
        disabled={disabled}
        aria-label={dir === -1 ? "Previous learning paths" : "Next learning paths"}
        className="group grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-white text-ink transition-all duration-300 hover:scale-110 hover:border-ink hover:bg-ink hover:text-white active:scale-95 disabled:pointer-events-none disabled:opacity-35"
      >
        {dir === -1 ? <ChevronLeft className="h-5 w-5 transition-transform group-hover:-translate-x-0.5" /> : <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />}
      </button>
    );
  };

  return (
    <section id="paths" aria-labelledby="paths-title" className="ds-section overflow-hidden bg-paper">
      <div className="ds-container">
        <SectionHeader
          id="paths-title"
          eyebrow="Popular learning paths"
          title="Structured programmes with a clear destination"
          description="Each path strings courses, practice and feedback into one journey. Register your interest in upcoming paths and we will tell you first when they open."
          action={<div className="hidden gap-3 md:flex"><Arrow dir={-1} /><Arrow dir={1} /></div>}
        />
      </div>

      <InView step={110} base={150} threshold={0.1}>
        <ul
          ref={track}
          onScroll={update}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          onClickCapture={onClickCapture}
          aria-label="Learning paths"
          className="ds-track mt-12 flex cursor-grab snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth scroll-px-5 px-5 pb-6 pt-2 select-none active:cursor-grabbing sm:scroll-px-8 sm:px-8 lg:mt-16 xl:scroll-px-[max(40px,calc((100vw-1240px)/2+40px))] xl:px-[max(40px,calc((100vw-1240px)/2+40px))]"
        >
          {PATHS.map((p, i) => {
            const open = p.status === "open";
            return (
              <li key={p.title} className="m-right w-[84%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[372px]" style={idx(i)}>
                <Spot tilt={4} className="h-full rounded-2xl before:z-10">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[box-shadow] duration-300 hover:ds-shadow-lg">
                    <div className="m-sheen relative aspect-[4/3] overflow-hidden">
                      <Photo k={p.photo} className="h-full w-full" sizes="(min-width: 1280px) 372px, (min-width: 640px) 50vw, 84vw" />
                      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                      <span aria-hidden className="absolute bottom-4 left-5 font-serif text-[48px] font-medium italic leading-none text-white">{String(i + 1).padStart(2, "0")}</span>
                      <span className={cx("absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11.5px] font-semibold uppercase tracking-wider", open ? "bg-white text-ink ds-shadow-sm" : "bg-ink/70 text-white ring-1 ring-white/20 backdrop-blur")}>
                        {open && <span className="relative flex h-1.5 w-1.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/50" /><span className="relative h-1.5 w-1.5 rounded-full bg-ink" /></span>}
                        {open ? "Enrolling" : "Coming soon"}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="font-display text-[22px] font-semibold tracking-tight text-ink">{p.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-graphite">{p.desc}</p>
                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills covered">
                        {p.skills.map((s, k) => (
                          <li key={s} className="rounded-md border border-line bg-paper px-2.5 py-1 text-[12.5px] font-medium text-ink/80 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-line-strong" style={{ transitionDelay: `${k * 40}ms` }}>{s}</li>
                        ))}
                      </ul>
                      <Link href={p.href} draggable={false} className="mt-auto inline-flex items-center gap-1.5 pt-7 text-[14.5px] font-semibold text-ink after:absolute after:inset-0 focus-visible:underline">
                        <span className="m-underline group-hover:[background-size:100%_1px]">{open ? "View programme" : "Register interest"}</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                </Spot>
              </li>
            );
          })}
        </ul>
      </InView>

      {/* scrubber */}
      <div className="ds-container mt-6 flex items-center gap-6">
        <div aria-hidden className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-line-strong">
          <span className="absolute inset-y-0 rounded-full bg-ink transition-[left] duration-150 ease-out" style={{ width: `${pos.w * 100}%`, left: `${pos.p * (1 - pos.w) * 100}%` }} />
        </div>
        <div className="flex gap-3 md:hidden">
          <Arrow dir={-1} />
          <Arrow dir={1} />
        </div>
      </div>
    </section>
  );
}
