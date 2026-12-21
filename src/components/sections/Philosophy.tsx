import { memo } from "react";
import { ArrowUpRight } from "lucide-react";
import { Counter, Eyebrow, Reveal, SplitLines } from "@/components/ui";
import { philosophyStats, project } from "@/data/content";
import { useScrollParallax } from "@/lib/hooks";

export default memo(function Philosophy() {
  const imgRef = useScrollParallax<HTMLImageElement>(46);

  return (
    <section id="philosophy" className="relative overflow-hidden bg-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 font-display text-[26rem] leading-none text-ink/[0.035] select-none lg:text-[36rem]"
      >
        A
      </div>

      <div className="shell relative pt-20 pb-16 md:pt-28 md:pb-20 lg:pt-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-16 xl:gap-24">
          <div className="order-2 lg:order-1 lg:col-span-5 lg:pt-6">
            <Reveal>
              <Eyebrow className="text-ink/50">The philosophy</Eyebrow>
            </Reveal>

            <h2 className="mt-6 font-display text-[clamp(2.35rem,4.6vw,4rem)] leading-[1.02] font-light tracking-[-0.02em] text-ink">
              <SplitLines
                lines={[
                  "Not simply tall.",
                  <span key="c" className="text-ink/75">
                    Considered to the
                  </span>,
                  <em key="d" className="text-ink/80">last hinge.</em>,
                ]}
              />
            </h2>

            <Reveal delay={100}>
              <p className="mt-7 max-w-md text-[0.9rem] leading-[1.95] font-light text-ink/65">
                Avira Heights began with a quieter question: what would a home feel
                like if every decision — the angle of the sun, the width of a corridor,
                the grain of a door handle — was made for one person&rsquo;s everyday?
              </p>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-4 max-w-md text-[0.9rem] leading-[1.95] font-light text-ink/55">
                The answer is a singular 40-storey tower, set within 2.8 acres of
                landscape, with only four homes to a floor. It is architecture that
                does not raise its voice.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 border-t border-ink/12 md:grid-cols-2">
              {philosophyStats.map((stat, i) => (
                <Reveal
                  key={stat.label}
                  delay={i * 80}
                  className="border-b border-ink/12 py-5 pr-4 last:border-b-0 md:border-b-0 md:even:border-l md:even:pl-5 md:[&:nth-child(n+3)]:border-t"
                >
                  <p className="font-display text-[2.15rem] leading-none font-light text-ink">
                    <Counter value={stat.value} />
                    <span className="ml-0.5 font-sans text-[10px] tracking-[0.12em] text-gold uppercase">
                      {stat.suffix}
                    </span>
                  </p>
                  <p className="mt-2 text-[8.5px] leading-relaxed tracking-[0.18em] text-ink/45 uppercase">
                    {stat.label}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120} className="mt-9 flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 font-display text-sm text-ink/70">
                MV
              </span>
              <span className="text-[10px] leading-relaxed tracking-[0.12em] text-ink/50 uppercase">
                <span className="block text-ink/80">Ar. Meera Vaidya</span>
                Principal Architect · {project.architect}
              </span>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="relative md:pr-10 lg:pl-4">
              <Reveal variant="scale" className="relative">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand/40 md:aspect-[5/6]">
                  <img decoding="async"
                    ref={imgRef}
                    src="/images/facade-detail.jpg"
                    alt="Close view of Avira Heights' curved travertine facade with cascading planting"
                    loading="lazy"
                    className="h-full w-full object-cover will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                    <p className="text-[8.5px] leading-relaxed tracking-[0.22em] text-ivory/75 uppercase">
                      West elevation
                      <br />
                      Hand-set travertine
                    </p>
                    <p className="font-display text-xs text-ivory/60">Fig. 01</p>
                  </div>
                </div>
              </Reveal>

              <div className="absolute -bottom-12 -left-2 hidden w-[46%] md:block lg:-left-10">
                <Reveal variant="scale" delay={180}>
                  <div className="overflow-hidden border-[10px] border-ivory shadow-[0_40px_70px_-40px_rgba(14,22,19,0.55)]">
                    <img decoding="async"
                      src="/images/living-room.jpg"
                      alt="Warm minimalist living room with curved sofa and city view"
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                </Reveal>
              </div>

              <div className="absolute top-6 -right-2 hidden flex-col items-center gap-3 md:flex lg:right-2">
                <span className="h-12 w-px bg-ink/25" />
                <span className="text-[8px] tracking-[0.4em] text-ink/45 uppercase [writing-mode:vertical-rl]">
                  Est. 2008 · Hyderabad
                </span>
              </div>
            </div>

            <div className="mt-20 flex items-start gap-5 md:mt-24">
              <span aria-hidden="true" className="mt-2 block h-12 w-px shrink-0 bg-gold/50" />
              <p className="max-w-md font-display text-[1.35rem] leading-[1.35] font-light text-ink/75 italic md:text-[1.55rem]">
                We did not set out to build the tallest address. We set out to build
                the calmest.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="shell relative pb-20 md:pb-28">
        <div className="flex flex-col gap-6 border-t border-ink/12 pt-7 md:flex-row md:items-center md:justify-between">
          <p className="text-[9px] tracking-[0.24em] text-ink/40 uppercase">
            {project.group} · Eighteen years of building slowly
          </p>
          <a
            href="#architecture"
            className="group inline-flex items-center gap-3 text-[9.5px] font-medium tracking-[0.22em] text-ink/70 uppercase transition-colors hover:text-ink"
          >
            Read the design story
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
