import { accent } from "./type";

const A = ["Same salary", "Resting feels like underperforming", "The quiet ceiling", "Saying yes before checking"];
const B = ["New role, someone else’s benchmark", "The why-bother wall", "Rehearsing, then saying nothing", "Hitting the goal and feeling flat"];

function Row({ words, reverse = false, outline = false }: { words: string[]; reverse?: boolean; outline?: boolean }) {
  const set = (hidden: boolean) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center">
      {words.map((w) => (
        <li key={w} className="flex items-center whitespace-nowrap">
          <span className={`px-6 text-[30px] leading-tight md:text-[52px] ${outline ? "text-transparent [-webkit-text-stroke:1px_#5c5a55] font-display font-bold" : `text-[#141413] ${accent}`}`}>{w}</span>
          <span className="h-2 w-2 rounded-full bg-[#5c5a55]" />
        </li>
      ))}
    </ul>
  );
  return <div className="flex overflow-hidden py-2"><div className={`flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}>{set(false)}{set(true)}</div></div>;
}

/** The lines people say when they are stuck, drifting past in opposite directions. */
export default function Marquee() {
  return (
    <section aria-label="Does any of this sound familiar?" className="overflow-hidden border-b border-[#141413]/10 bg-[#f4f2ed] py-8 md:py-10">
      <Row words={A} />
      <Row words={B} reverse outline />
    </section>
  );
}
