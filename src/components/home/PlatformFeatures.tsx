"use client";
import { useEffect, useState } from "react";
import Icon from "./icon";
import { Award, Button, Check, Em, Message, Play, SectionHeader, Video, cx } from "./primitives";
import { InView, useInView } from "./motion";
import { idx } from "./stagger";
import { FEATURES } from "@/lib/home/content";

type Region = "dashboard" | "progress" | "live" | "feedback" | "certificate" | "resources" | "mobile";
const REGION: Region[] = ["dashboard", "progress", "live", "feedback", "certificate", "resources", "mobile"];

/** The learner experience: a feature list driving a preview of the real learner portal's layout (sample content). */
export default function PlatformFeatures() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [secRef, secIn] = useInView<HTMLElement>(0.35, false);
  // cycle through the features while the section is on screen, until the visitor picks one
  useEffect(() => {
    if (!auto || !secIn || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % FEATURES.length), 4500);
    return () => clearInterval(t);
  }, [auto, secIn]);
  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  const r = REGION[active];
  const focus = (k: Region) => (r === "dashboard" || r === "mobile" || r === k ? "opacity-100" : "opacity-35");
  const ring = (k: Region) => (r === k ? "ring-2 ring-ink ring-offset-2 ring-offset-white" : "");

  return (
    <section ref={secRef} aria-labelledby="features-title" className="ds-section bg-white">
      <div className="ds-container grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader
            id="features-title"
            eyebrow="Platform features"
            title={<>Everything you need to <Em className="text-graphite">stay with the work</Em></>}
            description="Your dashboard brings together sessions, recordings, assignments, feedback, resources, progress and completion certificates where applicable."
          />
          <div className="mt-8"><Button href="/programme" variant="secondary" arrow>Explore the learning experience</Button></div>
          <InView as="ul" step={70} base={300} className="mt-10 space-y-1" role="tablist" aria-label="Platform features" aria-orientation="vertical">
            {FEATURES.map((f, i) => {
              const on = i === active;
              return (
                <li key={f.title} role="presentation" className="m-left" style={idx(i)}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="feature-preview"
                    onClick={() => pick(i)}
                    onMouseEnter={() => pick(i)}
                    onFocus={() => pick(i)}
                    className={cx("relative flex w-full overflow-hidden items-start gap-4 rounded-xl px-4 py-3.5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-ink", on ? "bg-paper" : "hover:bg-paper/60")}
                  >
                    {on && auto && <span key={`t${active}`} aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-ink" style={{ animation: "ds-progress 4.5s linear both" }} />}
                    <span className={cx("mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-all duration-300", on && "scale-110", on ? "border-ink bg-ink text-white" : "border-line text-ink")}>
                      <Icon name={f.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <span>
                      <span className="block text-[15.5px] font-semibold text-ink">{f.title}</span>
                      <span className={cx("grid text-[14px] leading-relaxed text-graphite transition-[grid-template-rows,opacity] duration-300", on ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                        <span className="overflow-hidden">{f.desc}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </InView>
        </div>

        {/* Preview */}
        <InView className="lg:col-span-7" threshold={0.2}>
          <div id="feature-preview" role="tabpanel" aria-label={`${FEATURES[active].title} preview`} className="m-scale relative flex h-full min-h-[520px] flex-col justify-center overflow-hidden rounded-[24px] border border-line bg-paper p-4 sm:p-8 lg:sticky lg:top-24 lg:h-auto">
            <div aria-hidden className="ds-dots pointer-events-none absolute inset-0 opacity-60" />
            <div
              aria-hidden
              className={cx(
                "relative mx-auto w-full overflow-hidden border border-line bg-white ds-shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                r === "mobile" ? "max-w-[300px] rounded-[32px] p-4" : "max-w-none rounded-2xl p-5 sm:p-6"
              )}
            >
              {/* top bar */}
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-graphite">Programme portal</p>
                  <p className="mt-0.5 text-[16px] font-semibold text-ink">Welcome back</p>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-mist text-[12px] font-semibold text-ink">You</span>
              </div>

              <div className={cx("mt-5 grid gap-4", r !== "mobile" && "sm:grid-cols-2")}>
                <div className={cx("rounded-xl border border-line p-4 transition-all duration-300 sm:col-span-2", focus("progress"), ring("progress"))}>
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-semibold text-ink">Programme progress</span>
                    <span className="text-graphite">Week 3 of 6</span>
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-mist"><div className="h-full w-1/2 rounded-full bg-ink" /></div>
                  <div className="mt-3 flex gap-1.5">
                    {[1, 2, 3, 4, 5, 6].map((w) => <span key={w} className={cx("h-1.5 flex-1 rounded-full", w <= 3 ? "bg-ink" : "bg-mist")} />)}
                  </div>
                </div>

                <div className={cx("rounded-xl border border-line p-4 transition-all duration-300", focus("live"), ring("live"))}>
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-ink"><Video className="h-4 w-4" /> Live class</div>
                  <p className="mt-2 text-[13px] text-graphite">Week 3 session</p>
                  <div className="mt-3 flex gap-2">
                    <span className="rounded-md bg-ink px-3 py-1.5 text-[12px] font-semibold text-white">Join</span>
                    <span className="inline-flex items-center gap-1 rounded-md border border-line px-3 py-1.5 text-[12px] font-semibold text-ink"><Play className="h-3 w-3" /> Replay</span>
                  </div>
                </div>

                <div className={cx("rounded-xl border border-line p-4 transition-all duration-300", focus("resources"), ring("resources"))}>
                  <p className="text-[13px] font-semibold text-ink">This week&apos;s lesson</p>
                  <ul className="mt-2 space-y-1.5 text-[12.5px] text-graphite">
                    <li className="flex items-center gap-2"><Play className="h-3.5 w-3.5" /> Lesson video</li>
                    <li className="flex items-center gap-2"><span className="h-3.5 w-3.5 rounded-sm border border-graphite/60" /> Notes &amp; files</li>
                    <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5" /> Mark as done</li>
                  </ul>
                </div>

                <div className={cx("rounded-xl border border-line p-4 transition-all duration-300", focus("feedback"), ring("feedback"))}>
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-ink"><Message className="h-4 w-4" /> Assignment feedback</div>
                  <div className="mt-2 space-y-1.5">
                    <span className="block h-2 w-full rounded bg-mist" />
                    <span className="block h-2 w-4/5 rounded bg-mist" />
                    <span className="block h-2 w-3/5 rounded bg-mist" />
                  </div>
                </div>

                <div className={cx("flex items-center gap-3 rounded-xl border border-line p-4 transition-all duration-300", focus("certificate"), ring("certificate"))}>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper text-ink"><Award className="h-5 w-5" /></span>
                  <div>
                    <p className="text-[13px] font-semibold text-ink">Certificate</p>
                    <p className="text-[12px] text-graphite">Unlocks when you finish</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="relative mt-5 text-center text-[12px] text-graphite">Preview of the programme portal layout, with sample content.</p>
          </div>
        </InView>
      </div>
    </section>
  );
}
