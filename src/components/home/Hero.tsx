import Link from "next/link";
import { accent, eyebrow } from "./type";

const NAMES = ["Dependable One", "Silent Diplomat", "Approval Seeker", "Benchmark Chaser"];
const STATES = ["Same salary.", "Resting feels like underperforming.", "New role, someone else’s benchmark.", "The why-bother wall.", "The quiet ceiling."];
const delay = (s: number) => ({ ["--delay" as string]: `${s}s` });

/** One headline line that slides up from behind a mask. */
const Line = ({ children, d, className = "" }: { children: React.ReactNode; d: number; className?: string }) => (
  <span className="block overflow-hidden pb-[0.08em]"><span className={`animate-line-up block ${className}`} style={delay(d)}>{children}</span></span>
);

/** The signature visual: the same loop going round, the lines people say inside it, and one stroke breaking out. */
function Loop() {
  return (
    <div className="relative mx-auto aspect-square w-[min(92vw,500px)]">
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="200" cy="200" r="150" fill="none" stroke="#f4f2ed" strokeOpacity="0.14" />
        <circle cx="200" cy="200" r="116" fill="none" stroke="#f4f2ed" strokeOpacity="0.1" strokeDasharray="2 8" />
        <g className="animate-orbit origin-center [transform-box:view-box]">
          <circle cx="200" cy="200" r="150" fill="none" stroke="#f4f2ed" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="190 760" />
          <circle cx="350" cy="200" r="5" fill="#f4f2ed" />
        </g>
        {/* the way out: leaves the loop and keeps going */}
        <path d="M200 350 C 290 350 320 300 342 262 S 384 196 398 150" fill="none" stroke="#f4f2ed" strokeWidth="1.5" strokeLinecap="round" pathLength={1} className="animate-draw" />
      </svg>
      <div className="animate-orbit-slow absolute inset-0">
        {NAMES.map((n, i) => {
          const a = (i / NAMES.length) * Math.PI * 2 - Math.PI / 4;
          return (
            <div key={n} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(50 + Math.cos(a) * 36).toFixed(2)}%`, top: `${(50 + Math.sin(a) * 36).toFixed(2)}%` }}>
              <span className="animate-orbit-slow-reverse block whitespace-nowrap rounded-full border border-white/15 bg-[#1f1f1d] px-3 py-1.5 text-[11.5px] text-white/80 shadow-xl sm:text-[13px]">{n}</span>
            </div>
          );
        })}
      </div>
      <div className="absolute inset-[27%] grid place-items-center text-center">
        {STATES.map((s, i) => (
          <p key={s} className={`animate-cycle absolute text-[20px] leading-snug text-white sm:text-[27px] ${accent}`} style={delay(i * 3)}>“{s}”</p>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="on-dark relative flex min-h-[100svh] items-center overflow-hidden bg-[#141413] px-4 pb-20 pt-24 text-white">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-[#5c5a55] opacity-25 blur-[140px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-56 -left-40 h-[520px] w-[520px] rounded-full bg-[#e9e6e0] opacity-[0.07] blur-[130px]" />
      <div className="relative mx-auto grid w-full max-w-[1240px] items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className={`animate-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 px-4 py-2 text-white/75 ${eyebrow} !text-[11px]`}>
            <span className="animate-glow h-1.5 w-1.5 rounded-full bg-white" />Transformational identity mentoring
          </p>
          <h1 className="mt-7 font-display text-[clamp(38px,min(5vw,9.4vh),76px)] font-bold leading-[1.02] tracking-[-0.025em]">
            <Line d={0.1}>Knowing better</Line>
            <Line d={0.22}>and doing better</Line>
            <Line d={0.34} className={`text-[1.08em] text-[#e9e6e0] ${accent}`}>are not the same thing.</Line>
          </h1>
          <p className="animate-rise mt-7 max-w-[520px] text-[17px] leading-relaxed text-white/70 md:text-[18px]" style={delay(0.55)}>
            For capable people stuck in the same loop. In six weeks you see your pattern, name what it costs, and change what happens next.
          </p>
          <div className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row" style={delay(0.68)}>
            <a href="#pattern-check" className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f4f2ed] py-2 pl-7 pr-2 text-[15px] font-semibold text-[#141413] transition hover:bg-white">
              Find your pattern
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#141413] text-white transition-transform duration-500 group-hover:rotate-45">↗</span>
            </a>
            <Link href="/apply" className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-[15px] font-semibold transition hover:border-white hover:bg-white/10">Apply to the programme</Link>
          </div>
        </div>
        <div className="animate-rise" style={delay(0.4)}><Loop /></div>
      </div>
      <a href="#meet" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 md:flex">
        Scroll<span className="block h-9 w-px overflow-hidden bg-white/15"><span className="animate-scroll-cue block h-full w-full bg-white" /></span>
      </a>
    </section>
  );
}
