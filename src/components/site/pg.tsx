import Image from "next/image";
import Link from "next/link";
import JsonLd, { faqSchema } from "./JsonLd";
import { cx } from "@/components/home/primitives";
import { InView, Parallax, Words } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { WordBand } from "@/components/editorial/Editorial";
import { photo, type PhotoKey } from "@/lib/media";

/** Shared building blocks for the public pages. They use the homepage motion (rise-in, stagger, word reveal) and pictures. */

export const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={cx("ds-container", className)}>{children}</div>;

export function Btn({ href, children, variant = "solid", className = "" }: { href: string; children: React.ReactNode; variant?: "solid" | "outline" | "light" | "light-outline"; className?: string }) {
  const v = {
    solid: "bg-ink text-white hover:bg-black",
    outline: "border border-ink text-ink hover:bg-ink hover:text-white",
    light: "bg-paper text-ink hover:bg-white",
    "light-outline": "border border-white/30 text-white hover:border-white hover:bg-white/10",
  }[variant];
  return <Link href={href} className={cx("m-sheen inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[15px] font-semibold transition-colors", v, className)}>{children}</Link>;
}

export const Eyebrow = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p className={cx("flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em]", light ? "text-white/60" : "text-graphite")}><span aria-hidden className={cx("h-px w-10", light ? "bg-white/50" : "bg-ink")} />{children}</p>
);

const Check = () => <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;

/** A black-and-white picture on an offset frame, with a slow drift and an optional floating badge. */
export function Art({ src, alt, badge, ratio = "aspect-[4/5]", className = "" }: { src: string | PhotoKey; alt?: string; badge?: [string, string]; ratio?: string; className?: string }) {
  const p = src.startsWith("/") || src.startsWith("http") ? { src, alt: alt || "" } : photo(src as PhotoKey);
  return (
    <InView className={cx("relative mx-auto w-full max-w-[480px]", className)} threshold={0}>
      <div aria-hidden className="absolute -bottom-4 -right-4 left-4 top-4 rounded-[28px] bg-ink" />
      <div aria-hidden className="absolute -left-3 -top-3 h-14 w-14 rounded-tl-[20px] border-l-2 border-t-2 border-ink" />
      <div className={cx("m-up relative overflow-hidden rounded-[28px] bg-mist ds-shadow-lg", ratio)}>
        <Parallax speed={0.04} className="absolute -inset-[6%]"><Image src={p.src} alt={alt || p.alt} fill sizes="(min-width: 1024px) 480px, 90vw" className="object-cover object-top grayscale" /></Parallax>
      </div>
      {badge && (
        <div className="m-left absolute -left-3 bottom-8 rounded-2xl border border-line bg-white px-5 py-4 ds-shadow-lg sm:-left-8" style={{ ["--m-base" as string]: "700ms" }}>
          <p className="font-display text-[28px] font-semibold italic leading-none [font-variant-numeric:lining-nums]">{badge[0]}</p>
          <p className="mt-1 text-[12.5px] text-graphite">{badge[1]}</p>
        </div>
      )}
    </InView>
  );
}

/** Page opener: label, word-by-word headline, standfirst, buttons and a picture or panel on the right. */
export function Hero({ eyebrow, title, sub, children, aside }: { eyebrow?: string; title: React.ReactNode; sub?: React.ReactNode; children?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-paper pb-16 pt-12 sm:pb-24 sm:pt-16">
      <div aria-hidden className="ds-dots pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_80%_30%,#000_10%,transparent_75%)]" />
      <div aria-hidden className="m-spin-slow pointer-events-none absolute -right-[18%] -top-[40%] h-[760px] w-[760px] rounded-full border border-dashed border-line-strong" />
      <Wrap className={cx("relative", !!aside && "grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]")}>
        <InView className="max-w-[820px]" threshold={0}>
          {eyebrow && <div className="m-up"><Eyebrow>{eyebrow}</Eyebrow></div>}
          <h1 className="mt-6 font-display text-[clamp(32px,4.2vw,54px)] font-semibold leading-[1.04] tracking-[-0.025em] text-ink" style={{ ["--m-base" as string]: "120ms" }}><Words>{title}</Words></h1>
          {sub && <p className="m-blur mt-6 max-w-2xl text-[18px] leading-relaxed text-graphite" style={{ ["--m-base" as string]: "450ms" }}>{sub}</p>}
          {children && <div className="m-up mt-9 flex flex-wrap items-center gap-3" style={{ ["--m-base" as string]: "650ms" }}>{children}</div>}
        </InView>
        {aside}
      </Wrap>
    </section>
  );
}

