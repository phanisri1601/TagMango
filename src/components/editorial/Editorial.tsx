import Image from "next/image";
import { Button, Em, Quote, cx } from "@/components/home/primitives";
import { InView, Magnetic, Parallax, Spot, Words } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";

/**
 * Editorial building blocks for the About, Stories, Method, Events and Blog pages.
 * They share the homepage design system (paper / mist / graphite / ink, Be Vietnam Pro + Cormorant italic)
 * and the motion toolkit, but each page composes them differently so no two pages look alike.
 */

export { Em };

/** "01 — About" style kicker: index, rule, label. */
export function Kicker({ n, children, inverse = false, className = "" }: { n?: string; children: React.ReactNode; inverse?: boolean; className?: string }) {
  return (
    <p className={cx("flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.2em]", inverse ? "text-white/60" : "text-graphite", className)}>
      {n && <span className={cx("font-serif text-[15px] font-medium normal-case italic tracking-normal", inverse ? "text-white" : "text-ink")}>{n}</span>}
      <span aria-hidden className={cx("m-line h-px w-10", inverse ? "bg-white/40" : "bg-ink/40")} />
      {children}
    </p>
  );
}

/** Very large page heading that rises in word by word. */
export function Display({ children, as = "h1", className = "", id }: { children: React.ReactNode; as?: "h1" | "h2"; className?: string; id?: string }) {
  const Tag = as;
  return (
    <Tag id={id} className={cx("font-display", className)} style={{ ["--m-base" as string]: "120ms" }}>
      <Words>{children}</Words>
    </Tag>
  );
}

/** Section heading used inside pages: kicker + title + optional lead, left or centred. */
export function Heading({ n, kicker, title, lead, inverse = false, center = false, id, className = "" }: { n?: string; kicker: string; title: React.ReactNode; lead?: React.ReactNode; inverse?: boolean; center?: boolean; id?: string; className?: string }) {
  return (
    <InView className={cx(center ? "mx-auto max-w-3xl text-center" : "max-w-3xl", className)}>
      <Kicker n={n} inverse={inverse} className={cx("m-up", center && "justify-center")}>{kicker}</Kicker>
      <Display as="h2" id={id} className={cx("mt-5 text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]", inverse ? "text-white" : "text-ink")}>{title}</Display>
      {lead && <p className={cx("m-blur mt-5 text-[17px] leading-relaxed sm:text-[18px]", inverse ? "text-white/65" : "text-graphite", center && "mx-auto max-w-2xl")} style={{ ["--m-base" as string]: "450ms" }}>{lead}</p>}
    </InView>
  );
}

/** Photograph that is revealed with a clip mask and settles from a slight zoom. */
export function EditorialImage({ src, alt, className = "", imgClassName = "object-cover", sizes = "(min-width: 1024px) 50vw, 100vw", priority, caption, parallax = 0, base = 0 }: { src: string; alt: string; className?: string; imgClassName?: string; sizes?: string; priority?: boolean; caption?: React.ReactNode; parallax?: number; base?: number }) {
  const img = <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={imgClassName} />;
  return (
    <InView as="div" threshold={0.05} base={base} className="relative">
      <figure className={cx("m-clip relative overflow-hidden bg-dark", className)}>
        {parallax ? <Parallax speed={parallax} className="absolute inset-[-10%_0]">{img}</Parallax> : img}
      </figure>
      {caption && <figcaption className="m-up mt-3 text-[13px] text-graphite" style={{ ["--m-base" as string]: `${base + 600}ms` }}>{caption}</figcaption>}
    </InView>
  );
}

/** Oversized statement paragraph. */
export function Statement({ children, className = "", inverse = false }: { children: React.ReactNode; className?: string; inverse?: boolean }) {
  return (
    <InView className={className}>
      <p className={cx("font-display text-[28px] font-semibold leading-[1.18] tracking-[-0.025em] sm:text-[40px] lg:text-[50px]", inverse ? "text-white" : "text-ink")}>
        <Words>{children}</Words>
      </p>
    </InView>
  );
}

/** Large pull quote. */
export function QuoteBlock({ quote, by, role, inverse = false, className = "" }: { quote: string; by?: string; role?: string; inverse?: boolean; className?: string }) {
  return (
    <InView as="div" className={className}>
      <figure>
        <Quote className={cx("m-scale h-12 w-12", inverse ? "text-white/25" : "text-ink/15")} />
        <blockquote className={cx("m-blur mt-6 font-serif text-[30px] font-medium leading-[1.2] sm:text-[42px] lg:text-[52px]", inverse ? "text-white" : "text-ink")} style={{ ["--m-base" as string]: "150ms" }}>
          {quote}
        </blockquote>
        {by && (
          <figcaption className="m-up mt-8 flex items-center gap-3" style={{ ["--m-base" as string]: "450ms" }}>
            <span aria-hidden className={cx("h-px w-10", inverse ? "bg-white/40" : "bg-ink/40")} />
            <span className={cx("text-[15px] font-semibold", inverse ? "text-white" : "text-ink")}>{by}</span>
            {role && <span className={cx("text-[14px]", inverse ? "text-white/55" : "text-graphite")}>{role}</span>}
          </figcaption>
        )}
      </figure>
    </InView>
  );
}

