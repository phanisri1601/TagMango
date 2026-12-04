"use client";
import { useEffect, useRef, useState } from "react";
import { Button, cx } from "./primitives";
import type { HomeStory } from "@/lib/home/data";

type Card = {
  id: string;
  quote: string;
  highlight?: string;
  name: string;
  role?: string;
  photo?: string;
  rating?: number;
  tag?: string;
  /** a note about how stories are collected, not a person's review */
  note?: boolean;
};

/** Shown in production while there are no approved stories: how they get here, never invented quotes. */
const HOW: Card[] = [
  { id: "how-1", note: true, quote: "Every story is asked for after the programme, and written by the participant.", highlight: "Nobody’s words are written for them.", name: "How stories work", role: "Step 1" },
  { id: "how-2", note: true, quote: "A story appears only when the participant has given permission to share it.", highlight: "You decide whether your words are shown.", name: "How stories work", role: "Step 2" },
  { id: "how-3", note: true, quote: "Each one is named, and approved before it goes on this page.", highlight: "No made-up numbers or ratings.", name: "How stories work", role: "Step 3" },
  { id: "how-4", note: true, quote: "The first stories from our participants will appear here, in their own words.", highlight: "Join the programme and tell yours.", name: "Your story", role: "Coming soon" },
];

/** Development only, so the design can be seen before real stories exist. Hidden on the live site. */
const SAMPLES: Card[] = [1, 2, 3, 4].map((n) => ({
  id: `sample-${n}`,
  tag: "Sample, not real",
  quote: "Sample text. A participant’s first answer appears here, in their own words, a few lines long.",
  highlight: "Sample highlight. What changed for them goes here.",
  name: `Sample participant ${n}`,
  role: "Placeholder",
  rating: 5,
}));

const initials = (n: string) => n.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();

