import Link from "next/link";
import Reveal from "../Reveal";
import { accent, eyebrow } from "./type";

const STEPS = [
  { t: "Pattern Check", tag: "Free · about 5 minutes", d: "Tick what sounds like you and see your result on the spot.", href: "/pattern-check", cta: "Take it" },
  { t: "Masterclass", tag: "Free · live, two hours", d: "Numbered seats, reminders before you join, and a 48-hour replay.", href: "/events", cta: "See dates" },
  { t: "A conversation", tag: "One to one", d: "Talk through your result and whether the programme fits you now.", href: "/apply", cta: "Apply" },
  { t: "The programme", tag: "Six weeks", d: "Live classes, practice, feedback and a certificate at the end.", href: "/enrol", cta: "Enrol" },
];

/** How to begin: four steps joined by a line that draws itself. */
export default function Start() {
  return (
    <section id="journey" className="bg-white px-4 py-20 md:py-28">
      <div className="mx-auto max-w-[1180px]">
        <Reveal className="text-center">
          <p className={`text-[#5c5a55] ${eyebrow}`}>Where to begin</p>
          <h2 className="mt-4 font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Start free. <span className={accent}>Go further when ready.</span></h2>
        </Reveal>
        <div className="relative mt-16">
          <Reveal className="pointer-events-none absolute inset-x-[12%] top-[27px] hidden lg:block"><div className="h-px origin-left bg-[#141413] [animation:draw-line_1.8s_var(--ease-out-expo)_both_0.3s]" /></Reveal>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t}>
                <Reveal delay={i * 0.14} className="h-full">
                  <Link href={s.href} className="group flex h-full flex-col items-center rounded-[28px] px-4 pb-6 text-center transition-colors duration-300 hover:bg-[#f4f2ed]">
                    <span className="relative z-10 grid h-[54px] w-[54px] place-items-center rounded-full border border-[#141413] bg-white font-display text-[17px] font-bold transition duration-500 group-hover:rotate-[360deg] group-hover:bg-[#141413] group-hover:text-white">{i + 1}</span>
                    <h3 className="mt-5 font-display text-[22px] font-bold">{s.t}</h3>
                    <p className={`mt-1 text-[18px] text-[#5c5a55] ${accent}`}>{s.tag}</p>
                    <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-[#5c5a55]">{s.d}</p>
                    <span className="mt-5 text-[14px] font-semibold underline underline-offset-4">{s.cta} <span className="inline-block transition-transform group-hover:translate-x-1.5">→</span></span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
