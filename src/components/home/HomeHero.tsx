"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Award, Button, Check, Em, Play, Video, cx } from "./primitives";
import { InView, Magnetic, Words } from "./motion";
import { idx } from "./stagger";
import { MENTOR, START_HREF } from "@/lib/home/content";

const HIGHLIGHTS = [
  { k: "6-week", v: "structured programme" },
  { k: "Live", v: "classes, with replays" },
  { k: "Verified", v: "certificate on completion" },
];

const STRIP = [...MENTOR.institutions, "6-week programmes", "Live classes & replays", "Written feedback", "Verifiable certificates"];

/** Floating layers move at different depths as the pointer crosses the hero. */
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

/** Hero: editorial split. Copy left, mentor photography with product-preview cards right. */
export default function HomeHero({ programme }: { programme: string }) {
  const stage = useDepth();
  return (
    <section ref={stage} aria-labelledby="hero-title" className="relative overflow-hidden bg-paper pt-[72px]">
      {/* background composition: dotted field, slowly rotating orbit rings */}
      <div aria-hidden data-depth="-10" className="ds-dots pointer-events-none absolute inset-0 transition-[translate] duration-700 ease-out [mask-image:radial-gradient(ellipse_70%_60%_at_70%_40%,#000_10%,transparent_75%)]" />
      <div aria-hidden className="m-spin-slow pointer-events-none absolute -right-[20%] top-[-30%] h-[900px] w-[900px] rounded-full border border-dashed border-line-strong" />
      <div aria-hidden className="pointer-events-none absolute -right-[10%] top-[-12%] h-[620px] w-[620px] rounded-full border border-line">
        <span className="m-spin-slow absolute inset-0 [animation-duration:24s]"><span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink/70" /></span>
      </div>

      <div className="ds-container relative grid items-center gap-14 pb-20 pt-10 sm:pb-16 sm:pt-14 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-16 xl:gap-16">
        <InView className="lg:col-span-6" threshold={0}>
          <p className="m-blur inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-white/70 py-1.5 pl-1.5 pr-4 text-[13px] font-medium text-graphite backdrop-blur">
            <span className="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">Featured</span>
            {programme}, a live cohort programme
          </p>

          <h1 id="hero-title" className="mt-7 font-display text-[44px] font-bold leading-[1.02] tracking-[-0.035em] text-ink sm:text-[60px] lg:text-[54px] xl:text-[72px] 2xl:text-[80px]" style={{ ["--m-base" as string]: "150ms" }}>
            <Words>
              Learn today.
              <br />
              <Em className="text-graphite">Build</Em> tomorrow.
            </Words>
          </h1>

          <p className="m-blur mt-6 max-w-[520px] text-[17px] leading-relaxed text-graphite sm:text-[19px]" style={{ ["--m-base" as string]: "500ms" }}>
            Discover new skills, explore expert-led courses and build the knowledge you need to achieve your goals.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--m-base" as string]: "650ms" }}>
            <span className="m-up" style={idx(0)}>
              <Magnetic className="w-full sm:w-auto"><Button href="/#courses" size="lg" arrow className="m-sheen w-full">Explore Courses</Button></Magnetic>
            </span>
            <span className="m-up" style={idx(1)}>
              <Magnetic className="w-full sm:w-auto">
                <Button href={START_HREF} size="lg" variant="secondary" className="w-full">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-white transition-transform duration-300 group-hover:scale-110"><Play className="h-3 w-3" /></span>
                  Start Learning
                </Button>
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

        {/* Visual */}
        <InView className="relative mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-none" threshold={0} base={200}>
          <div data-depth="12" className="m-scale relative ml-auto aspect-[4/4.6] w-[86%] overflow-hidden rounded-[24px] bg-dark ds-shadow-lg transition-[translate] duration-700 ease-out sm:w-[80%] lg:w-[84%]">
            <Image src={MENTOR.photo} alt={`${MENTOR.name}, ${MENTOR.role}`} fill priority sizes="(min-width: 1024px) 45vw, (min-width: 640px) 70vw, 86vw" className="m-kenburns object-cover object-[50%_20%]" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 hidden text-white lg:block">
              <p className="text-[15px] font-semibold">{MENTOR.name}</p>
              <p className="text-[13px] text-white/70">{MENTOR.role}</p>
            </div>
          </div>

          {/* Product preview: learner portal progress */}
          <div data-depth="-26" className="absolute -bottom-8 left-0 transition-[translate] duration-500 ease-out sm:bottom-auto sm:top-[12%]" style={{ ["--m-base" as string]: "700ms" }}>
            <div className="m-left">
              <div className="m-float w-[210px] rounded-2xl border border-line bg-white p-4 ds-shadow-lg sm:w-[260px] sm:p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-graphite">Learner portal</p>
                <p className="mt-2 text-[15px] font-semibold text-ink">Your progress</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist">
                  <div className="ds-progress-fill h-full w-1/2 rounded-full bg-ink" />
                </div>
                <ul className="mt-4 space-y-2 text-[13px] text-graphite">
                  {["Lesson completed", "Assignment submitted", "Feedback received"].map((t, i) => (
                    <li key={t} className="m-up flex items-center gap-2" style={{ ["--i" as string]: i, ["--m-base" as string]: "1100ms", ["--m-step" as string]: "160ms" }}>
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-ink text-white"><Check className="h-3 w-3" /></span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Live class card */}
          <div data-depth="-40" className="absolute -bottom-6 right-[-8px] hidden transition-[translate] duration-500 ease-out sm:block lg:bottom-[14%] lg:right-[-24px]" style={{ ["--m-base" as string]: "900ms" }}>
            <div className="m-right">
              <div className="m-float flex w-[290px] items-center gap-3 rounded-2xl border border-line bg-white p-3.5 ds-shadow-lg" style={{ ["--float-d" as string]: "-2.5s" }}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-white"><Video className="h-5 w-5" /></span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-[13.5px] font-semibold text-ink">
                    <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/40" /><span className="relative inline-flex h-2 w-2 rounded-full bg-ink" /></span>
                    Live class
                  </p>
                  <p className="text-[12.5px] text-graphite">Join from your portal · replay after</p>
                </div>
              </div>
            </div>
          </div>

          {/* Certificate chip */}
          <div data-depth="-18" className="absolute bottom-[22%] left-[2%] hidden transition-[translate] duration-500 ease-out sm:block lg:hidden xl:block" style={{ ["--m-base" as string]: "1100ms" }}>
            <div className="m-scale">
              <div className="m-float flex items-center gap-2.5 rounded-full border border-line bg-white py-2 pl-2 pr-4 ds-shadow" style={{ ["--float-d" as string]: "-1.2s" }}>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-paper text-ink"><Award className="h-4 w-4" /></span>
                <span className="text-[13px] font-semibold text-ink">Certificate, verifiable online</span>
              </div>
            </div>
          </div>
        </InView>
      </div>

      {/* credentials + platform facts, as an endless marquee */}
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
