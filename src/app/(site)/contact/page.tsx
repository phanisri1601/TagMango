import { SITE, SOCIALS, WHATSAPP_URL, meta } from "@/lib/site/facts";
import SiteForm from "@/components/site/RoutedForm";
import { H1, Label, Section } from "@/components/site/ui";

import { Head, Cards, Questions } from "@/components/site/blocks";

export const metadata = meta("Contact Nitienaa Rao | Identity and Leadership Coach", "Questions, invoices, media and speaking requests for Nitienaa Rao. Working with clients in India and the Gulf. Replies within two working days.", "/contact");

export default function Contact() {
  return (
    <>
    <Section className="grid gap-12 sm:grid-cols-[1fr_1.1fr]">
      <div>
        <Label>Get in touch</Label>
        <H1 className="mt-4">Let&apos;s start a conversation.</H1>
        <p className="mt-6 max-w-md text-[18px] font-light leading-relaxed text-[#5c5a55]">If you have a question about my work, a programme or a possible collaboration, tell me what you have in mind.</p>
      </div>
      <div className="border border-[#141413] bg-[#ffffff] p-6"><SiteForm kind="contact" done={<p className="text-[20px]">Message sent. I will reply within two working days.</p>} /></div>
    </Section>
      {(SITE.email || SOCIALS.length > 0 || WHATSAPP_URL || SITE.city) && (
        <Section>
          <Head label="Find me" title="Email and social" />
          <ul className="mt-6 space-y-3 text-[17px]">
            {SITE.email && <li>Email: <a className="underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
            {WHATSAPP_URL && <li>WhatsApp: <a className="underline underline-offset-4" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Start a chat</a></li>}
            {SOCIALS.map((x) => <li key={x.name}>{x.name}: <a className="underline underline-offset-4" href={x.href} target="_blank" rel="noreferrer">{x.href.replace(/^https?:\/\/(www\.)?/, "")}</a></li>)}
            <li className="text-[#5c5a55]">{SITE.city ? `Based in ${SITE.city}; ` : ""}working with clients in India, the Gulf and beyond. I reply within two working days. If it&apos;s urgent, say so in the subject.</li>
          </ul>
        </Section>
      )}
      <Section><Head label="Ways to reach us" title="Pick what suits you" /><Cards items={[{ t: "Write a message", d: "Use the form above. We reply within two working days." }, { t: "About an order or refund", d: "Quote your receipt number and we will look into it straight away." }, { t: "Media and speaking", d: "See the press page for a short bio and how to ask." }]} /></Section>
      <Section><Head label="Questions" title="Quick answers" /><Questions items={[["How fast will I get a reply?", "Within two working days. Weekends can take a little longer."], ["Where do I find my receipt?", "On the confirmation page after payment, and in the email we sent you."], ["I want to stop emails.", "Use the unsubscribe link at the bottom of any email, or write to us here."]]} /></Section>
    </>
  );
}
