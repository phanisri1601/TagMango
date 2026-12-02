"use client";
import Link from "next/link";
import { useState } from "react";
import Reveal from "../Reveal";
import { accent, eyebrow } from "./type";

const QA: [string, string][] = [
  ["What is the Pattern Check?", "A short online form with four patterns and four statements under each. You tick what sounds like you, add your name, email and WhatsApp number, and see a scored result. Your answers are used to prepare for any conversation that follows."],
  ["Is this therapy?", "No. It is coaching that supports reflection and growth. When something needs a clinician, you are pointed to one."],
  ["How does the free masterclass work?", "You reserve a seat for a live two-hour session. You receive a confirmation, reminders before it starts, and a replay for 48 hours. It runs in a built-in video room, so there is nothing to install."],
  ["What happens after I pay?", "You pay through Razorpay by card, UPI or net banking and receive a receipt and invoice. Your programme portal opens with the kick-off date, pre-work, live class links and assignments."],
  ["What if I miss a live class?", "The replay is shared with you, with a gentle reminder to catch up."],
  ["Do I get a certificate?", "Yes, when you complete the lessons and assignments. It carries your registered name and a code anyone can use to verify it."],
  ["Will you keep messaging me?", "WhatsApp messages go only to people who ticked the opt-in box, and every email has an unsubscribe link."],
];

export default function Questions() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="bg-[#f4f2ed] px-4 py-20 md:py-28">
      <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className={`text-[#5c5a55] ${eyebrow}`}>Questions</p>
          <h2 className="mt-4 font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">Before <span className={accent}>you ask.</span></h2>
          <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-[#5c5a55]">Something else on your mind? <Link href="/contact" className="font-semibold text-[#141413] underline underline-offset-4">Write to us</Link>.</p>
        </Reveal>
        <div>
          {QA.map(([q, a], i) => {
            const on = open === i;
            return (
              <Reveal key={q} delay={Math.min(i, 4) * 0.05}>
                <div className="border-b border-[#141413]/15">
                  <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="flex w-full items-center justify-between gap-5 py-6 text-left font-display text-[18px] font-bold md:text-[22px]">
                    {q}
                    <span aria-hidden className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#141413] text-[20px] font-normal transition duration-500 ${on ? "rotate-45 bg-[#141413] text-white" : ""}`}>+</span>
                  </button>
                  <div className={`grid transition-all duration-500 [transition-timing-function:var(--ease-out-expo)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden"><p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-[#5c5a55]">{a}</p></div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
