"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import Icon from "./icon";
import { InView } from "./motion";
import { ArrowRight, Em, SectionHeader, TextLink, cx } from "./primitives";
import CourseCard from "@/components/courses/CourseCard";
import { CATEGORY_LIST, coursesIn, type Course } from "@/lib/courses/catalog";

/**
 * Homepage course discovery: Featured / New / Free tabs over the real catalogue (plus dev-only samples),
 * laid out as one large feature card and a varied supporting column, with category shortcuts below.
 * There is no engagement data, so there is deliberately no "Popular" tab.
 */
export default function CourseDiscovery({ courses }: { courses: Course[] }) {
  const tabs = useMemo(() => {
    const t: { key: string; label: string; list: Course[] }[] = [
      { key: "featured", label: "Featured", list: [...courses.filter((c) => c.featured), ...courses.filter((c) => !c.featured)] },
      { key: "new", label: "New", list: courses.filter((c) => c.isNew) },
      { key: "free", label: "Free to start", list: courses.filter((c) => c.free) },
    ];
    return t.filter((x) => x.list.length);
  }, [courses]);
  const [tab, setTab] = useState(tabs[0]?.key);
  const list = (tabs.find((t) => t.key === tab) || tabs[0])?.list || [];
  const [lead, ...rest] = list;

  return (
    <section id="courses" aria-labelledby="courses-title" className="ds-section bg-paper">
      <div className="ds-container">
        <SectionHeader
          id="courses-title"
          eyebrow="Course discovery"
          title={<>Start with a course built to <Em className="text-graphite">change how you work</Em></>}
          description="Expert-led programmes, live sessions and free ways in. Pick where you want to begin."
          action={<TextLink href="/courses">Explore all courses</TextLink>}
        />

        <div role="tablist" aria-label="Course lists" className="mt-10 inline-flex rounded-full border border-line bg-white p-1">
          {tabs.map((t) => (
            <button key={t.key} type="button" role="tab" aria-selected={tab === t.key} onClick={() => setTab(t.key)} className={cx("rounded-full px-5 py-2 text-[14px] font-semibold transition-all duration-300", tab === t.key ? "bg-ink text-white" : "text-graphite hover:text-ink")}>
              {t.label} <span className={cx("ml-1 text-[12px]", tab === t.key ? "text-white/60" : "text-graphite/70")}>{t.list.length}</span>
            </button>
          ))}
        </div>

        {lead && (
          <InView key={tab} threshold={0} step={90} className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12" role="tabpanel">
            <div className="m-scale h-full min-w-0 lg:col-span-7"><CourseCard c={lead} variant="feature" stacked sizes="(min-width: 1024px) 58vw, 100vw" /></div>
            <div className="grid min-w-0 grid-cols-1 gap-4 lg:col-span-5">
              {rest.slice(0, 1).map((c) => <div key={c.slug} className="m-up" style={{ ["--i" as string]: 1 }}><CourseCard c={c} /></div>)}
              <ul className="space-y-3">
                {rest.slice(1, 4).map((c, i) => <li key={c.slug} className="m-up" style={{ ["--i" as string]: i + 2 }}><CourseCard c={c} variant="compact" /></li>)}
              </ul>
            </div>
          </InView>
        )}

        <div className="mt-14 border-t border-line pt-8">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-graphite">Browse by category</p>
          <ul className="ds-track mt-4 flex gap-2 overflow-x-auto pb-1">
            {CATEGORY_LIST.map((c) => {
              const n = coursesIn(c.key, courses).length;
              return (
                <li key={c.key} className="shrink-0">
                  <Link href={`/courses?category=${c.key}#all`} className="group inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-4 py-2.5 text-[14px] font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white">
                    <Icon name={c.icon} className="h-4 w-4" /> {c.title}
                    {n > 0 && <span className="rounded-full bg-paper px-1.5 text-[11.5px] text-graphite transition group-hover:bg-white/15 group-hover:text-white">{n}</span>}
                  </Link>
                </li>
              );
            })}
            <li className="shrink-0"><Link href="/courses" className="inline-flex items-center gap-1.5 px-3 py-2.5 text-[14px] font-semibold text-ink">All courses <ArrowRight className="h-4 w-4" /></Link></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
