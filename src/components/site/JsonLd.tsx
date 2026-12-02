import { CREDENTIALS, SITE, SOCIALS } from "@/lib/site/facts";

/** Structured data for search and AI answer engines. Facts come from lib/site/facts.ts so they never drift. */
export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}/#nitienaa`,
  name: SITE.name,
  jobTitle: SITE.title,
  description: `${SITE.name} is a ${SITE.title} with ${SITE.years} years of experience working with senior professionals stuck in a pattern.`,
  url: SITE.url,
  image: `${SITE.url}/nitienaa-rao.webp`,
  sameAs: SOCIALS.map((s) => s.href),
  alumniOf: [...new Set(CREDENTIALS.map((c) => c.place))].map((n) => ({ "@type": "EducationalOrganization", name: n })),
};

export const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#org`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/NR%20-%20Logo%20(2)-Photoroom.png`,
  founder: { "@id": `${SITE.url}/#nitienaa` },
  ...(SITE.email ? { email: SITE.email } : {}),
  sameAs: SOCIALS.map((s) => s.href),
};

export const faqSchema = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
