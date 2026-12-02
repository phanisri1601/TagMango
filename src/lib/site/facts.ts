/**
 * The facts used across the public website, in one place. They follow the Scope Alignment Review (2 Dec 2026):
 * one name, one title, 25+ years, no fundraising figure anywhere.
 *
 * Details that only Nitienaa can supply are blank here. Anything blank is hidden from the page (never shown
 * as a placeholder): fill it in, or set the matching NEXT_PUBLIC_* variable, and it appears.
 */
const env = (k: string) => (process.env[k] || "").trim();

export const SITE = {
  name: "Nitienaa Rao",
  title: "Transformational Identity and Leadership Coach",
  years: "25+",
  background: "brand, PR and communications",
  programme: "THE HUMAN OS™",
  /** Public address, used for canonical links, the sitemap and schema. */
  url: (env("NEXT_PUBLIC_APP_URL") || "https://tag-mango-olive.vercel.app").replace(/\/$/, ""),
  email: env("NEXT_PUBLIC_CONTACT_EMAIL"),
  pressEmail: env("NEXT_PUBLIC_PRESS_EMAIL") || env("NEXT_PUBLIC_CONTACT_EMAIL"),
  linkedin: env("NEXT_PUBLIC_LINKEDIN_URL"),
  instagram: env("NEXT_PUBLIC_INSTAGRAM_URL"),
  city: env("NEXT_PUBLIC_CITY"),
  /** Link to book the short call once an application looks like a fit. */
  bookingUrl: env("NEXT_PUBLIC_BOOKING_URL"),
};

export const PRICE = { inr: 75000, text: "₹75,000 + GST", gst: "18% GST" };

/** The next THE HUMAN OS™ cohort. Update by hand: the seat count must be real. */
export const COHORT = {
  /** e.g. "12 January 2027". Leave blank until the date is set. */
  start: env("NEXT_PUBLIC_COHORT_START"),
  /** e.g. "9". Leave blank until known. */
  seatsLeft: env("NEXT_PUBLIC_COHORT_SEATS_LEFT"),
  seats: 25,
  /** e.g. "2 January 2027". */
  applyBy: env("NEXT_PUBLIC_COHORT_APPLY_BY"),
};

/** Education, as listed in the brand book. */
export const CREDENTIALS = [
  { place: "Harvard Business School", what: "Organizational Behaviour Leadership Program", when: "2014" },
  { place: "Harvard Business School", what: "Leadership Executive Certification", when: "2014" },
  { place: "IIM Bangalore", what: "Marketing Strategy", when: "2013" },
  { place: "Symbiosis", what: "Mass Communications (degree)", when: "" },
];

export const SOCIALS = [
  { name: "LinkedIn", href: SITE.linkedin },
  { name: "Instagram", href: SITE.instagram },
].filter((s) => s.href);

/** Used on every page's title and description, so they stay in step. */
export const meta = (title: string, description: string, path = "") => ({
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE.url}${path}` },
  openGraph: { title, description, url: `${SITE.url}${path}`, siteName: SITE.name, type: "website" as const, images: [{ url: "/nitienaa-rao.webp", width: 1168, height: 1336, alt: `${SITE.name}, ${SITE.title}` }] },
  twitter: { card: "summary_large_image" as const, title, description },
});

/** The four ways in, in the order the site lists them. */
export const OFFERS = [
  { key: "pattern-check", name: "The Pattern Check", href: "/pattern-check", what: "A free PDF. Five minutes. Mildly uncomfortable.", price: "Free", cta: "Get the PDF" },
  { key: "workshops", name: "Workshops", href: "/workshops", what: "One pattern, one sitting, a small room.", price: "See dates", cta: "See dates" },
  { key: "human-os", name: SITE.programme, href: "/the-human-os", what: "A six-week leadership cohort, 20 to 25 seats.", price: PRICE.text, cta: "Apply" },
  { key: "mentorship", name: "Private Mentorship", href: "/private-mentorship", what: "One to one, for when a room is too public.", price: "By application", cta: "Apply" },
  { key: "organisations", name: "For Organisations", href: "/for-organisations", what: "For leadership teams that are stuck, not short on skill.", price: "By application", cta: "Start a conversation" },
];

export const NAV = [
  { label: "About", href: "/about" },
  { label: "Method", href: "/method" },
  { label: "Programmes", href: "/programmes", items: [
    [SITE.programme, "/the-human-os", "Six-week leadership cohort"],
    ["Private Mentorship", "/private-mentorship", "One to one"],
    ["Workshops", "/workshops", "One pattern, one sitting"],
    ["For Organisations", "/for-organisations", "For leadership teams"],
  ] },
  { label: "Proof", href: "/proof" },
  { label: "Insights", href: "/journal", items: [
    ["Journal", "/journal", "Notes on patterns and plateaus"],
    ["The Pattern Check", "/pattern-check", "Free PDF"],
  ] },
] as const;
