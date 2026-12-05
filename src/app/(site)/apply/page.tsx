import SiteForm from "@/components/site/RoutedForm";
import { InView } from "@/components/home/motion";
import { idx } from "@/components/home/stagger";
import { Questions } from "@/components/site/blocks";
import { SITE, meta } from "@/lib/site/facts";

export const metadata = meta("Apply for THE HUMAN OS™ or Private Mentorship | Nitienaa Rao", "Apply for THE HUMAN OS™, Private Mentorship, a workshop or work for your organisation. Free to apply. Every application read personally.", "/apply");

const NEXT = [
  ["You get an email", "Confirming I have your application."],
  ["I read it", "Within two working days. Me, not a bot."],
  ["We book a short call", "If it looks like a fit."],
  ["You get a straight answer", "A yes, or “not this, try that”."],
];

export default async function Apply({ searchParams }: { searchParams: Promise<{ for?: string }> }) {
  const { for: forWhat } = await searchParams;
  return (
    <>
      <section className="bg-paper pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="ds-container grid gap-10 lg:grid-cols-12 lg:gap-14">
          <InView className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start" threshold={0}>
            <p className="m-up flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-graphite"><span aria-hidden className="h-px w-10 bg-ink" />Apply</p>
            <h1 className="m-up mt-5 font-display text-ink text-[clamp(30px,3.5vw,46px)] font-semibold leading-[1.12] tracking-[-0.025em]" style={idx(1)}>Let&apos;s find out if this work <em className="font-display font-semibold italic text-graphite">is right for you.</em></h1>
            <p className="m-up mt-5 text-[17px] leading-relaxed text-graphite" style={idx(2)}>Tell me a little about where you are, what keeps repeating and what you would like to change. Your application helps me understand whether the programme is a good fit. Applying is free.</p>
            <ol className="m-up mt-8 hidden border-t border-ink/20 lg:block" style={idx(3)}>
              {NEXT.map(([t, d], i) => (
                <li key={t} className="flex gap-4 border-b border-ink/15 py-4">
                  <span className="w-6 shrink-0 font-display text-[18px] font-semibold text-graphite [font-variant-numeric:lining-nums]">{i + 1}</span>
                  <span><span className="block text-[15.5px] font-semibold text-ink">{t}</span><span className="block text-[14.5px] text-graphite">{d}</span></span>
                </li>
              ))}
            </ol>
          </InView>

          <InView className="lg:col-span-8" threshold={0}>
            <div className="m-up rounded-[28px] border border-ink bg-white p-6 sm:p-9" style={idx(2)}>
              <SiteForm kind="apply" wide defaultFor={forWhat} done={<><p className="font-display text-[26px] font-semibold">Thank you for sharing your application.</p><p className="mt-3 text-[16px] text-graphite">You will hear from us about the next step.{SITE.bookingUrl ? <> If it looks like a fit, <a className="underline" href={SITE.bookingUrl}>book a short call here</a>.</> : null}</p></>} />
            </div>
          </InView>
        </div>
      </section>
      <section className="bg-white py-14 sm:py-20"><div className="ds-container"><Questions items={[["Does applying cost anything?", "No. Applying and the discovery conversation are free."], ["How much time does THE HUMAN OS™ need?", "About four hours a week for six weeks: one live session, plus practice in your real week."], ["What if I'm not sure which programme fits?", "Choose “Not sure yet”. I'll tell you straight, including if the answer is “none of them”."], ["Is this therapy?", "No. It's coaching. If you need clinical support, I'll say so."]]} /></div></section>
    </>
  );
}
