import { Button, SectionHeader, cx } from "./primitives";
import { CountUp, InView } from "./motion";
import { idx } from "./stagger";
import { MENTOR } from "@/lib/home/content";
import type { HomeStat } from "@/lib/home/data";

/**
 * Statistics & achievements. Platform figures are live counts from the database and only appear when above zero;
 * the mentor's achievements are the published credentials from the About page. Numbers count up on view.
 */
export default function Stats({ stats }: { stats: HomeStat[] }) {
  const groups = [
    ...(stats.length ? [{ title: "On the platform", note: "Live figures, updated automatically", items: stats }] : []),
    { title: "Behind the work", note: "My background", items: MENTOR.facts },
  ];
  return (
    <section aria-labelledby="stats-title" className="ds-section bg-white">
      <div className="ds-container">
        <SectionHeader id="stats-title" eyebrow="Achievements" title="The experience behind my approach" description="More than 25 years in brand, PR and communications, alongside executive learning and academic experience." />
        <div className="mt-12 space-y-12 lg:mt-16">
          {groups.map((g) => (
            <InView key={g.title} step={140}>
              <div className="relative flex items-baseline justify-between gap-4 pb-3">
                <h3 className="m-up text-[14px] font-semibold uppercase tracking-[0.14em] text-ink">{g.title}</h3>
                <p className="m-up text-[13px] text-graphite" style={idx(1)}>{g.note}</p>
                <span aria-hidden className="m-line absolute inset-x-0 bottom-0 h-px bg-ink" />
              </div>
              <dl className={cx("grid grid-cols-1 sm:grid-cols-2", g.items.length >= 3 && "lg:grid-cols-3", g.items.length >= 4 && "xl:grid-cols-4")}>
                {g.items.map((s, i) => (
                  <div key={s.label} className="m-up group relative border-b border-line py-8 sm:pr-8 lg:border-b-0" style={{ ...idx(i), ["--m-base" as string]: "250ms" }}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <CountUp value={s.value} className="block font-display text-[52px] font-bold leading-none tracking-[-0.04em] text-ink transition-transform duration-500 group-hover:-translate-y-1 sm:text-[64px]" />
                      <p className="mt-3 max-w-[260px] text-[15px] leading-snug text-graphite">{s.label}</p>
                      <span aria-hidden className="mt-5 block h-[2px] w-10 origin-left bg-ink/20 transition-all duration-500 group-hover:w-24 group-hover:bg-ink" />
                    </dd>
                  </div>
                ))}
              </dl>
            </InView>
          ))}
        </div>
        <div className="mt-10"><Button href="/about#story" variant="secondary" arrow>Explore my background</Button></div>
      </div>
    </section>
  );
}
