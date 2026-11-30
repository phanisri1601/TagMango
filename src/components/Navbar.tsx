"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "./ui";
import { ArrowRight, ChevronDown, cx } from "./home/primitives";
import Icon from "./home/icon";
import MegaMenu from "./nav/MegaMenu";
import SearchDialog from "./nav/SearchDialog";
import { AUTH, NAV } from "@/lib/home/content";
import { CATEGORY_LIST } from "@/lib/courses/catalog";

/**
 * Site header shared by every public page: sticky, transparent at the top and solid with a soft shadow once
 * scrolled; Explore Courses opens a mega menu (hover or click, Esc to close); search opens with the icon,
 * Ctrl/⌘+K or "/". Below 1280px it collapses into a full-height drawer with expandable course categories.
 * `light` is kept for the existing call sites.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Navbar({ light = false }: { light?: boolean }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [mega, setMega] = useState(false);
  const [search, setSearch] = useState(false);
  const [cats, setCats] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const megaBtn = useRef<HTMLButtonElement>(null);
  const hoverT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setDrawer(false);
    setMega(false);
  }, [path]);

  // global shortcuts: Ctrl/⌘+K or "/" opens search; Esc closes menus
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((e.target as HTMLElement)?.tagName || "");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === "Escape") {
        if (mega) { setMega(false); megaBtn.current?.focus(); }
        if (drawer) { setDrawer(false); menuBtn.current?.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega, drawer]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  const openMega = useCallback(() => { if (hoverT.current) clearTimeout(hoverT.current); setMega((v) => { if (!v) openedAt.current = Date.now(); return true; }); }, []);
  const closeMegaSoon = useCallback(() => { if (hoverT.current) clearTimeout(hoverT.current); hoverT.current = setTimeout(() => setMega(false), 160); }, []);

  const active = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(href + "/") || (href === "/courses" && path === "/programme"));
  const solid = scrolled || mega || drawer;

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
          solid ? "border-b border-line bg-white/95 shadow-[0_10px_30px_-18px_rgba(20,20,19,0.25)] backdrop-blur-xl" : "border-b border-transparent bg-transparent"
        )}
        onMouseLeave={closeMegaSoon}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <nav aria-label="Main" className="ds-container flex h-[72px] items-center gap-6">
          <Logo dark src="/NR%20-%20Logo%20(2)-Photoroom.png" imageClassName="w-[124px] sm:w-[140px]" />

          <ul className="mx-auto hidden items-center gap-0.5 xl:flex">
            {NAV.map((n) => {
              const on = active(n.href);
              const cls = cx("relative flex items-center gap-1 rounded-lg px-3 py-2 text-[14.5px] font-medium transition-colors duration-200", on || ("mega" in n && mega) ? "text-ink" : "text-graphite hover:text-ink");
              const bar = <span aria-hidden className={cx("absolute inset-x-3 -bottom-[3px] h-[2px] origin-left rounded-full bg-ink transition-transform duration-300", on ? "scale-x-100" : "scale-x-0")} />;
              if ("mega" in n) {
                return (
                  <li key={n.label} onMouseEnter={openMega}>
                    <button ref={megaBtn} type="button" aria-expanded={mega} aria-controls="mega-menu" onClick={() => setMega((v) => { if (v && Date.now() - openedAt.current < 500) return true; if (!v) openedAt.current = Date.now(); return !v; })} className={cls}>
                      {n.label}
                      <ChevronDown className={cx("h-3.5 w-3.5 transition-transform duration-300", mega && "rotate-180")} />
                      {bar}
                    </button>
                  </li>
                );
              }
              return (
                <li key={n.label} onMouseEnter={closeMegaSoon}>
                  <Link href={n.href} aria-current={on ? "page" : undefined} className={cls}>
                    {n.label}
                    {bar}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-1.5 xl:ml-0">
            <button type="button" onClick={() => setSearch(true)} aria-label="Search (Ctrl+K)" className="group grid h-11 w-11 place-items-center rounded-[10px] text-ink transition-colors hover:bg-ink/[0.06]">
              <svg viewBox="0 0 24 24" className="h-5 w-5 transition-transform group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </button>
            <Link href={AUTH.login} className="hidden rounded-[10px] px-4 py-2.5 text-[14.5px] font-semibold text-ink transition-colors hover:bg-ink/[0.06] sm:inline-flex">Log in</Link>
            <Link href={AUTH.signup} className="m-sheen hidden items-center gap-1.5 rounded-[10px] bg-ink px-5 py-2.5 text-[14.5px] font-semibold text-white ds-shadow-sm transition-colors hover:bg-black sm:inline-flex">
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              ref={menuBtn}
              type="button"
              aria-label={drawer ? "Close menu" : "Open menu"}
              aria-expanded={drawer}
              aria-controls="mobile-nav"
              onClick={() => setDrawer((v) => !v)}
              className="grid h-11 w-11 place-items-center rounded-[10px] text-ink transition-colors hover:bg-ink/[0.06] xl:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <path className={cx("origin-center transition-transform duration-300", drawer && "translate-y-[5px] rotate-45")} d="M4 7h16" />
                <path className={cx("transition-opacity duration-200", drawer && "opacity-0")} d="M4 12h16" />
                <path className={cx("origin-center transition-transform duration-300", drawer && "-translate-y-[5px] -rotate-45")} d="M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Mega menu (desktop) */}
        <div
          id="mega-menu"
          onMouseEnter={openMega}
          className={cx(
            "absolute inset-x-0 top-full hidden origin-top border-b border-line bg-white shadow-[0_30px_60px_-30px_rgba(20,20,19,0.35)] transition-[opacity,transform,visibility] duration-300 xl:block",
            mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          )}
        >
          {mega && <MegaMenu onNavigate={() => setMega(false)} />}
        </div>

        {/* Drawer (mobile / tablet) */}
        <div
          id="mobile-nav"
          className={cx(
            "absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-t border-line bg-white transition-[opacity,transform,visibility] duration-300 xl:hidden",
            drawer ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          )}
        >
          <div className="ds-container flex min-h-full flex-col py-5">
            <button type="button" onClick={() => { setDrawer(false); setSearch(true); }} className="mb-4 flex h-12 items-center gap-3 rounded-[12px] border border-line bg-paper px-4 text-left text-[15px] text-graphite">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              Search courses and pages
            </button>
            <ul className="divide-y divide-line">
              {NAV.map((n) =>
                "mega" in n ? (
                  <li key={n.label}>
                    <div className="flex items-center justify-between">
                      <Link href="/courses" className="flex-1 py-4 text-[18px] font-semibold text-ink">{n.label}</Link>
                      <button type="button" aria-expanded={cats} aria-controls="drawer-cats" aria-label="Show course categories" onClick={() => setCats((v) => !v)} className="grid h-11 w-11 place-items-center rounded-[10px] text-ink hover:bg-paper">
                        <ChevronDown className={cx("h-5 w-5 transition-transform duration-300", cats && "rotate-180")} />
                      </button>
                    </div>
                    <div id="drawer-cats" className={cx("grid transition-[grid-template-rows] duration-300", cats ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                      <ul className="overflow-hidden">
                        {CATEGORY_LIST.map((c) => (
                          <li key={c.key}>
                            <Link href={`/courses?category=${c.key}`} className="flex items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] text-graphite hover:bg-paper hover:text-ink">
                              <Icon name={c.icon} className="h-[18px] w-[18px]" /> {c.title}
                            </Link>
                          </li>
                        ))}
                        <li className="pb-3 pt-1"><Link href="/courses" className="inline-flex items-center gap-1.5 px-2 text-[15px] font-semibold text-ink">View all courses <ArrowRight className="h-4 w-4" /></Link></li>
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={n.label}>
                    <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={cx("flex items-center justify-between py-4 text-[18px] font-semibold", active(n.href) ? "text-ink" : "text-ink/80")}>
                      {n.label}
                      {active(n.href) && <span className="h-2 w-2 rounded-full bg-ink" />}
                    </Link>
                  </li>
                )
              )}
            </ul>
            <div className="mt-auto grid gap-3 pt-8 sm:grid-cols-2">
              <Link href={AUTH.login} className="flex h-12 items-center justify-center rounded-[10px] border border-line-strong text-[15px] font-semibold text-ink">Log in</Link>
              <Link href={AUTH.signup} className="flex h-12 items-center justify-center rounded-[10px] bg-ink text-[15px] font-semibold text-white">Get started</Link>
            </div>
          </div>
        </div>
      </header>

      {/* dim the page under the open mega menu */}
      <div aria-hidden onClick={() => setMega(false)} className={cx("fixed inset-0 z-40 hidden bg-ink/20 backdrop-blur-[2px] transition-opacity duration-300 xl:block", mega ? "opacity-100" : "pointer-events-none opacity-0")} />

      <SearchDialog open={search} onClose={() => setSearch(false)} />
    </>
  );
}
