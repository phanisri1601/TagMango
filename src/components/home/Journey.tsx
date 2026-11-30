"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./icon";
import { Button, Em, SectionHeader, cx } from "./primitives";
import { JOURNEY, START_HREF } from "@/lib/home/content";

const pad = (n: number) => String(n).padStart(2, "0");
const ICONS = ["compass", "layers", "user", "target", "chart", "award"];

/** Card that tilts in 3D towards the pointer and carries a soft spotlight. CSS variables only, no re-renders. */
function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => {
    ref.current?.style.setProperty("--rx", "0deg");
    ref.current?.style.setProperty("--ry", "0deg");
  };
  return (
    <div style={{ perspective: 1000 }}>
      <div
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        className="group relative transition-transform duration-300 ease-out will-change-transform"
        style={{ transform: "rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))" }}
      >
        {children}
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[20px] opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(20,20,19,0.06), transparent 45%)" }} />
      </div>
    </div>
  );
}

/**
 * Six steps on a scroll-driven zig-zag timeline: the centre line fills as you scroll with a glowing head,
 * nodes pop and ripple when reached, cards slide in from their side and tilt to the pointer, card contents
 * stagger in, a shimmer sweeps the active card, and the big outline numerals drift with parallax.
 * On mobile the line sits on the left and steps stack.
 */
