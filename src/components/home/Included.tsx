import Reveal from "../Reveal";
import { accent, eyebrow } from "./type";

const Card = ({ title, text, children, className = "", delay = 0, dark = false }: { title: string; text: string; children: React.ReactNode; className?: string; delay?: number; dark?: boolean }) => (
  <Reveal delay={delay} className={className}>
    <article className={`group flex h-full flex-col overflow-hidden rounded-[28px] border p-6 transition duration-500 [transition-timing-function:var(--ease-out-expo)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-34px_rgba(20,20,19,0.55)] sm:p-7 ${dark ? "on-dark border-[#141413] bg-[#141413] text-white" : "border-[#141413]/10 bg-white"}`}>
      <div aria-hidden className="flex min-h-[150px] flex-1 items-center justify-center">{children}</div>
      <h3 className="mt-5 font-display text-[21px] font-bold">{title}</h3>
      <p className={`mt-2 text-[14.5px] leading-relaxed ${dark ? "text-white/65" : "text-[#5c5a55]"}`}>{text}</p>
    </article>
  </Reveal>
);

const bar = (w: string, d: number) => <span className="block h-2 overflow-hidden rounded-full bg-[#e9e6e0]"><span className="animate-fill block h-full rounded-full bg-[#141413]" style={{ width: w, ["--delay" as string]: `${d}s` }} /></span>;

/** What a learner gets, shown as small moving previews. The previews are illustrations, not real records. */
export default function Included() {
  return (
    <section id="included" className="bg-[#f4f2ed] px-4 py-20 md:py-28">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <p className={`text-[#5c5a55] ${eyebrow}`}>Inside the six weeks</p>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.02em]">You are not left <span className={accent}>to do it alone.</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-6">
          <Card dark className="md:col-span-3" title="Live classes" text="A join link waits in your portal, and reminders arrive before every session. No extra app to install.">
            <div className="w-full max-w-[320px] rounded-2xl bg-white/[0.07] p-4">
              <div className="flex items-center gap-2 text-[12px] text-white/60"><span className="animate-glow h-2 w-2 rounded-full bg-white" />Live class</div>
              <p className="mt-2 text-[17px] font-semibold">Week 4 · The pause</p>
              <div className="mt-3 flex items-center justify-between"><div className="flex -space-x-2">{["#f4f2ed", "#cfcbc2", "#a29e95", "#77746d"].map((c) => <span key={c} className="h-7 w-7 rounded-full border-2 border-[#1f1f1d]" style={{ background: c }} />)}</div><span className="rounded-full bg-[#f4f2ed] px-4 py-1.5 text-[12.5px] font-semibold text-[#141413] transition group-hover:scale-105">Join</span></div>
            </div>
          </Card>
          <Card delay={0.1} className="md:col-span-3" title="Lessons and assignments" text="One focused week at a time, with videos, readings and a small practice to try in real life.">
            <div className="w-full max-w-[320px] space-y-4">
              {[["See the pattern", "100%"], ["Trace where it starts", "72%"], ["What it protects", "35%"]].map(([l, w], i) => <div key={l}><div className="mb-1.5 flex justify-between text-[13px]"><span>{l}</span><span className="text-[#5c5a55]">{w}</span></div>{bar(w, i * 0.35)}</div>)}
            </div>
          </Card>
          <Card className="md:col-span-2" title="Written feedback" text="Hand in your practice and get a written response on it.">
            <div className="w-full space-y-2.5 text-[13px]">
              <p className="animate-float ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#e9e6e0] px-4 py-2.5">I paused before saying yes.</p>
              <p className={`animate-float w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-[#141413] px-4 py-2.5 text-[17px] text-white ${accent}`} style={{ animationDelay: "1.2s" }}>What did you notice in that gap?</p>
            </div>
          </Card>
          <Card delay={0.1} className="md:col-span-2" title="Replays and a nudge" text="Miss a class and the replay finds you, with a gentle reminder to catch up.">
            <div className="relative grid h-[110px] w-[180px] place-items-center rounded-2xl bg-[#141413]">
              <span className="animate-ping absolute h-12 w-12 rounded-full border border-white/40" />
              <span className="relative grid h-12 w-12 place-items-center rounded-full bg-[#f4f2ed] pl-1 text-[#141413] transition group-hover:scale-110">▶</span>
            </div>
          </Card>
          <Card delay={0.2} className="md:col-span-2" title="Certificate and retest" text="Finish, retake the Pattern Check, and receive a certificate anyone can verify.">
            <div className="w-[220px] rotate-[-4deg] rounded-lg border-2 border-[#141413] bg-[#f4f2ed] p-3 text-center shadow-lg transition duration-500 group-hover:rotate-0 group-hover:scale-105">
              <p className="text-[8px] uppercase tracking-[0.3em] text-[#5c5a55]">Certificate of completion</p>
              <p className={`mt-2 text-[24px] leading-none ${accent}`}>Your name</p>
              <div className="mx-auto mt-2 h-px w-24 bg-[#141413]/40" />
              <div className="mt-2 flex items-end justify-between"><span className="text-[8px] text-[#5c5a55]">THE HUMAN OS™</span><span className="grid grid-cols-4 gap-px">{[1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1].map((v, i) => <span key={i} className={`h-[5px] w-[5px] ${v ? "bg-[#141413]" : "bg-transparent"}`} />)}</span></div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
