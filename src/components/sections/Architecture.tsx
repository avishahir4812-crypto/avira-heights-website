import { memo, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { cn } from "@/utils/cn";
import { Eyebrow, Reveal, SectionHead } from "@/components/ui";
import { principles, project } from "@/data/content";

const facts = [
  ["Structure", "RCC shear wall · Seismic Zone II"],
  ["Facade", "Hand-set travertine & bronze"],
  ["Glazing", "Double-glazed low-E, 12 ft clear"],
  ["Landscape", project.landscape],
];

export default memo(function Architecture({
  onEnquire,
}: {
  onEnquire: (context?: string) => void;
}) {
  const [active, setActive] = useState(0);
  const current = principles[active];

  return (
    <section id="architecture" className="relative overflow-hidden bg-ivory py-20 md:py-28 lg:py-36">
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead
              eyebrow="Architecture & design"
              title={[
                "A quiet silhouette",
                <span key="2">
                  against the <em className="text-ink/70">sky.</em>
                </span>,
              ]}
            />
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={100}>
              <p className="max-w-md text-[0.9rem] leading-[1.95] font-light text-ink/60 lg:ml-auto">
                A curved, planted tower by {project.architect} that borrows its palette
                from the Deccan plateau and its rhythm from the people who will live
                here. Three ideas shaped every line.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <Reveal variant="scale" className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand/40 sm:aspect-[5/4] lg:aspect-[4/4.35]">
                {principles.map((principle, i) => (
                  <img decoding="async"
                    key={principle.id}
                    src={principle.image}
                    alt={principle.title}
                    loading="lazy"
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                      active === i ? "scale-100 opacity-100" : "scale-[1.05] opacity-0",
                    )}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/15" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-7">
                  <span className="text-[8px] tracking-[0.3em] text-ivory/70 uppercase">
                    Plate {current.no} / 03
                  </span>
                  <span className="border border-ivory/25 bg-ink/20 px-3 py-1.5 text-[7.5px] tracking-[0.22em] text-ivory/80 uppercase backdrop-blur-md">
                    {current.meta}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-7">
                  <div>
                    <p className="font-display text-[1.6rem] leading-tight font-light text-ivory md:text-[1.9rem]">
                      {current.title}
                    </p>
                    <div className="mt-4 flex gap-1.5">
                      {principles.map((p, i) => (
                        <button
                          key={p.id}
                          type="button"
                          aria-label={`Show ${p.title}`}
                          onClick={() => setActive(i)}
                          className={cn(
                            "h-[2px] transition-all duration-500",
                            active === i ? "w-10 bg-gold" : "w-5 bg-ivory/35 hover:bg-ivory/60",
                          )}
                        />
                      ))}
                    </div>
                  </div>
                  <span className="hidden font-display text-5xl leading-none text-ivory/25 sm:block">
                    {current.no}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="border-t border-ink/12">
              {principles.map((principle, i) => {
                const isActive = active === i;
                return (
                  <Reveal key={principle.id} delay={i * 80}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      aria-expanded={isActive}
                      className="group block w-full border-b border-ink/12 py-6 text-left"
                    >
                      <div className="flex items-start justify-between gap-6">
                        <div className="flex gap-5">
                          <span
                            className={cn(
                              "mt-1.5 font-display text-xs tracking-[0.18em] transition-colors duration-500",
                              isActive ? "text-gold" : "text-ink/35",
                            )}
                          >
                            {principle.no}
                          </span>
                          <span
                            className={cn(
                              "font-display text-[1.55rem] leading-tight font-light transition-colors duration-500 md:text-[1.8rem]",
                              isActive ? "text-ink" : "text-ink/45 group-hover:text-ink/70",
                            )}
                          >
                            {principle.title}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-500",
                            isActive
                              ? "rotate-45 border-gold bg-gold text-ink"
                              : "border-ink/20 text-ink/40 group-hover:border-ink/50",
                          )}
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.5} />
                        </span>
                      </div>
                      <div
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                          isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="mt-3 pr-10 pl-[2.35rem] text-[0.83rem] leading-[1.9] font-light text-ink/60">
                            {principle.body}
                          </p>
                        </div>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={120} className="mt-8 bg-ivory-2/70 p-6 md:p-7">
              <Eyebrow className="text-ink/40">The design team</Eyebrow>
              <div className="mt-4 space-y-3">
                {[
                  ["Architecture", project.architect],
                  ["Landscape", project.landscape],
                  ["Interiors", project.interiors],
                ].map(([role, name]) => (
                  <div
                    key={role}
                    className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-2.5"
                  >
                    <span className="text-[8.5px] tracking-[0.2em] text-ink/40 uppercase">
                      {role}
                    </span>
                    <span className="font-display text-[1.05rem] text-ink/80">{name}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onEnquire("Design book")}
                className="group mt-5 inline-flex items-center gap-3 text-[9px] font-medium tracking-[0.22em] text-ink/70 uppercase transition-colors hover:text-ink"
              >
                Request the design book
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.5}
                />
              </button>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-px border-t border-ink/12 bg-ink/10 md:grid-cols-4">
          {facts.map(([label, value], i) => (
            <Reveal
              key={label}
              delay={i * 70}
              className="bg-ivory py-5 pr-3 md:pr-6"
            >
              <p className="text-[7.5px] tracking-[0.22em] text-ink/35 uppercase">{label}</p>
              <p className="mt-2 text-[10.5px] leading-snug tracking-wide text-ink/75">
                {value}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
});
