import Link from "next/link";
import SiteForm from "@/components/site/RoutedForm";
import { Band, FormBox, Hero, Lines, Points, AlsoOn, Art } from "@/components/site/pg";
import Reveal from "@/components/Reveal";
import { siteData } from "@/lib/site/data";
import { meta } from "@/lib/site/facts";

export const metadata = meta(
  "The Pattern Check: a free 5-minute PDF | Nitienaa Rao",
  "A free five-minute PDF to spot the pattern behind your career plateau. By Nitienaa Rao, Transformational Identity and Leadership Coach.",
  "/pattern-check"
);

export default async function PatternCheck() {
  const { g } = await siteData();
  return (
    <>
      <Hero aside={<Art src="deskNotebook" ratio="aspect-[4/3]" badge={["5 min", "one PDF, no sales call"]} />} eyebrow="The Pattern Check · Free PDF" title="Start by noticing what keeps repeating." sub="I created this free five-minute resource to help you reflect on the responses you may be running on autopilot. It is a starting point, not a diagnosis." />
      <Band tone="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <p className="text-[19px] leading-relaxed text-ink">Most people can name their pattern in a sentence. Most people also haven&apos;t. The Pattern Check walks you through the moments that keep repeating, so you can stop calling it &ldquo;just how I am&rdquo;.</p>
            <h2 className="mt-10 font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.15] tracking-[-0.015em]">Inside the PDF</h2>
            <Lines items={["Three signs you're running on a pattern, not a decision", "A one-page way to spot yours", "Questions to ask yourself this week"]} />
            {g?.slug && <p className="mt-8 text-[15px] text-graphite">Prefer to do it on screen? <Link href={`/q/${g.slug}`} className="underline underline-offset-4">Take the interactive check</Link>.</p>}
          </Reveal>
          <Reveal delay={0.08}>
            <FormBox>
              <SiteForm kind="resource" done={<><p className="font-display text-[26px] font-semibold">Your resource is ready. Check your inbox for the link.</p><p className="mt-3 text-graphite">When you&apos;ve done it, the next step is a <Link href="/workshops" className="underline">workshop</Link> or <Link href="/the-human-os" className="underline">THE HUMAN OS™</Link>, depending on how uncomfortable it got.</p></>} />
            </FormBox>
          </Reveal>
        </div>
      </Band>
      <Band label="What it helps you spot" title="The patterns most senior people recognise">
        <Points cols={2} items={[
          { t: "The Why-Bother Wall", d: "You used to care this much. Now you mostly manage it." },
          { t: "The Quiet Ceiling", d: "Nobody is blocking you. You've just stopped going up." },
          { t: "The Yes Reflex", d: "You agree first and check your calendar later." },
          { t: "The Rehearsal", d: "You've had that hard conversation forty times. All of them in your head." },
        ]} />
      </Band>
      <Band label="How it works" title="Five minutes, then what?" tone="white">
        <Points items={[
          { t: "Fill in the form", d: "First name and email. WhatsApp only if you want it." },
          { t: "Get the PDF in your inbox", d: "Read it, tick what sounds like you, be mildly uncomfortable." },
          { t: "Choose a next step", d: "A workshop or THE HUMAN OS™, depending on how uncomfortable it got. Or nothing. No sales call." },
        ]} />
      </Band>
      <AlsoOn href="/free-resource" label="Get the short guide" text="Prefer the short guide? It is here." />
    </>
  );
}
