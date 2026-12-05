import { Band, Btn, Close, Faq, Hero, Lines, Art, Split } from "@/components/site/pg";
import { SITE, meta } from "@/lib/site/facts";

export const metadata = meta(
  "Private Mentorship for senior leaders in India and the Gulf | Nitienaa Rao",
  "One-to-one executive mentoring for senior professionals and NRIs in India and the Gulf. Private, paced to you, by application.",
  "/private-mentorship"
);

const FAQ: [string, string][] = [
  ["Is it confidential?", "Yes. Completely."],
  ["Can my company pay?", "Yes. Invoices are issued with GST."],
  ["How is this different from executive coaching?", "Most coaching works on goals. This works on the pattern that keeps getting in the way of them."],
];

export default function Mentorship() {
  return (
    <>
      <Hero aside={<Art src="mentoring" ratio="aspect-[4/3]" badge={["1:1", "private, paced to you"]} />} eyebrow="Private Mentorship · By application" title="Some conversations need a space of their own." sub="I work one to one with senior professionals who want a confidential space to examine their decisions, responses and leadership challenges. We work at a pace suited to your circumstances.">
        <Btn href="/apply?for=mentorship">Apply for private mentorship</Btn>
      </Hero>
      <Split image="mentorWindow" label="Who it\'s for" title="A leadership mentor for professionals in the Gulf, in India, and the senior NRIs in between" flip>
        <p>The same method, sessions timed to your time zone. It suits CXOs, founders, partners and senior NRIs who want the work without the audience.</p>
      </Split>
      <Band label="One to one" title="How it works">
        <Lines items={["Online, one to one, at times that suit your time zone", "Same method: spot it, call it, change what happens next", "Written notes after every session", "Confidential. Nothing you say turns up in a post, a case study or a keynote."]} />
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-graphite"><b className="text-ink">Price:</b> by application. I&apos;ll share the fee on our first call, before you commit to anything.</p>
      </Band>
      <Band label="Before you apply" title="Questions" tone="white"><Faq items={FAQ} /></Band>
      <Close title="Tell me a little about where you're stuck." primary={["Apply for private mentorship", "/apply?for=mentorship"]} />
    </>
  );
}
