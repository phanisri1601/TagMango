import { Button, Em } from "./primitives";
import { InView, Magnetic, Spot, Words } from "./motion";
import { idx } from "./stagger";
import { START_HREF } from "@/lib/home/content";

/** Closing call to action: pulsing rings, pointer spotlight, word-by-word headline and magnetic buttons. */
export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="bg-white pb-20 sm:pb-24">
      <div className="ds-container">
        <InView threshold={0.25}>
          <div className="m-scale">
            <Spot dark className="relative overflow-hidden rounded-[28px] bg-ink px-6 py-16 text-center text-white sm:px-12 sm:py-24">
              <div aria-hidden className="pointer-events-none absolute inset-0">
                {[260, 420, 580, 740, 900].map((s) => (
                  <span key={s} className="absolute left-1/2 top-1/2 rounded-full border border-white/[0.07]" style={{ width: s, height: s, transform: "translate(-50%,-50%)" }} />
                ))}
                {[0, 1.3, 2.6].map((d) => (
                  <span key={d} className="m-ring absolute left-1/2 top-1/2 h-[600px] w-[600px] rounded-full border border-white/20" style={{ ["--ring-d" as string]: `${d}s` }} />
                ))}
                <div className="ds-dots-light absolute inset-0 [mask-image:radial-gradient(circle_at_center,#000,transparent_70%)]" />
              </div>
              <div className="relative z-[1] mx-auto max-w-2xl">
                <h2 id="cta-title" className="font-display text-[36px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[52px] lg:text-[60px]" style={{ ["--m-base" as string]: "250ms" }}>
                  <Words>Your next learning journey <Em className="text-mist">starts here.</Em></Words>
                </h2>
                <p className="m-blur mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-white/65" style={{ ["--m-base" as string]: "700ms" }}>Take the next step towards your personal and professional growth.</p>
                <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ ["--m-base" as string]: "850ms" }}>
                  <span className="m-up" style={idx(0)}>
                    <Magnetic strength={0.35}><Button href={START_HREF} variant="inverse" size="lg" arrow className="m-sheen">Start Learning Today</Button></Magnetic>
                  </span>
                  <span className="m-up" style={idx(1)}>
                    <Magnetic strength={0.35}><Button href="/contact" variant="inverse-outline" size="lg">Talk to us</Button></Magnetic>
                  </span>
                </div>
              </div>
            </Spot>
          </div>
        </InView>
      </div>
    </section>
  );
}
