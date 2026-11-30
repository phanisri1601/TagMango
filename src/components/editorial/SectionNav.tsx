"use client";
import { useEffect, useState } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/**
 * Sticky in-page navigation. Highlights the section currently in view and slides its indicator to it.
 * Hidden on small screens, where the page is short enough to scroll.
 */
export default function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    els.forEach((e) => io.observe(e));
    const onScroll = () => {
      const first = els[0];
      const last = els[els.length - 1];
      if (!first || !last) return;
      setShow(first.getBoundingClientRect().top < window.innerHeight * 0.25 && last.getBoundingClientRect().bottom > window.innerHeight * 0.4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className={cx(
        "fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 rounded-full border border-line bg-white/90 p-1.5 ds-shadow-lg backdrop-blur-xl transition-all duration-500 lg:block",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      )}
    >
      <ul className="flex items-center gap-1">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "true" : undefined}
              className={cx("block whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all duration-300", active === i.id ? "bg-ink text-white" : "text-graphite hover:bg-paper hover:text-ink")}
            >
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
