"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const KEY = "nr:cookies";
const GA = process.env.NEXT_PUBLIC_GA_ID || "";
const GTM = process.env.NEXT_PUBLIC_GTM_ID || "";
const META = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";
const LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID || "";
/** Areas of the app that are not the public website: no banner and no marketing tags there. */
const PRIVATE = /^\/(web|admin|reviewer|learn|portal|login|signup|invoice|room|checkout|certificate)(\/|$)/;

/**
 * Cookie notice for the public website. Analytics and advertising tags (GA4, Tag Manager, Meta, LinkedIn) load
 * only after "Accept", and only when their IDs are set. Choosing "Decline" keeps them off.
 */
export default function CookieConsent() {
  const path = usePathname();
  const [choice, setChoice] = useState<"yes" | "no" | "unset" | null>(null);
  useEffect(() => {
    try { setChoice((localStorage.getItem(KEY) as "yes" | "no") || "unset"); } catch { setChoice("unset"); }
  }, []);
  if (PRIVATE.test(path) || choice === null) return null;
  const save = (v: "yes" | "no") => { try { localStorage.setItem(KEY, v); } catch { /* the choice just is not remembered */ } setChoice(v); };

  return (
    <>
      {choice === "yes" && (
        <>
          {GTM && <Script id="gtm" strategy="afterInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM}');`}</Script>}
          {GA && (<><Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="afterInteractive" /><Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');`}</Script></>)}
          {META && <Script id="meta-pixel" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META}');fbq('track','PageView');`}</Script>}
          {LINKEDIN && <Script id="li-insight" strategy="afterInteractive">{`window._linkedin_partner_id="${LINKEDIN}";window._linkedin_data_partner_ids=window._linkedin_data_partner_ids||[];window._linkedin_data_partner_ids.push(window._linkedin_partner_id);(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];var b=document.createElement("script");b.type="text/javascript";b.async=true;b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";s.parentNode.insertBefore(b,s)})(window.lintrk);`}</Script>}
        </>
      )}
      {choice === "unset" && (
        <div role="dialog" aria-label="Cookies" className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-[760px] rounded-2xl border border-line bg-white p-4 shadow-[0_24px_60px_-20px_rgba(20,20,19,0.45)] sm:flex sm:items-center sm:gap-5 sm:p-5">
          <p className="text-[14px] leading-relaxed text-graphite">We use a few cookies to see which pages help people, never to follow you around. You decide. <a href="/privacy" className="font-semibold text-ink underline underline-offset-4">Privacy</a></p>
          <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
            <button type="button" onClick={() => save("no")} className="rounded-full border border-ink px-5 py-2.5 text-[14px] font-semibold text-ink transition hover:bg-ink hover:text-white">Decline</button>
            <button type="button" onClick={() => save("yes")} className="rounded-full bg-ink px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-black">Accept</button>
          </div>
        </div>
      )}
    </>
  );
}