function Stars({ n }: { n: number }) {
  return (
    <p className="flex gap-1" role="img" aria-label={`Rated ${n} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={cx("h-6 w-6", i < n ? "text-paper" : "text-white/15")} fill="currentColor" aria-hidden><path d="m10 1.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" /></svg>
      ))}
    </p>
  );
}

function Picture({ c, className }: { c: Card; className: string }) {
  // learner photos can live behind our file API, so they are served as they are
  // eslint-disable-next-line @next/next/no-img-element
  if (c.photo) return <img src={c.photo} alt="" loading="lazy" className={cx("object-cover", className)} />;
  return <span aria-hidden className={cx("grid place-items-center bg-white/10 font-semibold text-white", className)}>{c.note ? "”" : initials(c.name)}</span>;
}

/** One review card. It turns over on hover or focus to show the person. */
function ReviewCard({ c }: { c: Card }) {
  const flips = !c.note;
  return (
    <figure tabIndex={flips ? 0 : undefined} className="group w-full max-w-[413px] [perspective:1400px] focus:outline-none">
      <div className={cx("relative h-[min(598px,calc(100svh-120px))] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] motion-reduce:transition-none", flips && "group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)]")}>
        <div className="absolute inset-0 flex flex-col justify-between gap-5 rounded-[30px] bg-[#262624] p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] [backface-visibility:hidden] sm:p-8">
          <div className="flex items-center justify-between gap-3">
            {c.rating ? <Stars n={c.rating} /> : <span aria-hidden className="font-serif text-[56px] leading-[0.6] text-paper">“</span>}
            {c.tag && <span className="whitespace-nowrap rounded-full border border-white/20 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/70">{c.tag}</span>}
          </div>
          <blockquote className="text-[20px] leading-[1.4] text-[#d4d2cd]">{c.quote}</blockquote>
          <p className="text-[20px] font-bold leading-[1.4] text-white">{c.highlight}</p>
          <figcaption className="flex items-center justify-between gap-5">
            <Picture c={c} className="h-11 w-11 shrink-0 rounded-md text-[13px]" />
            <span className="text-right">
              <span className="block text-[16px] font-medium text-white">{c.name}</span>
              {c.role && <span className="block text-[14px] font-medium text-[#d4d2cd]">{c.role}</span>}
            </span>
          </figcaption>
        </div>
        {flips && (
          <div aria-hidden className="absolute inset-0 overflow-hidden rounded-[30px] bg-[#262624] [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <Picture c={c} className="h-full w-full text-[84px]" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-8 pt-24 text-[22px] font-semibold text-white">{c.name}</span>
          </div>
        )}
      </div>
    </figure>
  );
}

/** The glowing glass tile that sits behind the heading, drawn in the brand's own light and dark. */
function Backdrop() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#0f0f0e]">
      <div className="st-glow absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] rounded-full bg-[radial-gradient(circle,rgba(233,230,224,0.34)_0%,rgba(163,154,139,0.16)_32%,transparent_66%)] blur-2xl" />
      <div className="st-beam absolute left-1/2 top-1/2 h-[16vmin] w-[150vmax] bg-gradient-to-r from-transparent via-[#e9e6e0]/25 to-transparent blur-3xl" />
      <div className="st-tile absolute left-1/2 top-1/2 h-[56vmin] w-[56vmin] rounded-[11vmin] border border-white/30 bg-gradient-to-br from-white/20 via-white/[0.02] to-white/10 shadow-[inset_0_0_6vmin_rgba(244,242,237,0.35),inset_0_0_1.4vmin_rgba(255,255,255,0.6),0_0_14vmin_rgba(233,230,224,0.22)] backdrop-blur-[2px]">
        <span className="absolute inset-[3vmin] rounded-[9vmin] border border-white/15" />
      </div>
      {[[68, 18, 14], [73, 24, 8], [64, 12, 6], [80, 30, 10], [24, 74, 9], [31, 81, 5]].map(([x, y, s], i) => (
        <span key={i} className="st-drop absolute rounded-full border border-white/35 bg-white/10 shadow-[inset_0_0_6px_rgba(255,255,255,0.5)]" style={{ left: `${x}%`, top: `${y}%`, width: s * 1.6, height: s * 1.6, animationDelay: `${i * -1.3}s` }} />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,10,9,0.85)_100%)]" />
    </div>
  );
}

/** How far the page scrolls for each new story, as a share of the screen height. */
const STEP = 0.8;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
/** Even stories rest on the left, odd ones on the right. */
const sideOf = (i: number) => (i % 2 ? 1 : -1);

/**
 * Drives the scene from the scroll position. Step 0 shows the heading alone; each further step brings in one
 * story while the one before it leaves. The movement is eased towards the scroll position so it stays smooth
 * with a notched mouse wheel, and the page settles on the next story when scrolling stops.
 */
function useStoryScroll(count: number, still: boolean) {
  const section = useRef<HTMLElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const [step, setStep] = useState(0);

  const goTo = (n: number) => {
    const el = section.current;
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + n * window.innerHeight * STEP, behavior: "smooth" });
  };

  useEffect(() => {
    const el = section.current;
    if (still || !el) return;
    let frame = 0;
    let idle: ReturnType<typeof setTimeout>;
    let current = -1;
    let last = 0;
    let lastY = window.scrollY;
    let direction = 1;
    let touching = false;
    const raw = () => -el.getBoundingClientRect().top / (window.innerHeight * STEP);

    const paint = (t: number) => {
      const wide = window.innerWidth >= 1024;
      const vw = el.clientWidth;
      cards.current.forEach((card, i) => {
        if (!card) return;
        const d = t - (i + 1); // negative: still to come, positive: already gone
        const away = Math.min(1, Math.abs(d));
        const move = ease(away);
        const side = sideOf(i);
        const x = wide ? side * (vw * 0.24 + move * 60) : 0;
        const y = (d < 0 ? 1 : -1) * move * window.innerHeight * 0.92;
        const tilt = (d < 0 ? side : -side) * move * 7;
        card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${(1 - move * 0.12).toFixed(3)})`;
        card.style.opacity = String(clamp(1.25 * (1 - away), 0, 1).toFixed(3));
        card.style.pointerEvents = away < 0.35 ? "auto" : "none";
        card.style.zIndex = String(10 + Math.round((1 - away) * 10));
      });
      const h = heading.current;
      if (h) {
        // the heading makes room: it glides to the side opposite the story that is arriving
        const at = clamp(t, 0, count);
        const from = Math.floor(at);
        const to = Math.min(count, from + 1);
        const place = (n: number) => (n === 0 ? 0 : -sideOf(n - 1));
        const k = ease(at - from);
        const where = place(from) + (place(to) - place(from)) * k;
        h.style.transform = wide ? `translate3d(${(where * vw * 0.21).toFixed(1)}px, 0, 0)` : "";
        h.style.opacity = wide ? "1" : String(clamp(1 - at * 0.94, 0.06, 1).toFixed(3));
      }
    };

    const tick = (now: number) => {
      const target = clamp(raw(), -1, count + 1);
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      current += (target - current) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - current) < 0.0008) current = target;
      paint(current);
      setStep(clamp(Math.round(current), 0, count));
      frame = current === target ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    // once scrolling stops part-way, carry on to the next story in the same direction
    const settle = () => {
      if (touching) return;
      const r = raw();
      if (r <= 0.02 || r >= count - 0.02) return;
      const next = clamp(direction > 0 ? Math.ceil(r - 0.06) : Math.floor(r + 0.06), 0, count);
      if (Math.abs(next - r) > 0.012) goTo(next);
    };
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) direction = y > lastY ? 1 : -1;
      lastY = y;
      wake();
      clearTimeout(idle);
      idle = setTimeout(settle, 170);
    };
    const down = () => { touching = true; };
    const up = () => { touching = false; clearTimeout(idle); idle = setTimeout(settle, 220); };

    current = clamp(raw(), -1, count + 1);
    paint(current);
    setStep(clamp(Math.round(current), 0, count));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", wake);
    window.addEventListener("touchstart", down, { passive: true });
    window.addEventListener("touchend", up, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", wake);
      window.removeEventListener("touchstart", down);
      window.removeEventListener("touchend", up);
    };
  }, [count, still]);

  return { section, heading, cards, step, goTo };
}

