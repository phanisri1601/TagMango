"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { H1, Label, Section, serif } from "@/components/site/ui";
import { SITE, WHATSAPP_URL } from "@/lib/site/facts";

type R = { id: string; status: string; customer: string; email: string; item: string; amount: number; coupon: string | null; method: string; paymentId: string | null; createdAt: string; paidAt: string | null; refundedAt: string | null; seller: string };

function Receipt() {
  const sale = useSearchParams().get("sale") || "";
  const [r, setR] = useState<R | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    if (!sale) return;
    fetch(`/api/public/receipt?sale=${encodeURIComponent(sale)}`).then((x) => x.json()).then((j) => (j.error ? setErr("We could not find that order.") : setR(j))).catch(() => setErr("Network error."));
  }, [sale]);
  const rows: [string, string][] = r ? [["Transaction ref.", r.id.toUpperCase()], ["Item", r.item], ["Amount", `₹${Number(r.amount).toLocaleString("en-IN")}`], ...(r.coupon ? [["Coupon", r.coupon] as [string, string]] : []), ["Paid by", `${r.customer} · ${r.email}`], ["Method", r.method], ...(r.paymentId ? [["Payment ID", r.paymentId] as [string, string]] : []), ["Date", new Date(r.paidAt || r.createdAt).toLocaleString("en-IN")], ["Sold by", r.seller]] : [];
  const tone = !r ? "" : r.status === "Success" ? "You’re enrolled. Welcome." : r.status === "Refunded" ? "Refunded" : r.status === "Pending" ? "Payment pending" : "Payment not completed";
  return (
    <Section className="max-w-[760px]">
      <Label>Apply and enrol · Confirmation</Label>
      <H1 className="mt-4">{r ? tone : "Confirmation and receipt"}</H1>
      {!sale && (
        <>
          <p className="mt-5 max-w-xl text-[17px] font-light leading-relaxed text-[#5c5a55]">Your confirmation and receipt appear here once a payment is verified. They are also sent to your registered email.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Link href="/enrol" className="bg-[#141413] px-6 py-3 text-[14px] text-[#f4f2ed]">Enrol and pay</Link><Link href="/portal" className="border border-[#141413] px-6 py-3 text-[14px]">Go to my learning portal</Link><Link href="/contact" className="border border-[#141413] px-6 py-3 text-[14px]">Contact</Link></div>
        </>
      )}
      {err && <p className="mt-6 text-[#b3261e]">{err}</p>}
      {r && (
        <>
          <p className="mt-4 text-[17px] font-light text-[#5c5a55]">{r.status === "Success" ? "I look forward to working with you. Your confirmation and receipt will be sent to your registered email. Your next steps and access details will be available there." : r.status === "Pending" ? "We are waiting for the bank to confirm. This page updates when you refresh." : r.status === "Failed" ? "Your payment could not be confirmed. Please check its status before trying again." : ""}</p>
          <dl id="receipt" className="mt-8 scroll-mt-28 border border-[#141413] bg-[#ffffff]">
            {rows.map(([k, v]) => <div key={k} className="grid grid-cols-[130px_1fr] gap-3 border-b border-[#e9e6e0] px-5 py-3 text-[15px] last:border-0"><dt className="text-[#5c5a55]">{k}</dt><dd className="break-words">{v}</dd></div>)}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3 print:hidden">
            {r.status === "Success" && <Link href="/portal" className="bg-[#141413] px-6 py-3 text-[14px] text-[#f4f2ed]">Go to my learning portal</Link>}
            {r.status === "Success" && <a href={`/invoice/sale/${r.id}`} target="_blank" rel="noreferrer" className="border border-[#141413] px-6 py-3 text-[14px]">View receipt</a>}
            <button onClick={() => window.print()} className="border border-[#141413] px-6 py-3 text-[14px]">Print or save receipt</button>
                        {r.status === "Failed" && <Link href="/enrol" className="bg-[#141413] px-6 py-3 text-[14px] text-[#f4f2ed]">Try again</Link>}
          </div>
          <p className="mt-8 text-[13px] text-[#5c5a55]" style={serif}>Questions about this order? {SITE.email ? <>Write to <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></> : <>Use the <Link className="underline" href="/contact">contact page</Link></>}{WHATSAPP_URL ? <> or <a className="underline" href={WHATSAPP_URL} target="_blank" rel="noreferrer">message on WhatsApp</a></> : null}, and quote the transaction reference.</p>
        </>
      )}
    </Section>
  );
}
export default function Confirmation() { return <Suspense><Receipt /></Suspense>; }
