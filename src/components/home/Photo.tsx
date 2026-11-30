import Image from "next/image";
import { photo, type PhotoKey } from "@/lib/media";
import { cx } from "./primitives";

/**
 * A photograph from the media library, filling its (sized) parent so there is no layout shift.
 * Brand treatment: black-and-white with a touch of contrast, easing towards natural tone and a slow zoom on hover
 * of the nearest `group`.
 */
export default function Photo({ k, className = "", imgClassName = "", sizes = "(min-width: 1024px) 50vw, 100vw", priority, mono = true, alt }: { k: PhotoKey; className?: string; imgClassName?: string; sizes?: string; priority?: boolean; mono?: boolean; alt?: string }) {
  const p = photo(k);
  return (
    <div className={cx("relative overflow-hidden bg-mist", className)}>
      <Image
        src={p.src}
        alt={alt ?? p.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cx(
          "object-cover transition-[transform,filter] duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]",
          mono && "grayscale-[0.9] contrast-[1.05] group-hover:grayscale-[0.35]",
          imgClassName
        )}
      />
    </div>
  );
}
