"use client";
import Link from "next/link";
import Icon from "@/components/home/icon";
import Photo from "@/components/home/Photo";
import { ArrowRight, cx } from "@/components/home/primitives";
import { CATEGORY_LIST, REAL_COURSES, STATIC_COURSES, coursesIn } from "@/lib/courses/catalog";
import { PATHS } from "@/lib/home/content";

/**
 * Explore Courses mega menu: categories (with live counts), the featured programme, free ways to start,
 * learning paths, and a View all CTA. Rendered inside the header; open/close is controlled by the Navbar.
 */
export default function MegaMenu({ onNavigate }: { onNavigate: () => void }) {
  const featured = REAL_COURSES[0];
  const free = REAL_COURSES.filter((c) => c.free);
  const recommended = STATIC_COURSES.filter((c) => c.sample && (c.isNew || c.featured)).slice(0, 2);
  return (
    <div className="ds-container grid gap-8 py-8 lg:grid-cols-12">
      {/* Categories */}
      <div className="lg:col-span-4">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-graphite">Browse by category</p>
        <ul className="mt-4 grid grid-cols-1 gap-1">
          {CATEGORY_LIST.map((c, i) => {
            const n = coursesIn(c.key).length;
            return (
              <li key={c.key} className="animate-soft-fade" style={{ ["--delay" as string]: `${i * 30}ms` }}>
                <Link href={`/courses?category=${c.key}`} onClick={onNavigate} className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-paper">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-white text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white"><Icon name={c.icon} className="h-[18px] w-[18px]" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14.5px] font-semibold text-ink">{c.title}</span>
                    <span className="block truncate text-[12.5px] text-graphite">{c.desc}</span>
                  </span>
                  {n > 0 && <span className="rounded-full bg-paper px-2 py-0.5 text-[11.5px] font-semibold text-graphite">{n}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Featured + free */}
      <div className="lg:col-span-5">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-graphite">Featured course</p>
        <Link href={featured.href} onClick={onNavigate} className="group mt-4 grid grid-cols-[150px_1fr] overflow-hidden rounded-2xl border border-line bg-white transition-all hover:border-ink hover:ds-shadow">
          <Photo k="mentor" alt="" className="h-full min-h-[150px]" sizes="150px" imgClassName="object-[50%_18%]" />
          <span className="flex flex-col p-5">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-graphite">{featured.format} · {featured.duration}</span>
            <span className="mt-1.5 font-display text-[20px] font-bold tracking-tight text-ink">{featured.title}</span>
            <span className="mt-1.5 line-clamp-2 text-[13.5px] leading-relaxed text-graphite">{featured.desc}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-3 text-[13.5px] font-semibold text-ink">Course details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </span>
        </Link>
        <p className="mt-6 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-graphite">Free to start</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {free.map((c) => (
            <li key={c.slug}>
              <Link href={c.href} onClick={onNavigate} className="group flex items-center gap-3 rounded-xl border border-line bg-white p-2 pr-3 transition-colors hover:border-ink">
                <Photo k={c.image} alt="" className="h-14 w-16 shrink-0 rounded-lg" sizes="64px" />
                <span className="min-w-0">
                  <span className="block truncate text-[14px] font-semibold text-ink">{c.title}</span>
                  <span className="block text-[12.5px] text-graphite">{c.duration} · Free</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {recommended.length > 0 && (
          <>
            <p className="mt-6 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-graphite">Recommended <span className="ml-1 rounded bg-[#fff4c2] px-1.5 py-0.5 text-[10px] text-[#5a4a00]">Sample</span></p>
            <ul className="mt-3 space-y-1">
              {recommended.map((c) => (
                <li key={c.slug}><Link href={c.href} onClick={onNavigate} className="m-underline text-[14px] text-ink">{c.title}</Link></li>
              ))}
            </ul>
          </>
        )}
      </div>

      {/* Paths + CTA */}
      <div className="flex flex-col lg:col-span-3">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-graphite">Learning paths</p>
        <ul className="mt-4 space-y-1">
          {PATHS.map((p) => (
            <li key={p.title}>
              <Link href={p.href} onClick={onNavigate} className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-paper">
                <span className="text-[14.5px] font-semibold text-ink">{p.title}</span>
                <span className={cx("rounded-full px-2 py-0.5 text-[11px] font-semibold", p.status === "open" ? "bg-ink text-white" : "bg-paper text-graphite")}>{p.status === "open" ? "Enrolling" : "Soon"}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative mt-6 overflow-hidden rounded-2xl bg-ink p-5 text-white lg:mt-auto">
          <p className="font-display text-[18px] font-semibold leading-snug">Every course, in one place.</p>
          <p className="mt-1 text-[13px] text-white/60">Search and filter by category, level and format.</p>
          <Link href="/courses" onClick={onNavigate} className="mt-4 inline-flex h-10 items-center gap-2 rounded-[10px] bg-white px-4 text-[14px] font-semibold text-ink transition hover:bg-paper">
            View all courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
