import { memo, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Sparkles, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { Eyebrow, Reveal, SectionHead } from "@/components/ui";
import { residenceFilters, residences, type Residence } from "@/data/content";
import { useLockBody } from "@/lib/hooks";

export default memo(function Residences({
  onEnquire,
  onFinder,
}: {
  onEnquire: (context?: string) => void;
  onFinder: () => void;
}) {
  const [filter, setFilter] = useState<(typeof residenceFilters)[number]>("All");
  const [selected, setSelected] = useState<Residence | null>(null);
  const enquiryTimerRef = useRef<number | null>(null);
  useLockBody(Boolean(selected));

  useEffect(() => () => {
    if (enquiryTimerRef.current !== null) window.clearTimeout(enquiryTimerRef.current);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const visible = useMemo(
    () => (filter === "All" ? residences : residences.filter((r) => r.type === filter)),
    [filter],
  );

  return (
    <section id="residences" className="relative overflow-hidden bg-ink text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(70% 50% at 85% 0%, rgba(194,165,120,0.09), transparent 60%), radial-gradient(50% 40% at 0% 100%, rgba(138,154,140,0.08), transparent 70%)",
        }}
      />
      <div className="shell relative py-20 md:py-28 lg:py-36">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead
              tone="light"
              eyebrow="The residences"
              title={[
                "Homes that meet you",
                <span key="2">
                  at your <em className="text-gold-2/95">highest.</em>
                </span>,
              ]}
            />
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={100}>
              <p className="max-w-md text-[0.9rem] leading-[1.95] font-light text-ivory/55 lg:ml-auto">
                Four homes to a floor, each with a private lift lobby, deep planted
                decks and a view that changes with the hour. Choose from curated
                3 &amp; 4 bedroom residences, or one of three duplex penthouses.
              </p>
              <div className="mt-6 flex items-center gap-3 text-[8.5px] tracking-[0.24em] text-gold-2/70 uppercase lg:justify-end">
                <span className="h-px w-8 bg-gold/40" />
                118 residences · 4 per floor
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-y border-ivory/12 py-4 sm:flex-row sm:items-center sm:justify-between md:mt-16">
          <div className="hide-scrollbar -mx-1 flex items-center gap-1 overflow-x-auto px-1">
            {residenceFilters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={cn(
                  "relative min-h-11 shrink-0 px-3.5 py-2.5 text-[9.5px] font-medium tracking-[0.2em] uppercase transition-colors duration-300 md:min-h-0 md:px-5",
                  filter === item ? "text-gold-2" : "text-ivory/45 hover:text-ivory/80",
                )}
              >
                {item}
                <span
                  className={cn(
                    "absolute inset-x-2 -bottom-[17px] h-px bg-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    filter === item ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onFinder}
            data-cursor="Find"
            className="group inline-flex shrink-0 items-center justify-between gap-4 border border-gold/45 px-4 py-2.5 font-mono text-[8px] tracking-[0.16em] text-gold-2 uppercase transition-all duration-500 hover:border-gold hover:bg-gold hover:text-ink"
          >
            <Sparkles className="h-3 w-3" strokeWidth={1.5} />
            Not sure? Find your residence
            <ArrowUpRight
              className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>

        <div key={filter} className="mt-8 grid gap-px bg-ivory/10 md:grid-cols-2 lg:mt-10">
          {visible.map((residence, i) => (
            <article
              key={residence.id}
              className="group fade-in-soft relative bg-ink"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img decoding="async"
                  src={residence.image}
                  alt={`${residence.name} — ${residence.typeLabel} at Avira Heights`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.055]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-ink/20" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-6">
                  <span className="font-display text-sm tracking-[0.2em] text-ivory/60">
                    {String(residences.findIndex((r) => r.id === residence.id) + 1).padStart(2, "0")}
                  </span>
                  {residence.tag && (
                    <span className="border border-ivory/25 bg-ink/30 px-3 py-1.5 text-[7.5px] font-medium tracking-[0.22em] text-ivory/80 uppercase backdrop-blur-md">
                      {residence.tag}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(residence)}
                  className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-left md:inset-x-6 md:bottom-6"
                  aria-label={`View ${residence.name} residence details`}
                >
                  <span>
                    <span className="block text-[8px] tracking-[0.3em] text-gold-2/80 uppercase">
                      {residence.typeLabel}
                    </span>
                    <span className="mt-1.5 block font-display text-[1.9rem] leading-none font-light md:text-[2.2rem]">
                      {residence.name}
                    </span>
                  </span>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ivory/25 text-ivory/70 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.25} />
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-3 border-t border-ivory/10">
                {[
                  ["Area", residence.area],
                  ["Levels", residence.floors.replace("Levels ", "")],
                  ["Facing", residence.facing],
                ].map(([label, value], idx) => (
                  <div
                    key={label}
                    className={cn("px-4 py-4 md:px-5 md:py-5", idx !== 0 && "border-l border-ivory/10")}
                  >
                    <p className="text-[7.5px] tracking-[0.22em] text-ivory/35 uppercase">
                      {label}
                    </p>
                    <p className="mt-1.5 text-[10px] leading-snug tracking-wide text-ivory/75">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-ivory/10 px-4 py-4 md:px-5">
                <p className="text-[9px] tracking-[0.2em] text-ivory/40 uppercase">
                  {residence.price === "On request" ? (
                    "Price on request"
                  ) : (
                    <>
                      From <span className="text-ivory">{residence.price}*</span>
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(residence)}
                  className="link-u text-[8.5px] font-medium tracking-[0.22em] text-gold-2/90 uppercase"
                >
                  Discover
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-ivory/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[7.5px] leading-relaxed tracking-[0.14em] text-ivory/30 uppercase">
            *Indicative pricing, exclusive of taxes · Showing{" "}
            {String(visible.length).padStart(2, "0")} of 04
          </p>
          <button
            type="button"
            onClick={() => onEnquire("Residence book")}
            className="group inline-flex items-center gap-3 text-[9.5px] font-medium tracking-[0.2em] text-ivory/75 uppercase transition-colors hover:text-gold-2"
          >
            Request the residence book
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-6">
          <button
            type="button"
            aria-label="Close residence details"
            onClick={() => setSelected(null)}
            className="absolute inset-0 bg-ink/85 backdrop-blur-md"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="residence-dialog-title"
            className="zoom-in-soft relative z-10 max-h-[92dvh] w-full max-w-5xl overflow-y-auto bg-ivory text-ink shadow-2xl md:max-h-[92svh] md:grid md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close residence details"
              className="fixed top-5 right-4 z-30 grid h-11 w-11 place-items-center rounded-full border border-ivory/30 bg-ink/55 text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold md:hidden"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <div className="relative h-56 md:h-auto md:min-h-[560px]">
              <img decoding="async"
                src={selected.image}
                alt={`${selected.name} interior`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-ivory md:p-8">
                <p className="text-[8px] tracking-[0.3em] text-gold-2 uppercase">
                  {selected.typeLabel}
                </p>
                <p className="mt-2 font-display text-4xl leading-none font-light">
                  {selected.name}
                </p>
                <p className="mt-2 text-[10px] tracking-[0.16em] text-ivory/60 uppercase">
                  {selected.floors} · {selected.facing}
                </p>
              </div>
            </div>

            <div className="relative p-6 md:p-9">
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute top-5 right-5 hidden h-9 w-9 place-items-center border border-ink/15 text-ink/60 transition-colors hover:border-ink hover:text-ink md:grid"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <Eyebrow className="text-ink/45">Residence details</Eyebrow>
              <p className="mt-4 max-w-sm text-[0.85rem] leading-[1.9] font-light text-ink/65">
                {selected.blurb}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-px border border-ink/10 bg-ink/10">
                {[
                  ["Saleable area", selected.area],
                  ["Carpet area", selected.carpet],
                  ["Levels", selected.floors],
                  ["Price", selected.price],
                ].map(([label, value]) => (
                  <div key={label} className="bg-ivory p-4">
                    <dt className="text-[7.5px] tracking-[0.2em] text-ink/40 uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1.5 font-display text-lg leading-tight text-ink/90">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {selected.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-[10.5px] leading-relaxed text-ink/65"
                  >
                    <Check className="mt-0.5 h-3 w-3 shrink-0 text-gold" strokeWidth={2} />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 border-t border-ink/10 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const context = `${selected.name} residence`;
                    setSelected(null);
                    enquiryTimerRef.current = window.setTimeout(() => onEnquire(context), 180);
                  }}
                  className="btn-fill w-full"
                >
                  Request floor plan &amp; price
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
                <p className="text-center text-[8px] tracking-[0.18em] text-ink/35 uppercase">
                  A residence advisor will respond within one working day
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