/** Endless band of outlined display words. */
export function WordBand({ words, inverse = false, speed = 40 }: { words: string[]; inverse?: boolean; speed?: number }) {
  return (
    <div aria-hidden className={cx("overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]", inverse ? "bg-ink text-white" : "text-ink")}>
      <div className="m-marquee flex w-max" style={{ ["--marquee-s" as string]: `${speed}s` }}>
        {[0, 1].map((c) => (
          <div key={c} className="flex shrink-0 items-center">
            {[...words, ...words].map((w, i) => (
              <span key={`${c}${i}`} className="flex items-center">
                <span className={cx("whitespace-nowrap px-6 font-display text-[56px] font-bold leading-none tracking-[-0.04em] sm:text-[88px]", i % 2 ? "t-outline opacity-40" : "")}>{w}</span>
                <span className="font-serif text-[48px] italic opacity-40">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Branded closing call to action used at the end of every editorial page. */
export function PageCta({ kicker, title, text, primary, secondary }: { kicker?: string; title: React.ReactNode; text?: string; primary: [string, string]; secondary?: [string, string] }) {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="ds-container">
        <InView threshold={0.2}>
          <div className="m-scale">
            <Spot dark className="relative overflow-hidden rounded-[28px] bg-ink px-6 py-16 text-white sm:px-14 sm:py-24">
              <div aria-hidden className="pointer-events-none absolute inset-0">
                {[0, 1.4, 2.8].map((d) => (
                  <span key={d} className="m-ring absolute left-[85%] top-1/2 h-[560px] w-[560px] rounded-full border border-white/15" style={{ ["--ring-d" as string]: `${d}s` }} />
                ))}
                <div className="ds-dots-light absolute inset-0 [mask-image:radial-gradient(circle_at_80%_50%,#000,transparent_65%)]" />
              </div>
              <div className="relative z-[1] grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  {kicker && <Kicker inverse className="m-up">{kicker}</Kicker>}
                  <Display as="h2" className="mt-5 text-white text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">{title}</Display>
                  {text && <p className="m-blur mt-5 max-w-lg text-[17px] leading-relaxed text-white/65" style={{ ["--m-base" as string]: "500ms" }}>{text}</p>}
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:justify-end" style={{ ["--m-base" as string]: "650ms" }}>
                  <span className="m-up" style={idx(0)}><Magnetic className="w-full sm:w-auto"><Button href={primary[1]} variant="inverse" size="lg" arrow className="m-sheen w-full">{primary[0]}</Button></Magnetic></span>
                  {secondary && <span className="m-up" style={idx(1)}><Magnetic className="w-full sm:w-auto"><Button href={secondary[1]} variant="inverse-outline" size="lg" className="w-full">{secondary[0]}</Button></Magnetic></span>}
                </div>
              </div>
            </Spot>
          </div>
        </InView>
      </div>
    </section>
  );
}

/** Scroll cue for heroes. */
export function ScrollCue({ label = "Scroll", inverse = false }: { label?: string; inverse?: boolean }) {
  return (
    <span aria-hidden className={cx("inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em]", inverse ? "text-white/60" : "text-graphite")}>
      <span className={cx("relative h-10 w-[22px] rounded-full border", inverse ? "border-white/40" : "border-ink/30")}>
        <span className={cx("m-float absolute left-1/2 top-2 h-2 w-[3px] -translate-x-1/2 rounded-full [animation-duration:1.6s]", inverse ? "bg-white" : "bg-ink")} />
      </span>
      {label}
    </span>
  );
}

/** Honest empty state used when there is no real data yet. */
export function EmptyNote({ title, text, action }: { title: string; text: string; action?: React.ReactNode }) {
  return (
    <InView className="rounded-[24px] border border-dashed border-line-strong bg-white/60 p-8 sm:p-12">
      <p className="m-up font-serif text-[28px] font-medium italic leading-tight text-ink sm:text-[34px]">{title}</p>
      <p className="m-up mt-3 max-w-xl text-[16px] leading-relaxed text-graphite" style={idx(1)}>{text}</p>
      {action && <div className="m-up mt-6" style={idx(2)}>{action}</div>}
    </InView>
  );
}
