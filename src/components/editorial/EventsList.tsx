"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, cx } from "@/components/home/primitives";
import { InView } from "@/components/home/motion";

export type EventItem = {
  id: string;
  kind: "Masterclass" | "Workshop";
  title: string;
  description?: string;
  startsAt?: string;
  duration?: number;
  seats?: number;
  href?: string;
};

const TZ = "Asia/Kolkata";
const part = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleString("en-IN", { timeZone: TZ, ...o });

/**
 * Upcoming events as date-led horizontal listings grouped by month; undated workshops as compact cards.
 * The type filter only appears when both kinds of event exist.
 */
export default function EventsList({ items }: { items: EventItem[] }) {
  const kinds = [...new Set(items.map((i) => i.kind))];
  const [filter, setFilter] = useState<"All" | EventItem["kind"]>("All");
  const list = items.filter((i) => filter === "All" || i.kind === filter);
  const dated = list.filter((i) => i.startsAt);
  const undated = list.filter((i) => !i.startsAt);
  const months = [...new Set(dated.map((i) => part(i.startsAt!, { month: "long", year: "numeric" })))];

  return (
    <div>
      {kinds.length > 1 && (
        <div role="tablist" aria-label="Filter events" className="mb-10 inline-flex rounded-full border border-line bg-white p-1">
          {(["All", ...kinds] as const).map((k) => (
            <button key={k} type="button" role="tab" aria-selected={filter === k} onClick={() => setFilter(k)} className={cx("rounded-full px-5 py-2 text-[14px] font-semibold transition-all duration-300", filter === k ? "bg-ink text-white" : "text-graphite hover:text-ink")}>
              {k === "All" ? "All events" : `${k}s`}
            </button>
          ))}
        </div>
      )}

      {months.map((m) => (
        <section key={m} aria-label={m} className="mb-14">
          <h3 className="mb-4 flex items-center gap-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-graphite">
            {m}
            <span className="h-px flex-1 bg-line-strong" />
          </h3>
          <InView as="ul" step={90} className="divide-y divide-line border-y border-line">
            {dated
              .filter((i) => part(i.startsAt!, { month: "long", year: "numeric" }) === m)
              .map((e, n) => (
                <li key={e.id} className="m-up group" style={{ ["--i" as string]: n }}>
                  <div className="grid items-center gap-6 py-7 transition-colors duration-300 group-hover:bg-white sm:grid-cols-[110px_1fr_auto] sm:px-4">
                    <div className="flex items-baseline gap-3 sm:block">
                      <p className="font-display text-[56px] font-bold leading-none tracking-[-0.05em] text-ink">{part(e.startsAt!, { day: "2-digit" })}</p>
                      <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-graphite">{part(e.startsAt!, { weekday: "short" })}</p>
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">{e.kind} · Live online</p>
                      <h4 className="mt-2 font-display text-[24px] font-semibold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-[28px]">{e.title}</h4>
                      <p className="mt-1 text-[15px] text-graphite">
                        {part(e.startsAt!, { hour: "numeric", minute: "2-digit" })} IST{e.duration ? ` · ${e.duration} min` : ""}{e.seats ? ` · ${e.seats} seats` : ""}
                      </p>
                    </div>
                    {e.href && (
                      <Link href={e.href} className="inline-flex h-11 items-center gap-2 justify-self-start rounded-[10px] border border-ink px-5 text-[14px] font-semibold text-ink transition-all hover:bg-ink hover:text-white sm:justify-self-end">
                        Reserve a seat <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
          </InView>
        </section>
      ))}

      {undated.length > 0 && (
        <InView as="ul" step={90} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {undated.map((e, n) => (
            <li key={e.id} className="m-up" style={{ ["--i" as string]: n }}>
              <article className="group flex h-full flex-col rounded-[22px] border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:ds-shadow-lg">
                <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">{e.kind}</p>
                <h4 className="mt-4 font-display text-[22px] font-semibold tracking-tight text-ink">{e.title}</h4>
                {e.description && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-graphite">{e.description}</p>}
              </article>
            </li>
          ))}
        </InView>
      )}
    </div>
  );
}
