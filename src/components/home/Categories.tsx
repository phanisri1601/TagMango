import Link from "next/link";
import Icon from "./icon";
import Photo from "./Photo";
import { ArrowRight, ArrowUpRight, Em, cx } from "./primitives";
import { InView } from "./motion";
import { idx } from "./stagger";
import { CATEGORY_LIST, coursesIn, type Course } from "@/lib/courses/catalog";

const pad = (n: number) => String(n).padStart(2, "0");

/** Where each tile sits on the wide grid: one large, four beside it, then a row of three. */
const SPOT = [
  "col-span-2 lg:col-span-6 lg:row-span-2",
  "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3",
  "lg:col-span-4", "lg:col-span-4",
];

/**
 * Learning categories as a photographic mosaic. Each tile links to /courses filtered by that category and shows
 * how many courses it holds today; pointing at one brings its picture to colour and opens its description.
 */
export default function Categories({ courses }: { courses: Course[] }) {
  return (
    <section aria-labelledby="categories-title" className="ds-section bg-white">
      <div className="ds-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-graphite">
            <span aria-hidden className="h-px w-8 bg-ink" />Learning categories<span aria-hidden className="h-px w-8 bg-ink" />
          </p>
          <h2 id="categories-title" className="mt-5 font-display text-ink text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Find the skills that <Em className="text-graphite">move your work forward</Em></h2>
          <p className="mt-4 text-[17px] leading-relaxed text-graphite">Practical learning, grouped by the outcomes you want at work and in life.</p>
        </div>

        <InView as="ul" step={80} threshold={0.1} className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-3 sm:auto-rows-[240px] sm:gap-4 lg:mt-14 lg:grid-cols-12">
          {CATEGORY_LIST.map((c, i) => {
            const n = coursesIn(c.key, courses).length;
            const big = i === 0;
            return (
              <li key={c.key} className={cx("m-scale min-w-0", SPOT[i])} style={idx(i)}>
                <Link href={`/courses?category=${c.key}#all`} className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] bg-ink p-4 text-white transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_30px_50px_-28px_rgba(20,20,19,0.65)] sm:p-6">
                  <Photo k={c.image} alt="" className="!absolute inset-0" sizes={big ? "(min-width: 1024px) 590px, 100vw" : "(min-width: 1024px) 390px, 50vw"} />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/15 transition-opacity duration-700 group-hover:opacity-90" />
                  {/* a fine frame that draws in on hover */}
                  <span aria-hidden className="pointer-events-none absolute inset-3 scale-[1.04] rounded-[14px] border border-white/0 transition-all duration-500 group-hover:scale-100 group-hover:border-white/45" />

                  <span className="relative flex items-start justify-between gap-2">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-[360deg] sm:h-11 sm:w-11"><Icon name={c.icon} className="h-5 w-5" /></span>
                    <span className="whitespace-nowrap rounded-full border border-white/25 bg-ink/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur">{n ? <>{pad(n)}<span className={big ? "" : "hidden sm:inline"}> {n === 1 ? "programme" : "programmes"}</span></> : "Soon"}</span>
                  </span>

                  <span className="relative block">
                    <span className="flex items-end justify-between gap-3">
                      <h3 className={cx("min-w-0 font-display font-bold leading-[1.15] tracking-[-0.02em]", big ? "text-[26px] sm:text-[40px]" : "break-words text-[16px] sm:text-[19px] xl:text-[22px]")}>{c.title}</h3>
                      <span className={cx("hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-white/40 transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-ink", big ? "sm:grid" : "xl:grid")}><ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" /></span>
                    </span>
                    {big ? (
                      <span className="mt-3 block max-w-md text-[14px] leading-relaxed text-white/80 sm:text-[16px]">{c.desc}</span>
                    ) : (
                      // opens on hover or keyboard focus; always open where there is no pointer to hover with
                      <span className="hidden grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] sm:grid [@media(hover:none)]:grid-rows-[1fr]">
                        <span className="min-h-0 overflow-hidden"><span className="line-clamp-2 block pt-2 text-[13.5px] leading-relaxed text-white/80">{c.desc}</span></span>
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            );
          })}
          <li className="m-scale col-span-2 min-w-0 lg:col-span-4" style={idx(CATEGORY_LIST.length)}>
            <Link href="/courses" className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-ink bg-paper p-6 text-ink transition-colors duration-500 hover:bg-ink hover:text-white">
              <span aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-current opacity-20 transition-transform duration-700 group-hover:scale-150" />
              <span aria-hidden className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-current opacity-20 transition-transform duration-700 group-hover:scale-150" />
              <span className="font-serif text-[56px] font-medium italic leading-none">{pad(courses.length)}</span>
              <span className="flex items-end justify-between gap-3">
                <span>
                  <span className="block font-display text-[22px] font-bold tracking-[-0.02em]">Browse every programme</span>
                  <span className="mt-1 block text-[13.5px] opacity-70">All subjects in one place</span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-colors duration-500 group-hover:bg-white group-hover:text-ink"><ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" /></span>
              </span>
            </Link>
          </li>
        </InView>
      </div>
    </section>
  );
}
