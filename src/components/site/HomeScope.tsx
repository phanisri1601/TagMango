import Image from "next/image";
import { InView, Words } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Btn, Close } from "./pg";
import WaysInStack from "./WaysInStack";
import { MethodSteps, SoundFamiliar } from "./HomeInteractive";
import { CREDENTIALS, COHORT, SITE } from "@/lib/site/facts";

/**
 * Sections added to the home page from the Scope Alignment Review. They sit beside the existing home sections
 * and carry the document's copy: the plateau question, patterns, the method in three lines, the coach, ways in.
 */

const STATS = [
  { k: `${SITE.years}`, v: "years in brand, PR and communications" },
  { k: "3", v: "institutions: Harvard, IIM Bangalore, Symbiosis" },
  { k: "6", v: "weeks in THE HUMAN OS™ live cohort" },
];

/** The document's headline and sub-line, with the two main buttons, on a dark band with the credentials as tiles. */
export function PlateauIntro() {
  return (
    <section aria-labelledby="plateau-title" className="on-dark relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div aria-hidden className="m-spin-slow pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full border border-dashed border-white/15" />
      <div aria-hidden className="pointer-events-none absolute -bottom-52 -left-32 h-[520px] w-[520px] rounded-full border border-white/10" />
      <InView className="ds-container relative" threshold={0.15}>
        <p className="m-up flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-white/60"><span aria-hidden className="h-px w-10 bg-white/60" />{SITE.name} · {SITE.title}</p>
        <h2 id="plateau-title" className="mt-6 max-w-5xl font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">
          <Words>Success doesn&rsquo;t always mean</Words>{" "}
          <em className="font-display font-semibold italic text-mist"><Words>you feel unstuck.</Words></em>
        </h2>
        <p className="m-blur mt-8 max-w-2xl text-[18px] leading-relaxed text-white/70" style={{ ["--m-base" as string]: "600ms" }}>You can be good at what you do and still find yourself repeating the same response. My work begins with the gap between what you know and what you actually do.</p>
        <div className="m-up mt-10 flex flex-wrap gap-3" style={{ ["--m-base" as string]: "800ms" }}>
          <Btn href="/method" variant="light">Discover my approach</Btn>
        </div>
        <dl className="mt-16 grid gap-px overflow-hidden rounded-[24px] border border-white/15 bg-white/15 sm:grid-cols-3">
          {STATS.map((x, i) => (
            <div key={x.v} className="m-up bg-ink p-7 transition-colors duration-500 hover:bg-white/[0.05]" style={{ ...idx(i), ["--m-base" as string]: "900ms" }}>
              <dt className="font-display text-[48px] font-semibold leading-none tracking-[-0.02em] [font-variant-numeric:lining-nums]">{x.k}</dt>
              <dd className="mt-3 max-w-[240px] text-[14.5px] leading-snug text-white/65">{x.v}</dd>
            </div>
          ))}
        </dl>
      </InView>
    </section>
  );
}

export function PatternsSection() {
  return <SoundFamiliar />;
}

export function MethodInThreeLines() {
  return <MethodSteps />;
}

export function Boardroom() {
  return (
    <section aria-labelledby="boardroom-title" className="relative overflow-hidden bg-paper py-20 sm:py-28">
      <div className="ds-container grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <InView className="relative mx-auto w-full max-w-[460px] lg:col-span-5" threshold={0.15}>
          <div aria-hidden className="absolute -bottom-5 -right-5 left-5 top-5 rounded-[28px] bg-ink" />
          <div className="m-up relative aspect-[4/5] overflow-hidden rounded-[28px] bg-mist ds-shadow-lg">
            <Image src="/nitienaa-rao.webp" alt={`${SITE.name}, ${SITE.title}`} fill sizes="(min-width: 1024px) 460px, 90vw" className="object-cover object-top grayscale" />
          </div>
          <div className="m-left absolute -left-3 bottom-8 rounded-2xl border border-line bg-white px-5 py-4 ds-shadow-lg sm:-left-8" style={{ ["--m-base" as string]: "700ms" }}>
            <p className="font-display text-[34px] font-semibold italic leading-none [font-variant-numeric:lining-nums]">{SITE.years}</p>
            <p className="mt-1 text-[12.5px] text-graphite">years in the room</p>
          </div>
        </InView>
        <InView className="lg:col-span-7 lg:pl-8" threshold={0.15}>
          <p className="m-up flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-graphite"><span aria-hidden className="h-px w-10 bg-ink" />About</p>
          <h2 id="boardroom-title" className="m-up mt-5 font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]" style={idx(1)}>I&apos;m {SITE.name}. <em className="font-display font-semibold italic text-graphite">Here&apos;s why I do this work.</em></h2>
          <p className="m-up mt-6 max-w-xl text-[18px] leading-relaxed text-graphite" style={idx(2)}>More than {SITE.years.replace("+", "")} years in {SITE.background} have given me a close view of how people make decisions under pressure. Today, I bring that experience into my work on identity, leadership and behavioural change.</p>
          <p className="m-up mt-4 max-w-xl font-display text-[26px] font-semibold italic leading-snug text-ink" style={idx(3)}>I know the feeling. I&apos;ve had one or two of my own.</p>
          <ul className="m-up mt-8 flex flex-wrap gap-2.5" style={idx(4)}>
            {[...new Set(CREDENTIALS.map((c) => c.place))].map((n) => <li key={n} className="rounded-full border border-ink/20 bg-white px-4 py-2 text-[13.5px] font-medium">{n}</li>)}
          </ul>
          <div className="m-up mt-9" style={idx(5)}><Btn href="/about">Know more about me</Btn></div>
        </InView>
      </div>
    </section>
  );
}

export function WaysIn() {
  return <WaysInStack />;
}

export function ClosingBand() {
  const line = COHORT.start || COHORT.seatsLeft ? `The next ${SITE.programme} cohort starts ${COHORT.start || "soon"}.${COHORT.seatsLeft ? ` ${COHORT.seatsLeft} of ${COHORT.seats} seats left.` : ""}` : undefined;
  return <Close title="What is the pattern you are ready to look at?" text={line} primary={["Apply to work with me", "/apply"]} secondary={["Get The Pattern Check", "/pattern-check"]} />;
}