export default function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [reached, setReached] = useState(-1);
  const [seen, setSeen] = useState<boolean[]>(() => JOURNEY.map(() => false));
  const [shift, setShift] = useState<number[]>(() => JOURNEY.map(() => 0));
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      setReached(JOURNEY.length - 1);
      setSeen(JOURNEY.map(() => true));
      return;
    }
    let raf = 0;
    const measure = () => {
      raf = 0;
      const list = listRef.current;
      if (!list) return;
      const vh = window.innerHeight;
      const r = list.getBoundingClientRect();
      const focus = vh * 0.55; // the point on screen the line draws to
      setProgress(Math.min(1, Math.max(0, (focus - r.top) / r.height)));
      setInView(r.top < vh * 0.8 && r.bottom > vh * 0.3);
      const tops = nodeRefs.current.map((n) => n?.getBoundingClientRect().top ?? Infinity);
      let last = -1;
      tops.forEach((t, i) => { if (t + 24 <= focus) last = i; });
      setReached(last);
      setSeen((prev) => {
        const next = prev.map((v, i) => v || tops[i] < vh * 0.88);
        return next.every((v, i) => v === prev[i]) ? prev : next;
      });
      // parallax: numerals drift against the scroll, relative to the screen centre
      setShift(tops.map((t) => (Number.isFinite(t) ? Math.max(-80, Math.min(80, (t - vh / 2) * -0.18)) : 0)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const pct = Math.round(progress * 100);
  const done = reached >= JOURNEY.length - 1;

  return (
    <section aria-labelledby="journey-title" className="ds-section relative overflow-hidden bg-white">
      <div aria-hidden className="ds-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000,transparent_75%)]" />
      <div aria-hidden className="jr-float pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full border border-line" />
      <div aria-hidden className="jr-float pointer-events-none absolute -right-48 top-2/3 h-[520px] w-[520px] rounded-full border border-line [animation-delay:-2s]" />

      <div className="ds-container relative">
        <SectionHeader
          id="journey-title"
          align="center"
          eyebrow="Your learning journey"
          title={<>Six steps from <Em className="text-graphite">curious</Em> to capable</>}
          description="A clear path from the first free session to a finished programme and a certificate."
        />

        {/* floating progress pill (desktop) */}
        <div
          aria-hidden
          className={cx(
            "pointer-events-none fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-line bg-white/95 py-2 pl-2 pr-5 ds-shadow-lg backdrop-blur transition-all duration-500 md:flex",
            inView && reached >= 0 && !done ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          )}
        >
          <span className="relative grid h-9 w-9 place-items-center">
            <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="var(--color-mist)" strokeWidth="3" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray={94.25} strokeDashoffset={94.25 * (1 - progress)} style={{ transition: "stroke-dashoffset 150ms linear" }} />
            </svg>
            <span className="text-[10px] font-bold text-ink">{pct}</span>
          </span>
          <span className="text-[13px] font-semibold text-ink">
            Step {pad(Math.max(1, reached + 1))} <span className="font-normal text-graphite">of {pad(JOURNEY.length)}</span>
          </span>
          <span className="max-w-[200px] truncate text-[13px] text-graphite">{JOURNEY[Math.max(0, reached)].title}</span>
        </div>

        <ol ref={listRef} className="relative mx-auto mt-16 max-w-5xl lg:mt-24">
          {/* track */}
          <span aria-hidden className="absolute bottom-6 left-[23px] top-6 w-px bg-line-strong md:left-1/2 md:-translate-x-1/2" />
          {/* fill */}
          <span
            aria-hidden
            className="absolute left-[22px] top-6 w-[3px] origin-top rounded-full bg-gradient-to-b from-graphite via-ink to-ink md:left-1/2 md:-translate-x-1/2"
            style={{ height: "calc(100% - 48px)", transform: `scaleY(${progress})`, transition: "transform 120ms linear" }}
          />
          {/* glowing comet head */}
          <span
            aria-hidden
            className={cx("jr-comet absolute left-[23.5px] z-20 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink transition-opacity duration-300 md:left-1/2", progress > 0 && progress < 1 ? "opacity-100" : "opacity-0")}
            style={{ top: `calc(24px + (100% - 48px) * ${progress})` }}
          />

          {JOURNEY.map((s, i) => {
            const right = i % 2 === 1;
            const on = i <= reached;
            const current = i === reached;
            const visible = seen[i];
            const stagger = (n: number) => ({ ["--jr-d" as string]: `${0.15 + n * 0.08}s` });
            return (
              <li key={s.title} className={cx("relative grid grid-cols-[48px_1fr] gap-5 pb-12 last:pb-0 md:grid-cols-[1fr_72px_1fr] md:gap-0 md:pb-16", i > 0 && "md:-mt-28")}>
                {/* node */}
                <span ref={(el) => { nodeRefs.current[i] = el; }} className="relative z-10 grid h-12 w-12 place-items-center self-start md:col-start-2 md:row-start-1 md:mx-auto md:mt-8">
                  {current && (
                    <>
                      <span aria-hidden className="jr-ripple absolute inset-0 rounded-full border-2 border-ink" />
                      <span aria-hidden className="jr-ripple absolute inset-0 rounded-full border-2 border-ink [animation-delay:0.8s]" />
                    </>
                  )}
                  <span
                    key={on ? "on" : "off"}
                    className={cx(
                      "relative grid h-12 w-12 place-items-center rounded-full border-2 text-[14px] font-semibold transition-colors duration-500",
                      on ? "jr-pop border-ink bg-ink text-white" : "border-line-strong bg-white text-graphite",
                      current && "shadow-[0_0_0_8px_rgba(20,20,19,0.08)]"
                    )}
                  >
                    {on && !current ? (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-label={`Step ${i + 1} done`}>
                        <path d="m5 12.5 4.5 4.5L19 7.5" />
                      </svg>
                    ) : (
                      pad(i + 1)
                    )}
                  </span>
                </span>

                {/* card */}
                <div
                  className={cx(
                    "md:row-start-1",
                    right ? "md:col-start-3 md:pl-6 lg:pl-10" : "md:col-start-1 md:pr-6 lg:pr-10",
                    "transition-[opacity,transform,filter] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visible
                      ? "translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100 blur-0"
                      : cx("translate-y-10 scale-95 opacity-0 blur-sm", right ? "md:translate-x-24 md:translate-y-0 md:rotate-3" : "md:-translate-x-24 md:translate-y-0 md:-rotate-3")
                  )}
                >
                  <TiltCard>
                    <article
                      className={cx(
                        "relative overflow-hidden rounded-[20px] border p-6 transition-all duration-500 sm:p-8",
                        current ? "border-ink bg-white ds-shadow-lg" : on ? "border-line-strong bg-white ds-shadow" : "border-line bg-white"
                      )}
                    >
                      {current && <span key={`sh${reached}`} aria-hidden className="jr-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-ink/[0.07] to-transparent" />}
                      <span aria-hidden className={cx("absolute inset-x-0 top-0 h-[3px] bg-ink transition-transform duration-700", right ? "origin-left" : "origin-left md:origin-right", on ? "scale-x-100" : "scale-x-0")} />

                      <div className={cx("relative flex items-center gap-3", !right && "md:flex-row-reverse")}>
                        <span
                          key={on ? "ion" : "ioff"}
                          className={cx("grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-colors duration-500", visible && "jr-in", on ? "border-ink bg-ink text-white" : "border-line bg-paper text-ink")}
                          style={stagger(0)}
                        >
                          <span className={cx("grid place-items-center", on && "jr-wiggle")}><Icon name={ICONS[i]} className="h-5 w-5" /></span>
                        </span>
                        <p className={cx("text-[12px] font-semibold uppercase tracking-[0.16em] text-graphite", visible && "jr-in")} style={stagger(1)}>
                          Step {pad(i + 1)}
                          {on && !current && <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-ink px-2 py-0.5 text-[10px] tracking-wider text-white">Done</span>}
                          {current && <span className="ml-2 inline-block whitespace-nowrap rounded-full border border-ink px-2 py-0.5 text-[10px] tracking-wider text-ink">You are here</span>}
                        </p>
                      </div>
                      <div className={cx("relative", !right && "md:text-right")}>
                        <h3 className={cx("mt-5 font-display text-[22px] font-semibold tracking-tight text-ink sm:text-[24px]", visible && "jr-in")} style={stagger(2)}>{s.title}</h3>
                        <p className={cx("mt-2 text-[15.5px] leading-relaxed text-graphite", visible && "jr-in")} style={stagger(3)}>{s.desc}</p>
                        <ul className={cx("mt-5 flex flex-wrap gap-2", !right && "md:justify-end")}>
                          {s.meta.split(" · ").map((m, k) => (
                            <li key={m} className={cx("rounded-md border border-line bg-paper px-2.5 py-1 text-[12.5px] font-medium text-ink/80 transition-colors hover:border-ink hover:bg-ink hover:text-white", visible && "jr-in")} style={stagger(4 + k)}>{m}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  </TiltCard>
                </div>

                {/* oversized numeral on the empty side, outline until reached, drifting with parallax (desktop) */}
                <span
                  aria-hidden
                  className={cx(
                    "pointer-events-none hidden select-none self-start pt-2 font-serif text-[140px] font-medium italic leading-none md:row-start-1 md:block lg:text-[180px]",
                    right ? "md:col-start-1 md:pr-12 md:text-right" : "md:col-start-3 md:pl-12",
                    on ? "text-ink/[0.13]" : "jr-outline",
                    visible ? "opacity-100" : "opacity-0"
                  )}
                  style={{ transform: `translateY(${shift[i]}px)`, transition: "opacity 0.9s, color 0.6s, transform 120ms linear" }}
                >
                  {pad(i + 1)}
                </span>

                {/* connector from node to card, draws in when reached (desktop) */}
                <span aria-hidden className={cx("absolute top-[55px] hidden h-px w-6 bg-line-strong md:block lg:w-10", right ? "left-[calc(50%+24px)]" : "right-[calc(50%+24px)]")}>
                  <span className={cx("absolute inset-0 bg-ink transition-transform duration-500", right ? "origin-left" : "origin-right", on ? "scale-x-100" : "scale-x-0")} />
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <p key={done ? "d" : "n"} className="jr-in text-[15px] text-graphite">{done ? "That's the whole journey. Ready for step one?" : "Every journey starts with a single free session."}</p>
          <div className={cx("rounded-[10px] transition-transform duration-500", done && "jr-comet scale-105")}>
            <Button href={START_HREF} size="lg" arrow>Begin your journey</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
