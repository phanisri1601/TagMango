import { Policy } from "@/components/growth/Policy";
import { SITE, meta } from "@/lib/site/facts";

export const metadata = meta("Terms and Refunds | Nitienaa Rao", `Terms of use and refunds for ${SITE.programme}, Private Mentorship and workshops.`, "/terms");

const Contact = () => SITE.email ? <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a> : <a className="underline" href="/contact">the contact page</a>;

export default function Terms() {
  return (
    <Policy title="Terms and Refunds">
      <h2>About the programme</h2>
      <p>{SITE.programme} is a coaching and learning programme. It is not therapy, medical advice or a substitute for professional care. If you are struggling, please see a qualified professional; your coach can point you to a referral pathway.</p>
      <h2>Applying</h2>
      <p>Applying is free. A place is offered after your application is read. Nobody is charged before they accept a place.</p>
      <h2>Your account</h2>
      <p>Keep your login private. You are responsible for activity on your account.</p>
      <h2>Content</h2>
      <p>Programme materials and recordings are for enrolled participants only and may not be shared or republished.</p>
      <h2>Payments</h2>
      <p>Fees are in Indian rupees and exclusive of GST unless stated. {SITE.programme} costs ₹75,000 plus 18% GST. See the <a className="underline" href="/refund-policy">refund policy</a>.</p>
      <h2 id="refunds">Refunds</h2>
      <p>The refund terms for each programme are written in your offer email before you pay. To ask for a refund, write to <Contact /> from the email you enrolled with. We reply within two working days. Approved refunds go back to the original payment method.</p>
      <h2>Contact</h2>
      <p><Contact /></p>
    </Policy>
  );
}
