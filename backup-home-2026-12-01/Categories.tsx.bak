import Link from "next/link";
import Icon from "./icon";
import Photo from "./Photo";
import { ArrowUpRight, SectionHeader, TextLink, cx } from "./primitives";
import { InView, Spot } from "./motion";
import { idx } from "./stagger";
import { CATEGORY_LIST, coursesIn, type Course } from "@/lib/courses/catalog";

/**
 * Learning categories as one ruled editorial grid. Each tile links to /courses filtered by that category,
 * shows how many courses it holds today, and reveals its photograph on hover.
 */
export default function Categories({ courses }: { courses: Course[] }) {
  return (
    <section aria-labelledby="categories-title" className="ds-section bg-white">
      <div className="ds-container">
        <SectionHeader
          id="categories-title"
          eyebrow="Learning categories"
          title={<>Find the skills that move <br className="hidden sm:block" />your work forward</>}
          description="Practical learning, grouped by the outcomes you want at work and in life."
          action={<TextLink href="/courses">All courses</TextLink>}
        />
        <InView as="ul" step={80} className="mt-12 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {CATEGORY_LIST.map((c, i) => {
            const n = coursesIn(c.key, courses).length;
            const big = i === 0;
            return (
              <li key={c.key} className={cx("m-scale bg-white", big && "lg:col-span-2")} style={idx(i)}>
                <Spot className="h-full">
                  <Link href={`/courses?category=${c.key}#all`} className="group relative z-[1] flex h-full min-h-[230px] flex-col overflow-hidden p-7 sm:p-8">
                    <Photo k={c.image} alt="" className="!absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" sizes={big ? "50vw" : "25vw"} />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/20 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                    <div className="relative flex items-start justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-paper text-ink transition-all duration-500 group-hover:rotate-[360deg] group-hover:border-white group-hover:bg-white">
                        <Icon name={c.icon} className="h-[22px] w-[22px]" />
                      </span>
                      <span className="rounded-full bg-paper px-2.5 py-1 text-[12px] font-semibold text-graphite transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white">
                        {n ? `${n} ${n === 1 ? "course" : "courses"}` : "Coming soon"}
                      </span>
                    </div>
                    <h3 className={cx("relative mt-auto pt-8 font-display font-semibold tracking-tight text-ink transition-colors duration-500 group-hover:text-white", big ? "text-[28px]" : "text-[20px]")}>{c.title}</h3>
                    <p className="relative mt-2 text-[15px] leading-relaxed text-graphite transition-colors duration-500 group-hover:text-white/80">{c.desc}</p>
                    <ArrowUpRight className="relative mt-4 h-5 w-5 text-ink transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </Link>
                </Spot>
              </li>
            );
          })}
        </InView>
      </div>
    </section>
  );
}
