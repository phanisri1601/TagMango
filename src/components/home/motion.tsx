"use client";
import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from "react";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/**
 * Motion toolkit for the homepage. Pairs with the `.m-*` classes in globals.css:
 * a container gets data-in="false" until it scrolls into view, then "true", and children animate with
 * a stagger from their --i index. Everything respects prefers-reduced-motion through CSS.
 */

export function useInView<T extends Element>(threshold = 0.18, once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, once]);
  return [ref, inView] as const;
}

type InViewProps = { as?: "div" | "section" | "ul" | "ol" | "dl" | "header"; className?: string; style?: React.CSSProperties; children: React.ReactNode; threshold?: number; base?: number; step?: number } & Omit<React.HTMLAttributes<HTMLElement>, "style">;

/** Container that flips data-in when visible. `base`/`step` set the stagger timing (ms) for .m-* children. */
export function InView({ as = "div", className, style, children, threshold, base, step, ...rest }: InViewProps) {
  const [ref, inView] = useInView<HTMLElement>(threshold);
  const Tag = as as "div";
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      data-in={inView ? "true" : "false"}
      className={className}
      style={{ ...(base != null ? { ["--m-base" as string]: `${base}ms` } : {}), ...(step != null ? { ["--m-step" as string]: `${step}ms` } : {}), ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}


/**
 * Splits a headline into words that slide up one by one. Strings are split; inline elements (e.g. <Em>) keep
 * their element and have their text split; <br> passes through. Must sit inside an InView container.
 */
export function Words({ children }: { children: React.ReactNode }) {
  let w = 0;
  const split = (node: React.ReactNode): React.ReactNode =>
    Children.map(node, (child) => {
      if (typeof child === "string" || typeof child === "number") {
        return String(child)
          .split(/(\s+)/)
          .map((part, k) =>
            /^\s+$/.test(part) || !part ? (
              part
            ) : (
              <span key={k} className="m-wordwrap">
                <span className="m-wordin" style={{ ["--w" as string]: w++ }}>{part}</span>
              </span>
            )
          );
      }
      if (isValidElement<{ children?: React.ReactNode }>(child)) {
        if (child.type === "br") return child;
        return cloneElement(child, {}, split(child.props.children));
      }
      return child;
    });
  return <>{split(children)}</>;
}

/** Sets --mx/--my (percent) on pointer move, for .m-spot spotlights and tilt. */
export function usePointerVars<T extends HTMLElement>(tilt = 0) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      if (tilt && !reduce) el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * tilt}deg) rotateY(${(x - 0.5) * tilt * 1.2}deg)`;
    };
    const leave = () => {
      if (tilt) el.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [tilt]);
  return ref;
}

/** Card wrapper with pointer spotlight and optional 3D tilt. */
export function Spot({ children, className = "", tilt = 0, dark = false }: { children: React.ReactNode; className?: string; tilt?: number; dark?: boolean }) {
  const ref = usePointerVars<HTMLDivElement>(tilt);
  return (
    <div ref={ref} className={cx("m-spot transition-transform duration-300 ease-out", className)} style={dark ? ({ ["--spot" as string]: "rgba(255,255,255,0.09)" } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}

/** Element pulled gently towards the pointer (magnetic buttons). */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
    };
    const leave = () => (el.style.transform = "");
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);
  return <span ref={ref} className={cx("inline-flex transition-transform duration-300 ease-out", className)}>{children}</span>;
}

/** Counts the numeric part of a value up when it scrolls into view. Keeps prefixes/suffixes ("₹170 Cr+", "20+"). */
export function CountUp({ value, className = "", duration = 1600 }: { value: string; className?: string; duration?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.5);
  const m = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
  const target = m ? Number(m[2].replace(/,/g, "")) : 0;
  const ok = !!m;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !ok) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(target);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration, ok]);
  if (!m) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={cx("tabular-nums", className)} aria-label={value}>
      <span aria-hidden>{m[1]}{Math.round(n).toLocaleString("en-IN")}{m[3]}</span>
    </span>
  );
}

/** Thin page-scroll progress bar pinned under the header. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return <div aria-hidden ref={ref} className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-ink" />;
}

/** Translates its children against the scroll for a parallax drift. */
export function Parallax({ children, speed = 0.12, className = "" }: { children: React.ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const off = (r.top + r.height / 2 - window.innerHeight / 2) * -speed;
      el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, [speed]);
  return <div ref={ref} className={cx("will-change-transform", className)}>{children}</div>;
}

/* ---- Shared with the collaborator's homepage components (SixWeeks, etc.), merged from main ---- */

/** 0 → 1 as the element scrolls past the reading line (65% down the screen). */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return [ref, p] as const;
}

/** Thin reading-progress line across the top of the page. */
export function TopProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <div ref={bar} aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#5c5a55] to-[#e9e6e0]" />;
}
