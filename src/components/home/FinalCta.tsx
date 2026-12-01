"use client";
import Image from "next/image";
import Link from "next/link";
import { useInView } from "./motion";
import { MENTOR, START_HREF } from "@/lib/home/content";
import { photo, type PhotoKey } from "@/lib/media";

/** One picture: a photo from the library, or the mentor's portrait. */
type Pic = PhotoKey | "mentor";

/** Nine columns that make a U around the words. `top` is each column's drop, as a share of its width. */
const COLUMNS: { top: string; pics: Pic[] }[] = [
  { top: "111%", pics: ["journaling", "casualTalk"] },
  { top: "0%", pics: ["onlineStudent", "mentorWindow"] },
  { top: "57%", pics: ["whiteboardPair"] },
  { top: "0%", pics: ["laptopPair"] },
  { top: "57%", pics: ["mentor"] },
  { top: "0%", pics: ["conversation"] },
  { top: "57%", pics: ["headphonesLearner"] },
  { top: "0%", pics: ["facilitator", "studyTogether"] },
  { top: "111%", pics: ["laptopLearner", "mentoring"] },
];
const ALL = COLUMNS.flatMap((c) => c.pics);

function Frame({ pic, className = "" }: { pic: Pic; className?: string }) {
  const src = pic === "mentor" ? MENTOR.photo : photo(pic).src;
  return (
    <div className={`group relative aspect-[123/155] overflow-hidden rounded-md bg-white/10 ${className}`}>
      <Image src={src} alt="" fill sizes="(min-width: 1024px) 140px, 130px" className="object-cover object-top grayscale transition-[filter,transform] duration-700 ease-out group-hover:scale-110 group-hover:grayscale-0" />
    </div>
  );
}

const Corner = ({ className }: { className: string }) => (
  <span aria-hidden className={`absolute h-[7px] w-[7px] ${className}`}>
    <span className="absolute left-0 top-[3px] h-px w-full bg-white/60" />
    <span className="absolute left-[3px] top-0 h-full w-px bg-white/60" />
  </span>
);

const Hook = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300 group-hover/b:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 5v4a4 4 0 0 0 4 4h11M15 9l4 4-4 4" />
  </svg>
);

/** Label that rolls up on hover. */
const Roll = ({ children }: { children: string }) => (
  <span className="relative block h-[1.3em] overflow-hidden whitespace-nowrap leading-[1.3em]">
    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/b:-translate-y-full">{children}</span>
    <span aria-hidden className="absolute inset-x-0 top-full block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/b:-translate-y-full">{children}</span>
  </span>
);

/**
 * Closing call to action. On wide screens the picture columns grow up from their base, starting in the middle and
 * spreading outwards, then the words rise into the space between them. On smaller screens two rows of pictures
 * drift in opposite directions.
 */
export default function FinalCta() {
  const [pictures, picturesIn] = useInView<HTMLDivElement>(0.2);
  const [words, wordsIn] = useInView<HTMLDivElement>(0.2);

  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-graphite pb-20 text-white sm:pb-28">
      {/* the drawing-board frame: side rules, a base line and cross marks */}
      <div aria-hidden className="relative h-16 border-b border-white/15 lg:h-[110px]">
        <span className="absolute inset-y-0 left-2.5 border-l border-white/15 sm:left-[30px]" />
        <span className="absolute inset-y-0 right-2.5 border-r border-white/15 sm:right-[30px]" />
        <Corner className="-bottom-[4px] left-[7px] sm:left-[27px]" />
        <Corner className="-bottom-[4px] right-[7px] sm:right-[27px]" />
      </div>

      {/* wide screens: the U of columns */}
      <div ref={pictures} data-in={picturesIn} aria-hidden className="mx-auto mt-9 hidden w-[calc(100%-80px)] max-w-[1205px] grid-cols-9 items-start gap-3 lg:grid">
        {COLUMNS.map((c, i) => (
          <div key={i} className="fc-col flex flex-col gap-2.5" style={{ paddingTop: c.top, ["--fc-d" as string]: `${Math.abs(i - 4) * 0.1}s` }}>
            {c.pics.map((p) => <Frame key={p} pic={p} />)}
          </div>
        ))}
      </div>

      {/* smaller screens: two endless rows */}
      <div aria-hidden className="mt-8 space-y-3 overflow-hidden lg:hidden">
        {[ALL.slice(0, 7), ALL.slice(6)].map((row, r) => (
          <div key={r} className={`flex w-max ${r ? "fc-right" : "fc-left"}`}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 gap-3 pr-3">
                {row.map((p) => <Frame key={p} pic={p} className="w-[112px] sm:w-[130px]" />)}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div ref={words} data-in={wordsIn} className="relative z-[1] mx-auto mt-10 flex max-w-[640px] flex-col items-center px-5 text-center lg:mt-[calc(-1.62*(min(100vw-80px,1205px)-96px)/9)]">
        <p className="fc-rise inline-flex items-center gap-2 rounded-md bg-white/15 px-3.5 py-2 font-mono text-[12px] font-semibold uppercase tracking-[0.08em]" style={{ ["--fc-d" as string]: "0.2s" }}>
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden><path d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" /></svg>
          Learn, practise, change
        </p>
        <h2 id="cta-title" className="fc-rise mt-5 font-display text-[36px] font-semibold leading-[1.1] tracking-[-0.035em] sm:text-[50px] xl:text-[58px]" style={{ ["--fc-d" as string]: "0.3s" }}>
          Your next learning <br className="hidden sm:block" />journey starts here.
        </h2>
        <p className="fc-rise mt-5 max-w-[440px] text-[16px] leading-relaxed text-white/85" style={{ ["--fc-d" as string]: "0.4s" }}>Take the next step towards your personal and professional growth.</p>
        <div className="fc-rise mt-9 flex flex-col items-center gap-6 sm:flex-row sm:gap-8" style={{ ["--fc-d" as string]: "0.5s" }}>
          <Link href={START_HREF} className="group/b inline-flex items-center gap-3 rounded-md bg-white px-6 py-4 text-[15px] font-semibold text-ink transition-colors hover:bg-paper">
            <Roll>Start Learning Today</Roll>
            <Hook />
          </Link>
          <Link href="/contact" className="group/b inline-flex items-center gap-3 border-b border-white/60 pb-1 font-mono text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors hover:border-white">
            <Roll>Talk to us</Roll>
            <Hook />
          </Link>
        </div>
      </div>
    </section>
  );
}
