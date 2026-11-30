import Link from "next/link";
import { InView, Words } from "./motion";

/**
 * Design-system primitives for the homepage and shared site chrome.
 * Palette (Brand Book): paper #F4F2ED, mist #E9E6E0, graphite #5C5A55, ink #141413, dark #171716, white.
 * Type: Be Vietnam Pro (display), Inter (UI/body), Cormorant Garamond italic (highlighted words).
 * Radius scale: 10 (controls) / 16 (cards) / 24 (feature panels). Spacing follows Tailwind's 4px scale.
 */

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Highlighted words inside a headline: serif italic in the brand's graphite. */
export function Em({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <em className={cx("font-serif font-medium italic tracking-normal", className)}>{children}</em>;
}

export function Eyebrow({ children, className = "", inverse = false }: { children: React.ReactNode; className?: string; inverse?: boolean }) {
  return (
    <p className={cx("inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.18em]", inverse ? "text-white/60" : "text-graphite", className)}>
      <span aria-hidden className={cx("m-line h-px w-6", inverse ? "bg-white/40" : "bg-graphite/60")} />
      {children}
    </p>
  );
}

/** Section heading: eyebrow line draws, the title rises word by word, description and action fade up after. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  inverse = false,
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  align?: "left" | "center";
  inverse?: boolean;
  id?: string;
}) {
  const center = align === "center";
  return (
    <InView className={cx("flex flex-col gap-6", center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between")}>
      <div className={cx(center ? "max-w-2xl" : "max-w-[640px]")}>
        {eyebrow && <Eyebrow inverse={inverse} className="m-up">{eyebrow}</Eyebrow>}
        <h2 id={id} className={cx("mt-4 font-display text-[32px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[40px] lg:text-[48px]", inverse ? "text-white" : "text-ink")} style={{ ["--m-base" as string]: "120ms" }}>
          <Words>{title}</Words>
        </h2>
        {description && <p className={cx("m-blur mt-4 text-[16px] leading-relaxed sm:text-[17px]", inverse ? "text-white/65" : "text-graphite")} style={{ ["--m-base" as string]: "450ms" }}>{description}</p>}
      </div>
      {action && <div className="m-up shrink-0" style={{ ["--m-base" as string]: "600ms" }}>{action}</div>}
    </InView>
  );
}

type BtnVariant = "primary" | "secondary" | "ghost" | "inverse" | "inverse-outline";
const BTN: Record<BtnVariant, string> = {
  primary: "bg-ink text-white hover:bg-black ds-shadow-sm",
  secondary: "border border-line-strong bg-white text-ink hover:border-ink",
  ghost: "text-ink hover:bg-ink/[0.05]",
  inverse: "bg-paper text-ink hover:bg-white",
  "inverse-outline": "border border-white/25 text-white hover:border-white hover:bg-white/[0.06]",
};
const SIZE = { sm: "h-10 px-4 text-[14px]", md: "h-12 px-6 text-[15px]", lg: "h-14 px-7 text-[16px]" };

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className = "",
  ...rest
}: { href: string; children: React.ReactNode; variant?: BtnVariant; size?: keyof typeof SIZE; arrow?: boolean; className?: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link
      href={href}
      className={cx(
        "group inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.98]",
        BTN[variant],
        SIZE[size],
        className
      )}
      {...rest}
    >
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </Link>
  );
}

export function TextLink({ href, children, inverse = false }: { href: string; children: React.ReactNode; inverse?: boolean }) {
  return (
    <Link href={href} className={cx("group inline-flex items-center gap-1.5 text-[15px] font-semibold underline-offset-4 hover:underline", inverse ? "text-white" : "text-ink")}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

/* ---------------- Icons (24px stroke set) ---------------- */
type IconProps = { className?: string };
const I = ({ className = "h-5 w-5", children }: IconProps & { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {children}
  </svg>
);

export const ArrowRight = (p: IconProps) => <I {...p}><path d="M5 12h14M13 6l6 6-6 6" /></I>;
export const ArrowUpRight = (p: IconProps) => <I {...p}><path d="M7 17 17 7M8 7h9v9" /></I>;
export const ChevronLeft = (p: IconProps) => <I {...p}><path d="m15 6-6 6 6 6" /></I>;
export const ChevronRight = (p: IconProps) => <I {...p}><path d="m9 6 6 6-6 6" /></I>;
export const ChevronDown = (p: IconProps) => <I {...p}><path d="m6 9 6 6 6-6" /></I>;
export const Check = (p: IconProps) => <I {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></I>;
export const Clock = (p: IconProps) => <I {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></I>;
export const Signal = (p: IconProps) => <I {...p}><path d="M5 19v-4M10 19v-8M15 19V8M20 19V4" /></I>;
export const Play = (p: IconProps) => <I {...p}><path d="M8 5.5v13l11-6.5z" /></I>;
export const Code = (p: IconProps) => <I {...p}><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></I>;
export const Briefcase = (p: IconProps) => <I {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></I>;
export const Pen = (p: IconProps) => <I {...p}><path d="M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16l-1 4zM14 6l3 3" /></I>;
export const Megaphone = (p: IconProps) => <I {...p}><path d="M3 10v4a1 1 0 0 0 1 1h3l6 4V5L7 9H4a1 1 0 0 0-1 1zM17 8.5a5 5 0 0 1 0 7M7 15l1.5 5" /></I>;
export const Compass = (p: IconProps) => <I {...p}><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></I>;
export const TrendUp = (p: IconProps) => <I {...p}><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></I>;
export const User = (p: IconProps) => <I {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></I>;
export const Layers = (p: IconProps) => <I {...p}><path d="m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5" /></I>;
export const Target = (p: IconProps) => <I {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></I>;
export const Calendar = (p: IconProps) => <I {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></I>;
export const Chart = (p: IconProps) => <I {...p}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></I>;
export const Award = (p: IconProps) => <I {...p}><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7" /></I>;
export const Phone = (p: IconProps) => <I {...p}><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M11 18.5h2" /></I>;
export const Grid = (p: IconProps) => <I {...p}><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></I>;
export const Video = (p: IconProps) => <I {...p}><rect x="2.5" y="6" width="13" height="12" rx="2" /><path d="m15.5 10 6-3.5v11l-6-3.5" /></I>;
export const Message = (p: IconProps) => <I {...p}><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9.5h8M8 12.5h5" /></I>;
export const Book = (p: IconProps) => <I {...p}><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5zM4 19.5A1.5 1.5 0 0 0 5.5 21H20" /></I>;
export const Search = (p: IconProps) => <I {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></I>;
export const Spark = (p: IconProps) => <I {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></I>;
export const Quote = (p: IconProps) => (
  <svg viewBox="0 0 32 32" className={p.className || "h-8 w-8"} fill="currentColor" aria-hidden><path d="M13 8H7a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h3v1a4 4 0 0 1-4 4v3a7 7 0 0 0 7-7zm15 0h-6a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h3v1a4 4 0 0 1-4 4v3a7 7 0 0 0 7-7z" /></svg>
);

/* ---------------- Cover art ---------------- */
/**
 * Monochrome, editorial cover art for courses and learning paths, generated from a seed so no stock imagery is
 * needed. Replace with real photography by passing `image` where a course has one.
 */
export function CoverArt({ seed = 0, label, dark = true, className = "" }: { seed?: number; label?: string; dark?: boolean; className?: string }) {
  const v = seed % 5;
  const fg = dark ? "rgba(244,242,237,0.9)" : "rgba(20,20,19,0.85)";
  const soft = dark ? "rgba(244,242,237,0.14)" : "rgba(20,20,19,0.1)";
  const bg = dark ? ["#141413", "#1f1e1c", "#2a2926", "#171716", "#3a3833"][v] : ["#e9e6e0", "#f4f2ed", "#dedad2", "#ebe7df", "#d6d1c7"][v];
  return (
    <div className={cx("relative overflow-hidden", className)} style={{ background: bg }} aria-hidden>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        {v === 0 && (
          <>
            {Array.from({ length: 7 }, (_, i) => <circle key={i} cx="330" cy="220" r={40 + i * 34} fill="none" stroke={soft} strokeWidth="1.2" />)}
            <circle cx="330" cy="220" r="40" fill={fg} opacity="0.9" />
          </>
        )}
        {v === 1 && (
          <>
            {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 36} y1="0" x2={i * 36} y2="260" stroke={soft} />)}
            {Array.from({ length: 8 }, (_, i) => <line key={`h${i}`} x1="0" y1={i * 36} x2="400" y2={i * 36} stroke={soft} />)}
            <rect x="216" y="72" width="108" height="108" fill={fg} opacity="0.9" />
            <rect x="252" y="108" width="108" height="108" fill="none" stroke={fg} strokeWidth="1.5" />
          </>
        )}
        {v === 2 && (
          <>
            {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-20 ${40 + i * 16} Q 200 ${-40 + i * 22} 420 ${60 + i * 14}`} fill="none" stroke={i === 6 ? fg : soft} strokeWidth={i === 6 ? 2 : 1.2} />)}
          </>
        )}
        {v === 3 && (
          <>
            {Array.from({ length: 9 }, (_, i) => <rect key={i} x={200 + i * 20} y={200 - i * 18} width="16" height={60 + i * 18} fill={i === 8 ? fg : soft} />)}
          </>
        )}
        {v === 4 && (
          <>
            <path d="M0 260 L400 40 L400 260 Z" fill={soft} />
            <path d="M120 260 L400 110 L400 260 Z" fill={soft} />
            <circle cx="300" cy="80" r="26" fill={fg} opacity="0.9" />
          </>
        )}
      </svg>
      {label && (
        <span className="absolute bottom-4 left-5 font-serif text-[56px] font-medium italic leading-none" style={{ color: fg }}>
          {label}
        </span>
      )}
    </div>
  );
}
