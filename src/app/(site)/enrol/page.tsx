import CheckoutBox from "@/components/CheckoutBox";
import { H1, Label, Section } from "@/components/site/ui";
import { siteData } from "@/lib/site/data";
import { COHORT, PRICE, SITE, isExample } from "@/lib/site/facts";

import { Head, Cards, Checks } from "@/components/site/blocks";

export const metadata = { title: "Enrol and pay" };

export default async function Enrol() {
  const { mango } = await siteData();
  if (!mango) return <Section><H1>Enrol</H1><p className="mt-6 text-[#5c5a55]">Enrolment opens soon. Please <a className="underline" href="/apply">apply</a> and we will be in touch.</p></Section>;
  const price = mango.type === "Free" ? 0 : Number(mango.discountPrice || mango.price || 0);
  // the tax split is shown only when the amount charged really is the listed fee plus 18% GST
  const withGst = Math.round(PRICE.inr * 1.18);
  const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  const rows: [string, string][] = [
    ["Programme", isExample(mango.title) ? SITE.programme : String(mango.title)],
    ["Schedule", COHORT.start ? `Six weeks, from ${COHORT.start}` : "Six weeks, start date to be confirmed"],
    ...(price === withGst ? [["Base fee", inr(PRICE.inr)], ["GST (18%)", inr(withGst - PRICE.inr)], ["Total payable", inr(price)]] as [string, string][] : [["Amount payable", price ? inr(price) : "Free"]] as [string, string][]),
    ["Payment method", "Card, UPI or netbanking"],
  ];
  return (
    <>
    <Section className="grid gap-12 sm:grid-cols-[1.1fr_1fr]">
      <div>
        <Label>Apply and enrol</Label>
        <H1 className="mt-4">Your next step starts here.</H1>
        <p className="mt-5 max-w-lg text-[17px] font-light leading-relaxed text-[#5c5a55]">Review your programme details, schedule and total payable amount before confirming your enrolment.</p>
        <p className="mt-8 text-[26px]" style={{ fontFamily: "var(--font-vietnam)" }}>{isExample(mango.title) ? SITE.programme : String(mango.title)}</p>
        {mango.description ? <p className="mt-3 max-w-lg whitespace-pre-wrap text-[16px] font-light leading-relaxed text-[#5c5a55]">{String(mango.description)}</p> : null}
        <dl className="mt-7 max-w-lg divide-y divide-[#e9e6e0] border border-[#141413] bg-white">
          {rows.map(([k, v]) => <div key={k} className="grid grid-cols-[140px_1fr] gap-3 px-5 py-3 text-[14.5px]"><dt className="text-[#5c5a55]">{k}</dt><dd className="font-medium">{v}</dd></div>)}
        </dl>
        <p className="mt-4 text-[13px] text-[#5c5a55]">By confirming, you accept the <a href="/terms" className="underline">terms</a> and the <a href="/refund-policy" className="underline">refund policy</a>. Your receipt arrives by email and on the next page.</p>
      </div>
      <CheckoutBox accent="#141413" mangoId={String(mango.id)} title={String(mango.title)} price={price} type={String(mango.type)} cycle={mango.cycle as string | undefined} terms={mango.terms as string | undefined} successText={mango.successText as string | undefined} successButton="Go to my learning portal" submitLabel="Confirm enrolment and pay" failureText="Your payment could not be confirmed. Please check its status before trying again." redirectUrl="/portal" />
    </Section>
      <Section><Head label="Included" title="What your fee covers" /><Checks items={["Six weeks of live classes with replays", "Weekly lessons and assignments", "Written feedback from me", "Your own programme portal", "A certificate and a retest", "Email and WhatsApp reminders"]} /></Section>
      <Section><Head label="Good to know" title="Payment and refunds" /><Cards cols={3} items={[{ t: "Secure payment", d: "Handled by Razorpay. Card details never touch this site." }, { t: "Instant receipt", d: "A receipt page and email as soon as the payment is confirmed." }, { t: "Clear refunds", d: "Read the refund policy. Approved refunds return to your original payment method with a confirmation." }]} /></Section>
    </>
  );
}
