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
      <Hero aside={<Art src="mentoring" ratio="aspect-[4/3]" badge={["1:1", "private, paced to you"]} />} eyebrow="Private Mentorship · By application" title="One to one. For when a room is too public." sub="Some patterns are easier to say out loud to one person. Some calendars can't promise six Tuesdays in a row. And some roles are senior enough that a group isn't the place to be candid. That's what this is for.">
        <Btn href="/apply?for=mentorship">Apply for Private Mentorship</Btn>
      </Hero>
      <Split image="mentorWindow" label="Who it\'s for" title="A leadership mentor for professionals in the Gulf, in India, and the senior NRIs in between" flip>
        <p>The same method, sessions timed to your time zone. It suits CXOs, founders, partners and senior NRIs who want the work without the audience.</p>
      </Split>
      <Band label="How it works" title="How it works">
        <Lines items={["Online, one to one, at times that suit your time zone", "Same method: spot it, call it, change what happens next", "Written notes after every session", "Confidential. Nothing you say turns up in a post, a case study or a keynote."]} />
        <p className="mt-8 max-w-2xl text-[17px] leading-relaxed text-graphite"><b className="text-ink">Price:</b> by application. I&apos;ll share the fee on our first call, before you commit to anything.</p>
      </Band>
      <Band label="Questions" title="Questions" tone="white"><Faq items={FAQ} /></Band>
      <Close title="Tell me a little about where you're stuck." primary={["Apply for Private Mentorship", "/apply?for=mentorship"]} />
    </>
  );
}
