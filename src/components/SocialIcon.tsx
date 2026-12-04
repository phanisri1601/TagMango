/** Social media glyphs, drawn on a 24×24 grid in the current text colour. */
export type SocialName = "Instagram" | "LinkedIn" | "YouTube" | "X" | "Facebook" | "WhatsApp";

const FILLED: Record<Exclude<SocialName, "Instagram" | "WhatsApp">, string> = {
  LinkedIn: "M4 9h4v12H4Zm2-6a2 2 0 1 1-2 2 2 2 0 0 1 2-2Zm4 6h4v2c.6-1 2-2.3 4-2.3 4 0 4.5 2.6 4.5 6V21h-4v-5.3c0-1.3 0-3-1.8-3S15 14 15 15.6V21h-4Z",
  YouTube: "M23 7.2a3 3 0 0 0-2-2.1C19.2 4.6 12 4.6 12 4.6s-7.2 0-9 .5a3 3 0 0 0-2 2.1A31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2 2.1c1.8.5 9 .5 9 .5s7.2 0 9-.5a3 3 0 0 0 2-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l6 3Z",
  X: "M18.9 2H22l-7 8 8.2 12h-6.4l-5-7.3L6 22H2.9l7.5-8.6L2.5 2h6.6l4.5 6.6L18.9 2Z",
  Facebook: "M14 8V6c0-.9.6-1 1-1h3V1h-4c-4 0-5 3-5 5v2H6v4h3v11h5V12h3.5l.5-4Z",
};

export default function SocialIcon({ name, className = "h-4 w-4" }: { name: SocialName; className?: string }) {
  if (name === "Instagram")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" stroke="none" />
      </svg>
    );
  if (name === "WhatsApp")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
        <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.3A9 9 0 1 0 12 3Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M8.9 7.9c.3-.3.9-.3 1.1.1l.8 1.9c.1.2 0 .4-.1.6l-.6.7c.7 1.4 1.8 2.5 3.2 3.1l.6-.7c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.4.3.7-.2.9-1.1 1.6-2.1 1.5-3.4-.4-6.2-3.2-6.6-6.5-.1-.9.3-1.7 1-2.2Z" fill="currentColor" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d={FILLED[name]} />
    </svg>
  );
}
