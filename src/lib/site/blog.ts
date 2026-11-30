/** Reading time and simple structure for blog posts (plain text bodies with blank-line paragraphs). */

export const readingMinutes = (body: string) => Math.max(1, Math.round(body.trim().split(/\s+/).filter(Boolean).length / 220));

export type Block = { type: "p"; text: string } | { type: "h2"; text: string; id: string } | { type: "ol" | "ul"; items: string[] };

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

/**
 * Splits a body into blocks: "## Heading" lines become headings (used for the table of contents),
 * runs of "1. " / "- " lines become lists, everything else stays a paragraph.
 */
export function parseBody(body: string): Block[] {
  return body
    .split(/\n{2,}/)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk): Block => {
      if (/^#{2,3}\s+/.test(chunk)) {
        const text = chunk.replace(/^#{2,3}\s+/, "");
        return { type: "h2", text, id: slugify(text) };
      }
      const lines = chunk.split("\n").map((l) => l.trim());
      if (lines.length > 1 && lines.every((l) => /^\d+[.)]\s+/.test(l))) return { type: "ol", items: lines.map((l) => l.replace(/^\d+[.)]\s+/, "")) };
      if (lines.length > 1 && lines.every((l) => /^[-*•]\s+/.test(l))) return { type: "ul", items: lines.map((l) => l.replace(/^[-*•]\s+/, "")) };
      return { type: "p", text: chunk };
    });
}
