"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "./motion";

const BUBBLES: [string, string][] = [
  ["6 weeks", "left-[2%] top-[3%] -rotate-[4deg]"],
  ["Free preview", "right-[2%] top-[3%] rotate-[4deg]"],
  ["Live classes", "bottom-[3%] left-[2%] rotate-[4deg]"],
  ["Certificate", "bottom-[3%] right-[2%] -rotate-[4deg]"],
];

/** "See it before you buy it": a muted looping preview; pressing play restarts it with controls. */
export default function Preview() {
  const [ref, shown] = useInView<HTMLElement>(0.4);
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  // loop quietly while on screen, unless the visitor prefers less motion
  useEffect(() => {
    const v = video.current;
    if (!v || playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? void v.play().catch(() => {}) : v.pause()), { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [playing]);

  const press = () => {
    const v = video.current;
    if (!v) return;
    setPlaying(true);
    v.loop = false;
    v.currentTime = 0;
    v.play().catch(() => {});
    v.focus();
  };

  return (
    <section ref={ref} id="preview" data-in={shown} aria-labelledby="preview-title" className="bg-ink py-16 text-white sm:py-24">
      <div className="ds-container">
        <div className="text-center">
          <h2 id="preview-title" className="pv-title font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">
            A closer look<br /><span className="font-serif font-medium italic tracking-normal text-mist">at how I work.</span>
          </h2>
          <p className="pv-title mt-5 text-[16px] text-white/60" style={{ ["--pv-d" as string]: "0.12s" }}>Before you decide, take a moment to hear my approach in my own words.</p>
        </div>

        {/* wider than the page text, but never taller than the screen under the menu */}
        <div className="relative left-1/2 mt-12 w-[calc(100vw_-_24px)] -translate-x-1/2 sm:w-[min(calc(100vw_-_48px),1680px,max(640px,calc((100svh_-_104px)_*_16_/_9)))]">
          <div className="pv-frame relative aspect-video overflow-hidden rounded-[16px] border border-white/10 bg-dark sm:rounded-[24px]">
            <video ref={video} className="h-full w-full object-cover" src="/preview.mp4" poster="/preview-poster.jpg" muted loop playsInline preload="none" controls={playing} aria-label="Preview of the programme" />
            {!playing && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/20">
                <button type="button" onClick={press} aria-label="Watch the preview" className="grid h-16 w-16 place-items-center rounded-full bg-white text-ink shadow-2xl transition-[transform] duration-300 hover:scale-110 sm:h-20 sm:w-20">
                  <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8" fill="currentColor" aria-hidden><path d="M8 5.5v13l11-6.5z" /></svg>
                </button>
                <p className="rounded-full bg-ink/85 px-4 py-2 text-[11px] font-black uppercase tracking-[0.14em] sm:text-[12px]">Watch the preview · 26 sec</p>
              </div>
            )}
          </div>
          {!playing && BUBBLES.map(([t, pos], i) => (
            <span key={t} className={`absolute hidden sm:block ${pos}`}>
              <span className="pv-bubble block rounded-full border border-white/15 bg-dark px-5 py-3 text-[13px] font-medium" style={{ ["--pv-d" as string]: `${0.4 + i * 0.04}s` }}>{t}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
