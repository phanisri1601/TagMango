import Link from "next/link";
import Reveal from "../Reveal";
import { accent, eyebrow } from "./type";

const STEPS = [
  { n: "1", t: "Spot it", lead: "Name the pattern.", d: "Notice the moment it switches on, and what you usually do next. Seeing it clearly is not blame. It is where choice begins.", card: "bg-white text-[#141413]", soft: "text-[#5c5a55]" },
  { n: "2", t: "Call it what it is", lead: "Say what it costs.", d: "In your work, your rest and your relationships. A pattern formed for a good reason. You decide whether it still earns its place.", card: "bg-[#e9e6e0] text-[#141413]", soft: "text-[#5c5a55]" },
  { n: "3", t: "Change what happens next", lead: "Test one move a week.", d: "Small repeats beat big resolutions. You widen the gap between the trigger and your response, a little each week.", card: "bg-[#141413] text-white", soft: "text-white/70" },
];

/** The three-step method. Each card holds at the top while the next one slides over it. */
export default function Method() {
  return (
    <section id="method" className="bg-[#f4f2ed] px-4 pb-24 pt-4 md:pb-32">
      <div className="mx-auto max-w-[1080px]">
        <Reveal className="text-center">
          <p className={`text-[#5c5a55] ${eyebrow}`}>The method</p>
          <h2 className="mt-4 font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Three moves, <span className={accent}>in this order.</span></h2>
        </Reveal>
        <ol className="mt-12 space-y-8 md:space-y-[14vh]">
          {STEPS.map((s, i) => (
            <li key={s.n} className="sticky" style={{ top: `${92 + i * 22}px` }}>
              <article className={`grid min-h-[300px] items-center gap-6 overflow-hidden rounded-[32px] border border-[#141413]/10 p-7 shadow-[0_-18px_50px_-30px_rgba(20,20,19,0.45)] md:min-h-[360px] md:grid-cols-[1fr_1.2fr] md:p-14 ${s.card}`}>
                <div>
                  <span className={`block text-[96px] leading-[0.8] md:text-[170px] ${accent}`}>{s.n}</span>
                </div>
                <div>
                  <h3 className="font-display text-[28px] font-bold leading-tight md:text-[40px]">{s.t}</h3>
                  <p className={`mt-3 text-[24px] md:text-[30px] ${accent}`}>{s.lead}</p>
                  <p className={`mt-4 max-w-md text-[16px] leading-relaxed md:text-[17px] ${s.soft}`}>{s.d}</p>
                </div>
              </article>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center"><Link href="/method" className="inline-flex rounded-full border border-[#141413] px-7 py-3.5 text-[14px] font-semibold transition hover:bg-[#141413] hover:text-white">More about the method</Link></div>
      </div>
    </section>
  );
}
