"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, cx } from "@/components/home/primitives";
import { OFFERS } from "@/lib/site/facts";

/** Same stacking-card motion as the course discovery section: cards stick under the menu and the ones beneath shrink and dim. */
const TOP = 92;
const STEP = 22;
const pad = (n: number) => String(n).padStart(2, "0");

const TONES = [
  { card: "bg-ink text-white border-ink", soft: "text-white/70", rule: "border-white/15", label: "text-white/45", chip: "bg-paper text-ink", btn: "bg-paper text-ink hover:bg-white", knob: "bg-ink text-white", panel: "bg-white/[0.07] text-white" },
  { card: "bg-white text-ink border-ink/15", soft: "text-graphite", rule: "border-ink/15", label: "text-graphite", chip: "bg-ink text-white", btn: "bg-ink text-white hover:bg-dark", knob: "bg-white text-ink", panel: "bg-paper text-ink" },
  { card: "bg-mist text-ink border-ink/15", soft: "text-graphite", rule: "border-ink/20", label: "text-graphite", chip: "bg-ink text-white", btn: "bg-ink text-white hover:bg-dark", knob: "bg-white text-ink", panel: "bg-white text-ink" },
];

const DETAIL: Record<string, { tag: string; points: string[]; meta: [string, string][] }> = {
  "pattern-check": { tag: "Start here", points: ["Three signs you're running on a pattern, not a decision", "A one-page way to spot yours", "Questions to ask yourself this week"], meta: [["Format", "PDF"], ["Time", "5 minutes"], ["For", "Anyone"]] },
  workshops: { tag: "A small room", points: ["How a pattern works, with examples", "Mapping your own, guided", "Questions, then the next step"], meta: [["Format", "Live, small group"], ["Length", "One sitting"], ["For", "Trying the method"]] },
  "human-os": { tag: "The cohort", points: ["Your main pattern, named and mapped", "One new response, practised until it holds", "Written feedback on your weekly work"], meta: [["Format", "Live cohort"], ["Length", "Six weeks"], ["Seats", "20 to 25"]] },
  mentorship: { tag: "One to one", points: ["Private sessions, timed to your time zone", "Written notes after every session", "Confidential, start to finish"], meta: [["Format", "One to one"], ["Where", "Online"], ["For", "Senior leaders"]] },
  organisations: { tag: "For teams", points: ["Leadership offsites on one shared pattern", "In-house THE HUMAN OS™", "Talks and private mentorship for leaders"], meta: [["Format", "Designed with you"], ["Start", "A short brief"], ["For", "Leadership teams"]] },
};

function Card({ o, n, total }: { o: (typeof OFFERS)[number]; n: number; total: number }) {
  const t = TONES[(n - 1) % TONES.length];
  const d = DETAIL[o.key];
  return (
    <article className={cx("sc-card group relative grid origin-top overflow-hidden rounded-[28px] border shadow-[0_-18px_50px_-30px_rgba(20,20,19,0.5)] lg:h-[460px] lg:grid-cols-[1.1fr_0.9fr]", t.card)}>
      <div className="flex min-w-0 flex-col p-6 sm:p-9 lg:p-11">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className={cx("rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]", t.chip)}>{d.tag}</span>
          <span className={cx("ml-auto font-serif text-[22px] font-medium italic leading-none", t.soft)}>{pad(n)}<span className="text-[15px]"> / {pad(total)}</span></span>
        </div>
        <h3 className="mt-5 font-display text-[30px] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-[38px] xl:text-[46px]">{o.name}</h3>
        <p className={cx("mt-3 max-w-[520px] text-[16px] leading-relaxed xl:text-[17px]", t.soft)}>{o.what}</p>
        <div className="mt-6 lg:mt-auto">
          <dl className={cx("grid grid-cols-3 border-y py-3", t.rule)}>
            {d.meta.map(([k, v], i) => (
              <div key={k} className={cx("min-w-0 pr-2", i > 0 && cx("border-l pl-3 sm:pl-4", t.rule))}>
                <dt className={cx("text-[10.5px] font-semibold uppercase tracking-[0.16em]", t.label)}>{k}</dt>
                <dd className="mt-1 text-[13.5px] font-semibold sm:text-[14.5px]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5">
            <Link href={o.href} className={cx("group/cta inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-[14.5px] font-semibold transition-colors", t.btn)}>
              {o.cta}
              <span className={cx("grid h-9 w-9 place-items-center rounded-full transition-transform duration-500 group-hover/cta:rotate-45", t.knob)}><ArrowUpRight className="h-4 w-4" /></span>
            </Link>
          </div>
        </div>
      </div>

      <div className="p-2.5 lg:p-3">
        <div className={cx("flex h-full min-h-[200px] flex-col justify-center rounded-[20px] p-6 sm:p-8", t.panel)}>
          <div>
            <p className={cx("text-[11px] font-semibold uppercase tracking-[0.18em]", t.label)}>Price</p>
            <p className="mt-2 font-display text-[clamp(30px,3.4vw,44px)] font-semibold leading-none">{o.price}</p>
          </div>
          <ul className={cx("mt-6 space-y-3 border-t pt-6", t.rule)}>
            {d.points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[14.5px] leading-snug">
                <svg viewBox="0 0 24 24" className="mt-1 h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <span aria-hidden className="sc-shade pointer-events-none absolute inset-0 bg-ink opacity-0" />
    </article>
  );
}

export default function WaysInStack() {
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = list.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const items = [...el.children] as HTMLElement[];
      let depth = 0;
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
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", wake); window.removeEventListener("resize", wake); };
  }, []);

  return (
    <section id="ways-in" aria-labelledby="ways-title" className="ds-section bg-paper">
      <div className="ds-container">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-graphite"><span aria-hidden className="h-px w-10 bg-ink" />Work with me</p>
          <h2 id="ways-title" className="mt-5 font-display text-ink text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Different starting points. One intention.</h2>
          <p className="mt-4 max-w-lg text-[17px] leading-relaxed text-graphite">Five ways to work with me, from a free reflection to a six-week cohort. Scroll to look through them.</p>
        </div>
        <ol ref={list} className="mt-10 flex flex-col gap-8 lg:mt-14 lg:gap-[12vh]">
          {OFFERS.map((o, i) => (
            <li key={o.key} className="[@media(min-height:640px)]:sticky" style={{ top: TOP + i * STEP }}>
              <Card o={o} n={i + 1} total={OFFERS.length} />
            </li>
          ))}
        </ol>
        <div className="mt-12 flex justify-center"><Link href="/programmes" className="inline-flex items-center gap-2 rounded-full border border-ink px-7 py-3.5 text-center text-[15px] font-semibold text-ink transition hover:bg-ink hover:text-white">Explore the ways we can work together <ArrowUpRight className="h-4 w-4 shrink-0" /></Link></div>
      </div>
    </section>
  );
}
