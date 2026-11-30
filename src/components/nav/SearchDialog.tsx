"use client";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { cx } from "@/components/home/primitives";
import { CATEGORY_LIST, STATIC_COURSES } from "@/lib/courses/catalog";
import { PATHS } from "@/lib/home/content";

type Hit = { title: string; sub: string; href: string; group: string };

const PAGES: Hit[] = [
  { title: "Home", sub: "Start here", href: "/", group: "Pages" },
  { title: "Explore courses", sub: "Every course, filter and search", href: "/courses", group: "Pages" },
  { title: "THE HUMAN OS™", sub: "The six-week programme", href: "/programme", group: "Pages" },
  { title: "About us", sub: "Story, mission and values", href: "/about", group: "Pages" },
  { title: "Our method", sub: "Notice, name, map, change, hold", href: "/method", group: "Pages" },
  { title: "Learner stories", sub: "Real, named stories", href: "/stories", group: "Pages" },
  { title: "Events & masterclasses", sub: "Free live sessions", href: "/events", group: "Pages" },
  { title: "Blog", sub: "Articles and ideas", href: "/blog", group: "Pages" },
  { title: "Free resource", sub: "The starter guide and Pattern Check", href: "/free-resource", group: "Pages" },
  { title: "Apply", sub: "Tell us where you are", href: "/apply", group: "Pages" },
  { title: "Contact", sub: "Get in touch", href: "/contact", group: "Pages" },
  { title: "Learner login", sub: "Your learner portal", href: "/portal", group: "Pages" },
];

const INDEX: Hit[] = [
  ...PAGES,
  ...STATIC_COURSES.map((c) => ({ title: c.title, sub: `${c.format}${c.duration ? ` · ${c.duration}` : ""}${c.sample ? " · Sample" : ""}`, href: c.href, group: "Courses" })),
  ...CATEGORY_LIST.map((c) => ({ title: c.title, sub: "Category", href: `/courses?category=${c.key}`, group: "Categories" })),
  ...PATHS.map((p) => ({ title: p.title, sub: p.status === "open" ? "Learning path · Enrolling" : "Learning path · Coming soon", href: p.href, group: "Learning paths" })),
];

/** Site search over pages, courses, categories and learning paths. */
export default function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return INDEX.filter((h) => h.group === "Pages").slice(0, 6).concat(INDEX.filter((h) => h.group === "Courses").slice(0, 3));
    return INDEX.filter((h) => `${h.title} ${h.sub} ${h.group}`.toLowerCase().includes(t)).slice(0, 12);
  }, [q]);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setSel(0);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => setSel(0), [q]);

  const go = (h: Hit | undefined) => {
    if (!h) return;
    onClose();
    router.push(h.href);
  };

  if (!open) return null;
  let last = "";
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-ink/40 px-4 pt-[12vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label="Search the site" className="animate-soft-fade w-full max-w-[620px] overflow-hidden rounded-[20px] border border-line bg-white ds-shadow-lg">
        <div className="flex items-center gap-3 border-b border-line px-5">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-graphite" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            ref={input}
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") onClose();
              if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(hits.length - 1, s + 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
              if (e.key === "Enter") { e.preventDefault(); go(hits[sel]); }
            }}
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={hits[sel] ? `hit-${sel}` : undefined}
            placeholder="Search courses, topics and pages"
            className="h-16 flex-1 bg-transparent text-[17px] text-ink outline-none placeholder:text-graphite/70"
          />
          <kbd className="hidden rounded-md border border-line px-2 py-1 text-[11px] font-semibold text-graphite sm:block">Esc</kbd>
        </div>
        <ul id="search-results" role="listbox" className="max-h-[56vh] overflow-y-auto p-2">
          {hits.map((h, i) => {
            const head = h.group !== last ? h.group : "";
            last = h.group;
            return (
              <li key={`${h.group}-${h.href}-${h.title}`} role="presentation">
                {head && <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-graphite">{head}</p>}
                <button
                  id={`hit-${i}`}
                  role="option"
                  aria-selected={i === sel}
                  type="button"
                  onMouseEnter={() => setSel(i)}
                  onClick={() => go(h)}
                  className={cx("flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-left transition-colors", i === sel ? "bg-paper" : "")}
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[15px] font-semibold text-ink">{h.title}</span>
                    <span className="block truncate text-[13px] text-graphite">{h.sub}</span>
                  </span>
                  <svg viewBox="0 0 24 24" className={cx("h-4 w-4 shrink-0 text-ink transition-opacity", i === sel ? "opacity-100" : "opacity-0")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </button>
              </li>
            );
          })}
          {!hits.length && <li className="px-4 py-10 text-center text-[15px] text-graphite">No results for &ldquo;{q}&rdquo;. Try a topic like &ldquo;communication&rdquo; or &ldquo;masterclass&rdquo;.</li>}
        </ul>
      </div>
    </div>
  );
}
