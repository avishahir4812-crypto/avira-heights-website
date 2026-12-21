import { memo } from "react";
import { ArrowUpRight } from "lucide-react";
import { Counter, Eyebrow, Reveal, SplitLines } from "@/components/ui";
import { milestones } from "@/data/content";
import { useScrollParallax } from "@/lib/hooks";

export default memo(function Interlude({
  onEnquire,
}: {
  onEnquire: (context?: string) => void;
}) {
  const imgRef = useScrollParallax<HTMLImageElement>(80);

  return (
    <section className="relative overflow-hidden bg-ink text-ivory">
      <div className="absolute inset-0" aria-hidden="true">
        <img decoding="async"
          ref={imgRef}
          src="/images/tower-exterior.jpg"
          alt=""
          loading="lazy"
          className="h-full w-full scale-110 object-cover opacity-45 will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
      </div>

      <div className="shell relative py-24 md:py-32 lg:py-36">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow className="text-gold-2/85">The tower · In numbers</Eyebrow>
          </Reveal>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5.4vw,4.6rem)] leading-[1.02] font-light tracking-[-0.025em]">
            <SplitLines
              lines={[
                "One address.",
                <span key="2" className="text-ivory/60">A different horizon</span>,
                <em key="3" className="text-gold-2/95">on every floor.</em>,
              ]}
            />
          </h2>
          <Reveal delay={120}>
            <p className="mt-6 max-w-md text-[0.88rem] leading-[1.95] font-light text-ivory/60">
              Only four homes share each level. Only 118 families will call the tower
              home. And 72% of the estate stays open to sky, root and rainfall.
            </p>
          </Reveal>
        </div>

        <Reveal delay={140} className="mt-12 border border-ivory/15 lg:mt-16">
          <div className="grid grid-cols-2 gap-px bg-ivory/15 sm:grid-cols-3 lg:grid-cols-6">
            {milestones.map((milestone) => (
              <div key={milestone.label} className="bg-ink/60 p-4 backdrop-blur-md md:p-5">
                <p className="font-display text-[1.7rem] leading-none font-light text-ivory/95 md:text-[2rem]">
                  <Counter value={milestone.value} />
                </p>
                <p className="mt-2 text-[7.5px] leading-relaxed tracking-[0.18em] text-ivory/40 uppercase">
                  {milestone.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
          <button
            type="button"
            onClick={() => onEnquire("Master plan")}
            className="btn-fill group"
          >
            Request the master plan
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.5}
            />
          </button>
          <a href="#architecture" className="btn-line group text-ivory/80 hover:text-gold-2">
            See the architecture
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </section>
  );
});
