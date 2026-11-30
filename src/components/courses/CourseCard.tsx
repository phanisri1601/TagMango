import Link from "next/link";
import Photo from "@/components/home/Photo";
import { ArrowRight, Clock, Signal, cx } from "@/components/home/primitives";
import { categoryOf, type Course } from "@/lib/courses/catalog";

function Thumb({ c, className, sizes }: { c: Course; className: string; sizes: string }) {
  return c.imageUrl ? (
    <div className={cx("relative overflow-hidden bg-mist", className)}>
      {/* course covers are uploads on arbitrary hosts, so they are not passed through next/image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.imageUrl} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-[1.05]" />
    </div>
  ) : (
    <Photo k={c.image} alt="" className={className} sizes={sizes} imgClassName={c.image === "mentor" ? "object-[50%_18%]" : ""} />
  );
}

function Badges({ c }: { c: Course }) {
  return (
    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
      {c.sample && <span className="rounded-md bg-[#fff4c2] px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[#5a4a00]">Sample</span>}
      {c.free && <span className="rounded-md bg-white px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">Free</span>}
      {c.isNew && <span className="rounded-md bg-ink px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-white">New</span>}
    </div>
  );
}

function Meta({ c, inverse = false }: { c: Course; inverse?: boolean }) {
  return (
    <div className={cx("flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px]", inverse ? "text-white/65" : "text-graphite")}>
      {c.duration && <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" />{c.duration}</span>}
      <span className="inline-flex items-center gap-1.5"><Signal className="h-4 w-4" />{c.level}</span>
      <span>{c.format}</span>
    </div>
  );
}

/**
 * Course card in three presentations so grids never look uniform:
 * "feature" (large split), "card" (portrait card) and "compact" (list row).
 */
export default function CourseCard({ c, variant = "card", sizes, stacked = false }: { c: Course; variant?: "feature" | "card" | "compact"; sizes?: string; stacked?: boolean }) {
  const cat = categoryOf(c.category).title;
  const cta = c.sample ? "View sample details" : c.free ? "Start free" : "Course details";

  if (variant === "feature") {
    return (
      <article className={cx("group relative grid h-full overflow-hidden rounded-[28px] bg-ink text-white", !stacked && "lg:grid-cols-2")}>
        <div className="relative">
          <Thumb c={c} className={stacked ? "aspect-[16/9]" : "aspect-[16/11] h-full lg:aspect-auto lg:min-h-[440px]"} sizes={sizes || "(min-width: 1024px) 50vw, 100vw"} />
          <Badges c={c} />
        </div>
        <div className="flex flex-col p-8 sm:p-12">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/50">{cat}</p>
          <h3 className="mt-4 font-display text-[34px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[44px]">
            <Link href={c.href} className="after:absolute after:inset-0">{c.title}</Link>
          </h3>
          <p className="mt-4 text-[16.5px] leading-relaxed text-white/70">{c.desc}</p>
          <div className="mt-6"><Meta c={c} inverse /></div>
          {c.outcomes && (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {c.outcomes.map((o) => <li key={o} className="flex items-start gap-2 text-[14.5px] text-white/80"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />{o}</li>)}
            </ul>
          )}
          <div className="mt-auto pt-8"><div className="flex items-center justify-between gap-4 border-t border-white/15 pt-6">
            <span className="text-[14px] text-white/60">{c.instructor ? `With ${c.instructor}` : "Instructor to be confirmed"}</span>
            <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold">{cta} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
          </div></div>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group relative flex items-center gap-4 rounded-2xl border border-line bg-white p-3 pr-5 transition-all duration-300 hover:border-ink hover:ds-shadow">
        <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl">
          <Thumb c={c} className="h-full w-full" sizes="120px" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-graphite">{cat}{c.sample ? " · Sample" : ""}</p>
          <h3 className="mt-1 truncate text-[16px] font-semibold text-ink"><Link href={c.href} className="after:absolute after:inset-0">{c.title}</Link></h3>
          <p className="mt-0.5 truncate text-[13px] text-graphite">{[c.duration, c.level, c.format].filter(Boolean).join(" · ")}</p>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-ink transition-transform duration-300 group-hover:translate-x-1" />
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:ds-shadow-lg">
      <div className="relative">
        <Thumb c={c} className="aspect-[4/3]" sizes={sizes || "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"} />
        <Badges c={c} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-graphite">{cat}</p>
        <h3 className="mt-2 font-display text-[20px] font-semibold leading-snug tracking-tight text-ink">
          <Link href={c.href} className="after:absolute after:inset-0">{c.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[14.5px] leading-relaxed text-graphite">{c.desc}</p>
        <div className="mt-4"><Meta c={c} /></div>
        <div className="mt-auto pt-5"><div className="flex items-center justify-between gap-3 border-t border-line pt-5">
          <span className="truncate text-[13.5px] text-graphite">{c.instructor ? `With ${c.instructor}` : "Instructor to be confirmed"}</span>
          <span className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-ink">{cta} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
        </div></div>
      </div>
    </article>
  );
}
