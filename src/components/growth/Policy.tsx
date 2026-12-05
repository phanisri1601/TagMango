import Link from "next/link";
import { wrap } from "@/components/site/ui";

export function Policy({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={`${wrap} py-14`}>
      <article className="max-w-2xl space-y-4 text-[16px] leading-relaxed [&_h2]:mt-8 [&_h2]:text-[26px] [&_h2]:leading-tight [&_h2]:font-medium [&_h2]:[font-family:var(--font-cert-serif)] [&_ul]:list-disc [&_ul]:pl-6">
        <h1 className="text-[48px] leading-none" style={{ fontFamily: "var(--font-cert-serif), system-ui, sans-serif" }}>{title}</h1>
        {children}
        <p className="pt-6 text-[13px] text-[#777]"><Link href="/privacy" className="underline">Privacy</Link> · <Link href="/terms" className="underline">Terms</Link> · <Link href="/refund-policy" className="underline">Refund policy</Link></p>
      </article>
    </div>
  );
}
