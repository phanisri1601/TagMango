import Image from "next/image";
import Icon from "./icon";
import { Button, Em, SectionHeader } from "./primitives";
import { InView, Parallax, Spot } from "./motion";
import { idx } from "./stagger";
import { BENEFITS, MENTOR } from "@/lib/home/content";

/** Benefits as a dark bento: a parallax photographic lead tile, four spotlight tiles and a wide tile with growing bars. */
export default function WhyLearn() {
  const [lead, ...rest] = BENEFITS;
  const wide = rest[rest.length - 1];
  const small = rest.slice(0, -1);
  return (
    <section aria-labelledby="why-title" className="ds-section relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="ds-dots-light pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_60%)]" />
      <div aria-hidden className="m-spin-slow pointer-events-none absolute -right-60 -top-60 h-[640px] w-[640px] rounded-full border border-dashed border-white/10" />
      <div className="ds-container relative">
        <SectionHeader
          id="why-title"
          inverse
          eyebrow="Why work with me"
          title={<>Insight matters. <Em className="text-mist">What you do with it matters more.</Em></>}
          description="My approach combines lived leadership experience, structured reflection, practical exercises, flexible access, real-world application and visible progress."
        />

        <div className="mt-8"><Button href="/method" variant="inverse" arrow>Discover how I work</Button></div>

        <InView step={100} className="mt-12 grid gap-4 lg:mt-16 lg:grid-cols-4">
          <div className="m-scale group relative min-h-[440px] overflow-hidden rounded-[24px] border border-white/10 bg-dark lg:col-span-2 lg:row-span-2">
            <Parallax speed={-0.08} className="absolute inset-[-12%_0]">
              <Image src={MENTOR.photo} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_15%] opacity-70 transition-transform duration-[1.6s] ease-out group-hover:scale-105" />
            </Parallax>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 backdrop-blur transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110"><Icon name={lead.icon} className="h-5 w-5" /></span>
              <h3 className="mt-5 font-display text-[26px] font-semibold tracking-tight sm:text-[30px]">{lead.title}</h3>
              <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-white/70">{lead.desc}</p>
              <p className="mt-5 inline-flex items-center gap-2 text-[13px] text-white/50">
                <span className="h-px w-8 bg-white/40 transition-all duration-500 group-hover:w-14 group-hover:bg-white" />
                {MENTOR.name} · {MENTOR.role}
              </p>
            </div>
          </div>

          {small.map((b, i) => (
            <div key={b.title} className="m-up" style={idx(i + 1)}>
              <Spot dark tilt={4} className="group h-full rounded-[20px] border border-white/10 bg-white/[0.04] transition-colors duration-300 hover:border-white/30">
                <div className="relative z-[1] p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 text-white transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-white group-hover:text-ink"><Icon name={b.icon} className="h-5 w-5" /></span>
                  <h3 className="mt-6 text-[18px] font-semibold tracking-tight">{b.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-white/60">{b.desc}</p>
                </div>
              </Spot>
            </div>
          ))}

          <div className="m-up lg:col-span-4" style={idx(5)}>
            <Spot dark className="grid items-center gap-8 rounded-[20px] border border-white/10 bg-white/[0.04] p-7 sm:p-9 lg:grid-cols-[1fr_1.4fr]">
              <div className="relative z-[1]">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/15"><Icon name={wide.icon} className="h-5 w-5" /></span>
                <h3 className="mt-6 text-[22px] font-semibold tracking-tight">{wide.title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-white/60">{wide.desc}</p>
              </div>
              {/* illustrative week-by-week tracker (no learner data): bars grow in when scrolled into view */}
              <InView aria-hidden base={250} className="relative z-[1] grid grid-cols-6 items-end gap-2 sm:gap-3">
                {[1, 2, 3, 4, 5, 6].map((w, i) => (
                  <div key={w} className="flex flex-col items-center gap-2">
                    <div className="flex h-28 w-full items-end overflow-hidden rounded-lg bg-white/[0.06] sm:h-32">
                      <div className="m-grow-y w-full rounded-lg bg-white/80" style={{ height: `${w <= 3 ? 100 : w === 4 ? 45 : 8}%`, opacity: w <= 3 ? 0.9 : 0.5, ["--i" as string]: i }} />
                    </div>
                    <span className="text-[12px] text-white/50">Wk {w}</span>
                  </div>
                ))}
              </InView>
            </Spot>
          </div>
        </InView>
      </div>
    </section>
  );
}
