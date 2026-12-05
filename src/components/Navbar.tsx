"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { HEADER_LOGO, Logo } from "./ui";
import { ArrowRight, ChevronDown, cx } from "./home/primitives";
import { NAV } from "@/lib/site/facts";

/**
 * Site header: the sitemap groups (About, Programme, Resources, Apply and enrol, Learner login) and one Apply button. Each group
 * opens a short menu on hover, focus or tap. Below 1024px everything moves into a drawer. `light` is kept for older call sites.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Navbar({ light = false }: { light?: boolean }) {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [acc, setAcc] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setDrawer(false); setOpen(null); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); if (drawer) { setDrawer(false); menuBtn.current?.focus(); } } };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [drawer]);
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  const on = (href: string) => path === href || path.startsWith(href + "/");
  const hold = (label: string | null) => { if (timer.current) clearTimeout(timer.current); if (label) setOpen(label); else timer.current = setTimeout(() => setOpen(null), 140); };
  const solid = scrolled || drawer || open !== null;

  return (
    <header className={cx("fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300", solid ? "border-b border-line bg-white/95 shadow-[0_10px_30px_-18px_rgba(20,20,19,0.25)] backdrop-blur-xl" : "border-b border-transparent bg-transparent")}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <nav aria-label="Main" className="ds-container flex h-[var(--header-h)] items-center gap-3 xl:gap-6">
        <Logo dark imageClassName={HEADER_LOGO} />

        <ul className="mx-auto hidden items-center lg:flex xl:gap-1">
          {NAV.map((n) => {
            const sub = "items" in n ? n.items : null;
            const current = on(n.href) || (sub?.some(([, h]) => on(h)) ?? false);
            return (
              <li key={n.label} className="relative" onMouseEnter={() => hold(sub ? n.label : null)} onMouseLeave={() => hold(null)}>
                <div className="flex items-center">
                  <Link href={n.href} aria-current={current ? "page" : undefined} className={cx("relative whitespace-nowrap rounded-lg px-2 py-2 text-[14px] font-medium transition-colors xl:px-3.5 xl:text-[15px]", current ? "text-ink" : "text-graphite hover:text-ink")}>
                    {n.label}
                    <span aria-hidden className={cx("absolute inset-x-2 -bottom-[2px] xl:inset-x-3.5 h-[2px] origin-left bg-ink transition-transform duration-300", current ? "scale-x-100" : "scale-x-0")} />
                  </Link>
                  {sub && (
                    <button type="button" aria-label={`${n.label} menu`} aria-expanded={open === n.label} onClick={() => setOpen(open === n.label ? null : n.label)} className="-ml-2 grid h-8 w-5 place-items-center xl:w-6 text-graphite hover:text-ink">
                      <ChevronDown className={cx("h-3.5 w-3.5 transition-transform duration-300", open === n.label && "rotate-180")} />
                    </button>
                  )}
                </div>
                {sub && (
                  <div className={cx("absolute left-1/2 top-full z-10 w-[290px] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-200", open === n.label ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0")}>
                    <ul className="rounded-2xl border border-line bg-white p-2 shadow-[0_24px_50px_-24px_rgba(20,20,19,0.4)]">
                      {sub.map(([t, h, d]) => (
                        <li key={h}>
                          <Link href={h} className={cx("block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-paper", on(h) && "bg-paper")}>
                            <span className="block text-[14.5px] font-semibold text-ink">{t}</span>
                            <span className="block text-[12.5px] text-graphite">{d}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Link href="/apply" className="m-sheen inline-flex items-center gap-1.5 rounded-[10px] bg-ink px-3.5 py-2.5 text-[14.5px] font-semibold text-white transition-colors hover:bg-black min-[360px]:px-5">
            Apply <ArrowRight className="h-4 w-4" />
          </Link>
          <button ref={menuBtn} type="button" aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer} aria-controls="mobile-nav" onClick={() => setDrawer((v) => !v)} className="grid h-11 w-11 place-items-center rounded-[10px] text-ink transition-colors hover:bg-ink/[0.06] lg:hidden">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path className={cx("origin-center transition-transform duration-300", drawer && "translate-y-[5px] rotate-45")} d="M4 7h16" />
              <path className={cx("transition-opacity duration-200", drawer && "opacity-0")} d="M4 12h16" />
              <path className={cx("origin-center transition-transform duration-300", drawer && "-translate-y-[5px] -rotate-45")} d="M4 17h16" />
            </svg>
          </button>
        </div>
      </nav>

      <div id="mobile-nav" className={cx("absolute inset-x-0 top-full h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain border-t border-line bg-white transition-[opacity,transform,visibility] duration-300 lg:hidden", drawer ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0")}>
        <div className="ds-container py-3">
          <ul className="divide-y divide-line">
            {NAV.map((n) => {
              const sub = "items" in n ? n.items : null;
              return (
                <li key={n.label}>
                  <div className="flex items-center justify-between">
                    <Link href={n.href} className={cx("flex-1 py-4 font-display text-[24px] font-semibold", on(n.href) ? "text-ink" : "text-ink/80")}>{n.label}</Link>
                    {sub && <button type="button" aria-expanded={acc === n.label} aria-label={`Show ${n.label} pages`} onClick={() => setAcc(acc === n.label ? null : n.label)} className="grid h-11 w-11 place-items-center"><ChevronDown className={cx("h-5 w-5 transition-transform duration-300", acc === n.label && "rotate-180")} /></button>}
                  </div>
                  {sub && (
                    <div className={cx("grid transition-[grid-template-rows] duration-300", acc === n.label ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                      <ul className="overflow-hidden pb-1">
                        {sub.map(([t, h]) => <li key={h}><Link href={h} className="block rounded-lg px-2 py-2.5 text-[16px] text-graphite hover:bg-paper hover:text-ink">{t}</Link></li>)}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          <Link href="/apply" className="mt-6 flex h-12 items-center justify-center rounded-[10px] bg-ink text-[15px] font-semibold text-white">Apply</Link>
        </div>
      </div>
    </header>
  );
}
