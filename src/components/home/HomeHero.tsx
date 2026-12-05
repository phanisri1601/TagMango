"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Award, Button, Check, Em, TextLink, Video, cx } from "./primitives";
import { InView, Magnetic, Words, usePointerVars } from "./motion";
import { idx } from "./stagger";
import { MENTOR } from "@/lib/home/content";

const HIGHLIGHTS = [
  { k: "6-week", v: "structured programme" },
  { k: "Live", v: "classes, with replays" },
  { k: "Verified", v: "certificate on completion" },
];

const PERKS = [
  { icon: Video, t: "Live classes" },
  { icon: Check, t: "Progress" },
  { icon: Award, t: "Certificate" },
];

const STRIP = [...MENTOR.institutions, "6-week programmes", "Live classes & replays", "Written feedback", "Verifiable certificates"];

/** Background layers move at different depths as the pointer crosses the hero. */
function useDepth() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = [...el.querySelectorAll<HTMLElement>("[data-depth]")];
    let raf = 0;
    let x = 0;
    let y = 0;
    const apply = () => {
      raf = 0;
      for (const l of layers) {
        const d = Number(l.dataset.depth);
        l.style.translate = `${(x * d).toFixed(1)}px ${(y * d).toFixed(1)}px`;
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width - 0.5;
      y = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const leave = () => {
      x = 0;
      y = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);
  return ref;
}

/** The square portrait: a curtain lifts, the photo settles, the frames slide out behind it, and it leans towards the pointer. */
function Portrait() {
  const tilt = usePointerVars<HTMLDivElement>(5);
  return (
    <div ref={tilt} className="relative mx-3 transition-transform duration-500 ease-out [transform-style:preserve-3d] sm:mx-0">
      {/* solid square sliding out to the bottom right, then drifting */}
      <div aria-hidden data-depth="-16" className="absolute inset-0 transition-[translate] duration-700 ease-out">
        <div className="hp-block h-full w-full rounded-[24px] bg-mist" />
      </div>
      {/* hairline square that draws itself at the top left */}
      <div aria-hidden data-depth="12" className="absolute inset-0 transition-[translate] duration-700 ease-out">
        <svg className="hp-outline h-full w-full overflow-visible">
          <rect className="hp-trace" x="0" y="0" width="100%" height="100%" rx="24" pathLength={1} fill="none" stroke="#141413" strokeOpacity="0.35" />
        </svg>
      </div>

      <div className="hp-card relative aspect-square w-full overflow-hidden rounded-[24px] bg-dark ds-shadow-lg">
        <div className="hp-breathe absolute inset-0">
          <Image src={MENTOR.photo} alt={`${MENTOR.name}, ${MENTOR.role}`} fill priority sizes="(min-width: 1024px) 520px, (min-width: 640px) 520px, 100vw" className="hp-zoom object-cover object-[50%_8%]" />
        </div>
        <span aria-hidden className="hp-curtain absolute inset-0 bg-ink" />
        <span aria-hidden className="hp-curtain hp-curtain-2 absolute inset-0 bg-mist" />
        <span aria-hidden className="hp-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      </div>

      {/* corner marks that close in around the photo */}
      <span aria-hidden className="hp-corner hp-corner-tr absolute -right-5 -top-5 h-12 w-12 rounded-tr-[18px] border-r-2 border-t-2 border-ink" />
      <span aria-hidden className="hp-corner hp-corner-bl absolute -bottom-5 -left-5 h-12 w-12 rounded-bl-[18px] border-b-2 border-l-2 border-ink" />
    </div>
  );
}

/** Hero: editorial split. Copy left, mentor portrait right with what learners get listed underneath. */
export default function HomeHero({ programme }: { programme: string }) {
  const stage = useDepth();
  return (
    <section ref={stage} aria-labelledby="hero-title" className="relative overflow-hidden bg-paper pt-[var(--header-h)]">
      {/* background composition: dotted field, slowly rotating orbit rings */}
      <div aria-hidden data-depth="-10" className="ds-dots pointer-events-none absolute inset-0 transition-[translate] duration-700 ease-out [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,#000_10%,transparent_75%)]" />
      <div aria-hidden className="m-spin-slow pointer-events-none absolute -right-[20%] top-[-30%] h-[900px] w-[900px] rounded-full border border-dashed border-line-strong" />
      <div aria-hidden className="pointer-events-none absolute -right-[10%] top-[-12%] h-[620px] w-[620px] rounded-full border border-line">
        <span className="m-spin-slow absolute inset-0 [animation-duration:24s]"><span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/70" /></span>
      </div>

      <div className="ds-container relative grid items-center gap-14 pb-20 pt-10 sm:pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-14 lg:pt-9 xl:gap-16">
        <InView className="lg:col-span-6" threshold={0}>
          <p className="m-blur inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/70 py-1.5 pl-1.5 pr-4 text-[13px] font-medium text-graphite backdrop-blur">
            <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">Featured</span>
            {programme}, a live cohort programme
          </p>

          <h1 id="hero-title" className="mt-7 font-display text-ink text-[clamp(30px,3.5vw,46px)] font-semibold leading-[1.12] tracking-[-0.025em]" style={{ ["--m-base" as string]: "150ms" }}>
            <Words>
              You know better.
              <br />
              What keeps you from <Em className="text-graphite">doing better?</Em>
            </Words>
          </h1>

          <p className="m-blur mt-6 max-w-[520px] text-[17px] leading-relaxed text-graphite sm:text-[19px]" style={{ ["--m-base" as string]: "500ms" }}>
            I&rsquo;m {MENTOR.name}, a {MENTOR.role}. I help capable professionals recognise the patterns that shape their decisions, leadership and lives, and practise a different way of responding.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--m-base" as string]: "650ms" }}>
            <span className="m-up" style={idx(0)}>
              <Magnetic className="w-full sm:w-auto"><Button href="/the-human-os" size="lg" arrow className="m-sheen w-full">Explore {programme}</Button></Magnetic>
            </span>
            <span className="m-up" style={idx(1)}>
              <Magnetic className="w-full sm:w-auto">
                <Button href="/about" size="lg" variant="secondary" arrow className="w-full">Get to know me</Button>
              </Magnetic>
            </span>
          </div>

          <dl className="mt-12 grid max-w-[560px] grid-cols-3 border-t border-line pt-6" style={{ ["--m-base" as string]: "800ms" }}>
            {HIGHLIGHTS.map((h, i) => (
              <div key={h.k} className={cx("m-up pr-2", i > 0 && "border-l border-line pl-4 sm:pl-6")} style={idx(i)}>
                <dt className="font-display text-[20px] font-bold tracking-tight text-ink sm:text-[24px]">{h.k}</dt>
                <dd className="mt-1 text-[12.5px] leading-snug text-graphite sm:text-[13.5px]">{h.v}</dd>
              </div>
            ))}
          </dl>
        </InView>

        {/* Visual: the portrait stands alone; everything else sits underneath it, never on top of her */}
        <InView className="relative mx-auto w-full max-w-[520px] lg:col-span-6 lg:mr-0 lg:max-w-[clamp(400px,calc(100svh-262px),520px)]" threshold={0} base={200}>
          <figure>
            <Portrait />

            <figcaption className="relative mt-8 overflow-hidden rounded-[20px] border border-line bg-white ds-shadow" style={{ ["--m-base" as string]: "700ms" }}>
              <div className="m-up flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-5 py-2.5" style={idx(0)}>
                <p className="font-display text-[17px] font-bold tracking-tight text-ink">{MENTOR.name}</p>
                <p className="text-[12.5px] text-graphite">{MENTOR.role}</p>
              </div>
              <ul className="grid divide-y divide-line border-t border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {PERKS.map((p, i) => (
                  <li key={p.t} className="m-up flex items-center gap-2.5 px-5 py-2.5 sm:justify-center sm:px-3" style={idx(i + 1)}>
                    <span className="hp-pop grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ink text-white" style={idx(i)}><p.icon className="h-4 w-4" /></span>
                    <span className="text-[13px] font-semibold leading-tight text-ink">{p.t}</span>
                  </li>
                ))}
              </ul>
            </figcaption>
          </figure>
        </InView>
      </div>

      {/* credentials strip: what informs the work, then the endless marquee */}
      <div className="relative border-t border-line bg-white/70">
        <InView className="ds-container flex flex-col gap-3 py-6 md:flex-row md:items-center md:justify-between md:gap-10" threshold={0.2}>
          <div className="m-up">
            <h2 className="font-display text-[clamp(19px,1.8vw,23px)] font-semibold leading-snug tracking-[-0.01em] text-ink">Experience that informs my work</h2>
            <p className="mt-1 text-[14.5px] leading-relaxed text-graphite">More than 25 years in brand, PR and communications. Learning shaped by Harvard Business School, IIM Bangalore and Symbiosis.</p>
          </div>
          <div className="m-up shrink-0" style={idx(1)}><TextLink href="/about#story">Know more about my journey</TextLink></div>
        </InView>
      </div>
      <div className="relative overflow-hidden border-t border-line bg-white/50 py-5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <p className="sr-only">Learning led by a mentor educated at {MENTOR.institutions.join(", ")}.</p>
        <div aria-hidden className="m-marquee flex w-max items-center" style={{ ["--marquee-s" as string]: "38s" }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {[...STRIP, ...STRIP].map((n, i) => (
                <li key={`${copy}-${i}`} className="flex items-center">
                  <span className={cx("whitespace-nowrap px-8", MENTOR.institutions.includes(n) ? "font-serif text-[24px] font-semibold italic text-ink/75" : "text-[13px] font-semibold uppercase tracking-[0.14em] text-graphite")}>{n}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-ink/25" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