/** A content section: label, heading, then whatever is inside. Headings rise in; `mist` is a soft grey band. */
export function Band({ label, title, children, tone = "paper", id }: { label?: string; title?: React.ReactNode; children?: React.ReactNode; tone?: "paper" | "white" | "mist" | "ink"; id?: string }) {
  const dark = tone === "ink";
  return (
    <section id={id} className={cx("py-16 sm:py-24", tone === "paper" && "bg-paper", tone === "white" && "bg-white", tone === "mist" && "bg-mist/60", dark && "on-dark bg-ink text-white")}>
      <Wrap>
        {(label || title) && (
          <InView className="max-w-3xl" threshold={0.2}>
            {label && <div className="m-up"><Eyebrow light={dark}>{label}</Eyebrow></div>}
            {title && <h2 className="m-up mt-4 font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]" style={idx(1)}>{title}</h2>}
          </InView>
        )}
        {children}
      </Wrap>
    </section>
  );
}

/** Picture beside text. `flip` puts the picture on the right. */
export function Split({ image, alt, label, title, children, flip = false, tone = "white", badge }: { image: string | PhotoKey; alt?: string; label?: string; title: React.ReactNode; children: React.ReactNode; flip?: boolean; tone?: "paper" | "white" | "mist"; badge?: [string, string] }) {
  return (
    <section className={cx("py-16 sm:py-24", tone === "paper" && "bg-paper", tone === "white" && "bg-white", tone === "mist" && "bg-mist/60")}>
      <Wrap className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className={cx("lg:col-span-5", flip && "lg:order-2")}><Art src={image} alt={alt} badge={badge} ratio="aspect-[4/5]" /></div>
        <InView className={cx("lg:col-span-7", flip && "lg:order-1")} threshold={0.15}>
          {label && <div className="m-up"><Eyebrow>{label}</Eyebrow></div>}
          <h2 className="m-up mt-4 font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]" style={idx(1)}>{title}</h2>
          <div className="m-up mt-6 text-[17px] leading-relaxed text-graphite" style={idx(2)}>{children}</div>
        </InView>
      </Wrap>
    </section>
  );
}

/** The 40 to 60 word answer near the top of a page, in a soft panel. */
export function DirectAnswer({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Wrap>
        <InView threshold={0.2}>
          <div className="m-up relative overflow-hidden rounded-[28px] bg-mist/70 p-7 sm:p-10">
            <span aria-hidden className="pointer-events-none absolute -top-6 right-6 select-none font-display text-[160px] font-semibold italic leading-none text-ink/[0.07]">&ldquo;</span>
            <p className="relative text-[12px] font-semibold uppercase tracking-[0.22em] text-graphite">In short</p>
            <p className="relative mt-4 max-w-4xl font-display text-[20px] font-medium leading-snug text-ink sm:text-[24px]">{children}</p>
          </div>
        </InView>
      </Wrap>
    </section>
  );
}

/** Numbered points as a grid of cards that rise in and invert on hover. */
export function Points({ items, cols = 1 }: { items: { t: string; d?: string }[]; cols?: 1 | 2 | 3 }) {
  return (
    <InView as="ol" step={90} className={cx("mt-10 grid gap-4", cols === 2 && "md:grid-cols-2", cols === 3 && "md:grid-cols-3")} threshold={0.1}>
      {items.map((x, i) => (
        <li key={x.t} className="m-up" style={idx(i)}>
          <div className="group relative flex h-full gap-5 overflow-hidden rounded-[24px] border border-ink/15 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ink hover:bg-ink hover:text-white hover:shadow-[0_24px_50px_-28px_rgba(20,20,19,0.5)]">
            <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-current font-display text-[17px] font-semibold [font-variant-numeric:lining-nums]">{String(i + 1).padStart(2, "0")}</span>
            <span className="min-w-0"><span className="block font-display text-[21px] font-semibold leading-tight">{x.t}</span>{x.d && <span className="mt-2 block text-[15.5px] leading-relaxed text-graphite transition-colors duration-500 group-hover:text-white/70">{x.d}</span>}</span>
          </div>
        </li>
      ))}
    </InView>
  );
}

