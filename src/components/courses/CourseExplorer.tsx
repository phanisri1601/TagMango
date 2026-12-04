"use client";
import { useEffect, useMemo, useState } from "react";
import { cx } from "@/components/home/primitives";
import { InView } from "@/components/home/motion";
import { CATEGORY_LIST, type CategoryKey, type Course, type Level } from "@/lib/courses/catalog";
import CourseCard from "./CourseCard";

const LEVELS: Level[] = ["Beginner", "Intermediate", "Advanced", "All levels"];
const PAGE = 9;

/** Search + filters over the real course list. Category and query are mirrored in the URL so results can be shared. */
export default function CourseExplorer({ courses, initialCategory }: { courses: Course[]; initialCategory?: string }) {
  const valid = CATEGORY_LIST.some((c) => c.key === initialCategory) ? (initialCategory as CategoryKey) : "all";
  const [cat, setCat] = useState<CategoryKey | "all">(valid);
  const [level, setLevel] = useState<Level | "all">("all");
  const [format, setFormat] = useState<string>("all");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);

  const formats = useMemo(() => [...new Set(courses.map((c) => c.format))], [courses]);
  const levels = useMemo(() => LEVELS.filter((l) => courses.some((c) => c.level === l)), [courses]);
  const cats = useMemo(() => CATEGORY_LIST.filter((c) => courses.some((x) => x.category === c.key)), [courses]);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return courses.filter(
      (c) =>
        (cat === "all" || c.category === cat) &&
        (level === "all" || c.level === level) &&
        (format === "all" || c.format === format) &&
        (!t || `${c.title} ${c.desc} ${c.format} ${c.level}`.toLowerCase().includes(t))
    );
  }, [courses, cat, level, format, q]);

  useEffect(() => setShown(PAGE), [cat, level, format, q]);
  useEffect(() => {
    const u = new URL(window.location.href);
    if (cat === "all") u.searchParams.delete("category"); else u.searchParams.set("category", cat);
    if (q.trim()) u.searchParams.set("q", q.trim()); else u.searchParams.delete("q");
    window.history.replaceState(null, "", u.toString());
  }, [cat, q]);
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("q");
    if (p) setQ(p);
  }, []);

  const reset = () => { setCat("all"); setLevel("all"); setFormat("all"); setQ(""); };
  const chip = (on: boolean) => cx("shrink-0 rounded-full border px-4 py-2 text-[14px] font-semibold transition-all duration-200", on ? "border-ink bg-ink text-white" : "border-line-strong bg-white text-ink hover:border-ink");
  const select = "h-12 rounded-[10px] border border-line-strong bg-white px-3 text-[14.5px] text-ink outline-none focus:border-ink";

  return (
    <div>
      {/* controls */}
      <div className="sticky top-[var(--header-h)] z-30 -mx-5 border-b border-line bg-paper/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:px-8 xl:-mx-10 xl:px-10">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search courses</span>
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-graphite" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses" className="h-12 w-full rounded-[10px] border border-line-strong bg-white pl-12 pr-4 text-[15px] text-ink outline-none transition focus:border-ink" />
          </label>
          <div className="flex gap-3">
            <label className="flex-1 lg:flex-none"><span className="sr-only">Level</span>
              <select value={level} onChange={(e) => setLevel(e.target.value as Level | "all")} className={cx(select, "w-full")}>
                <option value="all">All levels</option>
                {levels.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </label>
            <label className="flex-1 lg:flex-none"><span className="sr-only">Format</span>
              <select value={format} onChange={(e) => setFormat(e.target.value)} className={cx(select, "w-full")}>
                <option value="all">All formats</option>
                {formats.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div role="group" aria-label="Category" className="ds-track mt-3 flex gap-2 overflow-x-auto pb-1">
          <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className={chip(cat === "all")}>All</button>
          {cats.map((c) => (
            <button key={c.key} type="button" aria-pressed={cat === c.key} onClick={() => setCat(c.key)} className={chip(cat === c.key)}>{c.title}</button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="mt-8 text-[14px] text-graphite">
        {list.length} {list.length === 1 ? "course" : "courses"}
        {cat !== "all" && <> in <span className="font-semibold text-ink">{CATEGORY_LIST.find((c) => c.key === cat)?.title}</span></>}
        {q.trim() && <> matching &ldquo;{q.trim()}&rdquo;</>}
      </p>

      {list.length ? (
        <InView key={`${cat}${level}${format}${q}`} as="ul" step={60} threshold={0} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.slice(0, shown).map((c, i) => (
            <li key={c.slug} className="m-up h-full" style={{ ["--i" as string]: i % PAGE }}>
              <CourseCard c={c} />
            </li>
          ))}
        </InView>
      ) : (
        <div className="mt-8 rounded-[24px] border border-dashed border-line-strong bg-white/60 p-10 text-center">
          <p className="font-serif text-[28px] italic text-ink">No courses match those filters.</p>
          <button type="button" onClick={reset} className="mt-5 inline-flex h-11 items-center rounded-[10px] bg-ink px-5 text-[14.5px] font-semibold text-white">Clear filters</button>
        </div>
      )}

      {list.length > shown && (
        <div className="mt-12 flex flex-col items-center gap-3">
          <p className="text-[14px] text-graphite">Showing {shown} of {list.length}</p>
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="inline-flex h-12 items-center rounded-[10px] border border-line-strong bg-white px-6 text-[15px] font-semibold text-ink transition hover:border-ink hover:bg-ink hover:text-white">Load more courses</button>
        </div>
      )}
    </div>
  );
}
