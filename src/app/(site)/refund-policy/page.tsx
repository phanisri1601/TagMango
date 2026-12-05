import { Policy } from "@/components/growth/Policy";
import { SITE, meta } from "@/lib/site/facts";

export const metadata = meta("Refund policy | Nitienaa Rao", `How refunds work for ${SITE.programme}, Private Mentorship and workshops.`, "/refund-policy");

const Contact = () => SITE.email ? <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> : <a className="underline" href="/contact">the contact page</a>;

export default function Refund() {
  return (
    <Policy title="Refund policy">
      <p>Please review the cancellation and refund conditions before enrolling.</p>
      <h2>Programme fee</h2>
      <p>The refund terms for each programme are written in your offer email before you pay, so you know them before you commit. See also the <a className="underline" href="/terms">terms</a>.</p>
      <h2>How to ask</h2>
      <p>Write to <Contact /> with the email you enrolled with. We reply within two working days.</p>
      <h2>What happens next</h2>
      <p>Approved refunds are returned to the original payment method. You will get a confirmation email, and portal access ends on refund.</p>
    </Policy>
  );
}