/** True when the visitor has asked their device for less motion. */
function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setStill(q.matches);
    set();
    q.addEventListener("change", set);
    return () => q.removeEventListener("change", set);
  }, []);
  return still;
}

/**
 * Learner success stories: the heading holds the screen and one story arrives with each scroll.
 * Only approved, named stories with permission are shown as reviews.
 */
export default function Stories({ stories }: { stories: HomeStory[] }) {
  const real: Card[] = stories.map((s) => ({ id: s.id, quote: s.quote || s.text, highlight: s.highlight, name: s.name, role: s.role, photo: s.photo, rating: s.rating }));
  const cards = real.length ? real : process.env.NODE_ENV !== "production" ? SAMPLES : HOW;
  const still = useStill();
  const { section, heading, cards: refs, step, goTo } = useStoryScroll(cards.length, still);

  const title = (
    <>
      <h2 id="stories-title" className="font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Success<br />stories.</h2>
      <p className="mx-auto mt-6 max-w-[452px] text-[17px] font-medium leading-relaxed lg:max-w-[400px] xl:max-w-[452px] xl:text-[18px]">Real participants, in their own words. Every story is named, shared with permission and approved before it appears.</p>
    </>
  );

  // With reduced motion there is no scroll scene: the heading, then the stories in a plain grid.
  if (still) {
    return (
      <section id="stories" aria-labelledby="stories-title" className="relative overflow-hidden bg-[#0f0f0e] py-24 text-white">
        <div className="px-6 text-center">{title}</div>
        <ul className="mx-auto mt-14 grid max-w-[900px] justify-items-center gap-8 px-5 md:grid-cols-2">
          {cards.map((c) => <li key={c.id} className="flex w-full justify-center"><ReviewCard c={c} /></li>)}
        </ul>
        <div className="mt-14 flex justify-center"><Button href="/stories" variant="secondary" arrow>Read their stories</Button></div>
      </section>
    );
  }

  return (
    <section ref={section} id="stories" aria-labelledby="stories-title" className="relative bg-[#0f0f0e] text-white" style={{ height: `${100 + cards.length * STEP * 100}svh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <Backdrop />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div ref={heading} className="text-center will-change-transform">{title}</div>
        </div>

        <ul className="pointer-events-none absolute inset-x-0 bottom-0 top-[var(--header-h)]">
          {cards.map((c, i) => (
            <li
              key={c.id}
              ref={(el) => { refs.current[i] = el; }}
              onFocus={() => step !== i + 1 && goTo(i + 1)}
              className="absolute inset-0 m-auto flex h-fit w-full max-w-[453px] justify-center px-5 opacity-0 will-change-transform"
            >
              <ReviewCard c={c} />
            </li>
          ))}
        </ul>

        {/* where you are, and a way to jump */}
        <div className={cx("absolute left-1/2 top-[92px] z-30 flex -translate-x-1/2 gap-2.5 transition-opacity duration-500 sm:left-auto sm:right-7 sm:top-1/2 sm:-translate-y-1/2 sm:translate-x-0 sm:flex-col", step ? "opacity-100" : "opacity-0")}>
          {cards.map((c, i) => (
            <button key={c.id} type="button" onClick={() => goTo(i + 1)} aria-label={`Story ${i + 1} of ${cards.length}`} aria-current={step === i + 1} className={cx("h-1.5 rounded-full transition-all duration-500", step === i + 1 ? "w-8 bg-paper sm:h-8 sm:w-1.5" : "w-1.5 bg-white/35 hover:bg-white/70")} />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-6 z-30 flex justify-center">
          <p aria-hidden className={cx("flex flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/55 transition-opacity duration-500", step ? "pointer-events-none opacity-0" : "opacity-100")}>Scroll<span className="block h-8 w-px overflow-hidden bg-white/15"><span className="st-cue block h-full w-full bg-white" /></span></p>
          <div className={cx("absolute bottom-0 transition-all duration-500", step === cards.length ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0")}>
            <Button href="/stories" variant="secondary" arrow>Read their stories</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