/** A checklist: each line has a tick in a circle and rises in. */
export function Lines({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <InView as="ul" step={80} className="mt-8 grid max-w-4xl gap-3 md:grid-cols-2" threshold={0.1}>
      {items.map((x, i) => (
        <li key={x} className={cx("m-up flex items-start gap-4 rounded-2xl border p-5 text-[16.5px] leading-relaxed transition-colors duration-500", dark ? "border-white/15 hover:bg-white/5" : "border-ink/15 bg-white hover:border-ink")} style={idx(i)}>
          <span aria-hidden className={cx("mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full", dark ? "bg-white text-ink" : "bg-ink text-white")}><Check /></span>{x}
        </li>
      ))}
    </InView>
  );
}

/** Questions with no JavaScript, plus FAQ structured data. */
export function Faq({ items, dark = false }: { items: [string, string][]; dark?: boolean }) {
  return (
    <>
      <JsonLd data={faqSchema(items)} />
      <InView className={cx("mt-10 max-w-3xl border-y", dark ? "divide-y divide-white/15 border-white/15" : "divide-y divide-ink/15 border-ink/15")} threshold={0.1}>
        {items.map(([q, a], i) => (
          <details key={q} className="m-up group py-5" style={idx(i)}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[19px] font-semibold leading-snug">
              {q}<span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-current text-[20px] font-normal leading-none transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className={cx("mt-3 max-w-2xl pr-10 text-[16px] leading-relaxed", dark ? "text-white/70" : "text-graphite")}>{a}</p>
          </details>
        ))}
      </InView>
    </>
  );
}

/** A moving strip of words between sections. */
export const Strip = ({ words, inverse = false }: { words: string[]; inverse?: boolean }) => <WordBand words={words} inverse={inverse} speed={50} />;

/** Closing band with a headline, a line, two buttons and her portrait. */
export function Close({ title, text, primary, secondary }: { title: React.ReactNode; text?: React.ReactNode; primary: [string, string]; secondary?: [string, string] }) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div aria-hidden className="m-spin-slow pointer-events-none absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full border border-dashed border-white/15" />
      <div aria-hidden className="pointer-events-none absolute -bottom-48 -right-32 h-[520px] w-[520px] rounded-full border border-white/10" />
      <Wrap className="relative text-center">
        <InView threshold={0.2}>
          <span className="m-up mx-auto block h-16 w-16 overflow-hidden rounded-full border border-white/30"><Image src="/nitienaa-rao.webp" alt="Nitienaa Rao" width={64} height={64} className="h-full w-full object-cover object-top grayscale" /></span>
          <h2 className="m-up mx-auto mt-7 max-w-3xl font-display text-[clamp(28px,3.6vw,46px)] font-semibold leading-[1.1] tracking-[-0.02em]" style={idx(1)}>{title}</h2>
          {text && <p className="m-up mx-auto mt-5 max-w-xl text-[18px] leading-relaxed text-white/70" style={idx(2)}>{text}</p>}
          <div className="m-up mt-9 flex flex-wrap justify-center gap-3" style={idx(3)}>
            <Btn href={primary[1]} variant="light">{primary[0]}</Btn>
            {secondary && <Btn href={secondary[1]} variant="light-outline">{secondary[0]}</Btn>}
          </div>
        </InView>
      </Wrap>
    </section>
  );
}

/** A framed form panel. */
export const FormBox = ({ children }: { children: React.ReactNode }) => <div className="rounded-[28px] border border-ink bg-white p-6 sm:p-9">{children}</div>;

/** Price and seat facts for THE HUMAN OS™. Dates and seats appear only once they are filled in. */
export function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y divide-ink/15 rounded-[24px] border border-ink bg-white px-6 py-2 sm:px-8">
      {rows.filter(([, v]) => v).map(([k, v]) => (
        <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4"><dt className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">{k}</dt><dd className="font-display text-[20px] font-semibold">{v}</dd></div>
      ))}
    </dl>
  );
}

/** A quiet pointer to the longer, older page on the same topic, so nothing on the site is orphaned. */
export function AlsoOn({ href, label, text }: { href: string; label: string; text: string }) {
  return (
    <section className="bg-paper pb-14 pt-10">
      <Wrap><p className="max-w-3xl border-t border-ink/15 pt-6 text-[16px] text-graphite">{text} <Link href={href} className="font-semibold text-ink underline underline-offset-4">{label}</Link></p></Wrap>
    </section>
  );
}
