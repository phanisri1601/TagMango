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
  positioning: "Behavioural psychology × Leadership × High performance",
  /** Public address, used for canonical links, the sitemap and schema. */
  url: (env("NEXT_PUBLIC_APP_URL") || "https://tag-mango-olive.vercel.app").replace(/\/$/, ""),
  email: env("NEXT_PUBLIC_CONTACT_EMAIL"),
  pressEmail: env("NEXT_PUBLIC_PRESS_EMAIL") || env("NEXT_PUBLIC_CONTACT_EMAIL"),
  linkedin: env("NEXT_PUBLIC_LINKEDIN_URL") || "https://www.linkedin.com/in/nitienaa-rao/",
  instagram: env("NEXT_PUBLIC_INSTAGRAM_URL") || "https://www.instagram.com/nitienaa.rao",
  youtube: env("NEXT_PUBLIC_YOUTUBE_URL") || "https://www.youtube.com/@NitienaaRao",
  facebook: env("NEXT_PUBLIC_FACEBOOK_URL"),
  x: env("NEXT_PUBLIC_X_URL"),
  /** WhatsApp number with country code, e.g. 919876543210. */
  whatsapp: env("NEXT_PUBLIC_WHATSAPP_NUMBER") || "918247339055",
  city: env("NEXT_PUBLIC_CITY"),
  /** Link to book the short call once an application looks like a fit. */
  bookingUrl: env("NEXT_PUBLIC_BOOKING_URL"),
};

/** Dashboard entries titled "Example: …" are test records; public pages leave them out. */
export const isExample = (title: unknown) => /^\s*example\s*:/i.test(String(title || ""));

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
  { name: "YouTube", href: SITE.youtube },
  { name: "Facebook", href: SITE.facebook },
  { name: "X", href: SITE.x },
].filter((s) => s.href);

/** Opens a WhatsApp chat with a short first message. Blank until the number is set. */
const waDigits = SITE.whatsapp.replace(/\D/g, "");
export const WHATSAPP_URL = waDigits ? `https://wa.me/${waDigits}?text=${encodeURIComponent(`Hi ${SITE.name}, I found you through your website.`)}` : "";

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
  { key: "pattern-check", name: "The Pattern Check", href: "/pattern-check", what: "Begin with a free reflection.", price: "Free", cta: "Get the PDF" },
  { key: "workshops", name: "Workshops", href: "/workshops", what: "Explore one pattern in a focused session.", price: "See dates", cta: "See dates" },
  { key: "human-os", name: SITE.programme, href: "/the-human-os", what: "Work with me over six weeks.", price: PRICE.text, cta: "Apply" },
  { key: "mentorship", name: "Private Mentorship", href: "/private-mentorship", what: "Explore your challenges one to one.", price: "By application", cta: "Apply" },
  { key: "organisations", name: "For Organisations", href: "/for-organisations", what: "Bring this work into your leadership team.", price: "By application", cta: "Start a conversation" },
];

export const NAV = [
  { label: "About", href: "/about", items: [
    ["About Nitienaa", "/about", "Why I do this work"],
    ["Stories and proof", "/proof", "What change looks like"],
  ] },
  { label: "Programme", href: "/the-human-os", items: [
    [SITE.programme, "/the-human-os", "Six-week leadership cohort"],
    ["The method", "/method", "Notice, name, choose"],
    ["Events and workshops", "/workshops", "One pattern, one sitting"],
    ["Private Mentorship", "/private-mentorship", "One to one"],
    ["For Organisations", "/for-organisations", "For leadership teams"],
  ] },
  { label: "Resources", href: "/journal", items: [
    ["Blog", "/journal", "The Journal index"],
    ["Article", "/journal/latest", "Read the latest note"],
    ["Free resource", "/pattern-check", "The Pattern Check"],
  ] },
  { label: "Apply and enrol", href: "/apply", items: [
    ["Apply", "/apply", "Tell me where you are"],
    ["Enrol and pay", "/enrol", "Once you are accepted"],
    ["Confirmation", "/confirmation", "With receipt"],
  ] },
  { label: "Learner login", href: "/portal", items: [
    ["Learning portal", "/portal", "Sessions, practice and feedback"],
  ] },
] as const;
