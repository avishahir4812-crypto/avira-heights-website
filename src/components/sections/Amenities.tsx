import { memo } from "react";
import {
  ArrowUpRight,
  Armchair,
  BellRing,
  Clapperboard,
  Dumbbell,
  Flower2,
  Palette,
  Sprout,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { Reveal, SectionHead } from "@/components/ui";
import { amenities } from "@/data/content";

const icons: Record<string, LucideIcon> = {
  waves: Waves,
  armchair: Armchair,
  flower: Flower2,
  dumbbell: Dumbbell,
  sprout: Sprout,
  clapperboard: Clapperboard,
  bell: BellRing,
  palette: Palette,
};

const featured = amenities.filter((a) => a.image);
const remaining = amenities.filter((a) => !a.image);

export default memo(function Amenities({
  onEnquire,
}: {
  onEnquire: (context?: string) => void;
}) {
  return (
    <section id="amenities" className="relative overflow-hidden bg-ink text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 40% at 15% 0%, rgba(194,165,120,0.08), transparent 60%), radial-gradient(45% 40% at 95% 85%, rgba(138,154,140,0.09), transparent 70%)",
        }}
      />
      <div className="shell relative py-20 md:py-28 lg:py-36">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead
              tone="light"
              eyebrow="Amenities · The Avira Club"
              title={[
                "A life,",
                <span key="2">
                  well <em className="text-gold-2/95">attended.</em>
                </span>,
              ]}
            />
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={100}>
              <p className="max-w-md text-[0.9rem] leading-[1.95] font-light text-ivory/55 lg:ml-auto">
                Not a list of facilities, but a rhythm for the day — a swim before
                the city wakes, a desk in the library, a table for ten in the evening.
                Everything within a two-minute walk of your lift lobby.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-12 lg:mt-16 lg:gap-5">
          {featured.map((amenity, index) => (
            <Reveal
              key={amenity.id}
              delay={index * 110}
              className={cn(index === 0 ? "md:col-span-7" : "md:col-span-5")}
            >
              <article className="hover-zoom group relative h-[22rem] overflow-hidden bg-ink-3 sm:h-[26rem] lg:h-[30rem]">
                <img decoding="async"
                  src={amenity.image}
                  alt={amenity.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/10 transition-opacity duration-700 group-hover:from-ink/95" />
                <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-7">
                  <span className="text-[8px] tracking-[0.28em] text-ivory/70 uppercase">
                    {amenity.meta}
                  </span>
                  <span className="font-display text-xs text-ivory/45">
                    {String(index + 1).padStart(2, "0")} / 08
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                  <h3 className="font-display text-[1.85rem] leading-none font-light md:text-[2.4rem]">
                    {amenity.title}
                  </h3>
                  <div className="grid grid-rows-[1fr] transition-all duration-700 md:grid-rows-[0fr] md:opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100">
                    <p className="overflow-hidden text-[11px] leading-[1.8] font-light text-ivory/65">
                      <span className="block pt-3 md:max-w-sm">{amenity.body}</span>
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-ivory/20 pt-4">
                    <span className="text-[8px] tracking-[0.26em] text-gold-2/80 uppercase">
                      The Avira Club
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ivory/50 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-gold-2"
                      strokeWidth={1.25}
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid border-t border-l border-ivory/10 sm:grid-cols-2 lg:mt-5 lg:grid-cols-3">
          {remaining.map((amenity, index) => {
            const Icon = icons[amenity.icon] ?? Waves;
            return (
              <Reveal
                key={amenity.id}
                delay={(index % 3) * 90}
                className="group relative border-r border-b border-ivory/10 px-5 py-7 transition-colors duration-500 hover:bg-ivory/[0.035] md:px-6 md:py-8"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-ivory/15 text-gold-2/80 transition-all duration-500 group-hover:border-gold/60 group-hover:bg-gold group-hover:text-ink">
                    <Icon className="h-4 w-4" strokeWidth={1.25} />
                  </span>
                  <span className="font-display text-[11px] tracking-[0.2em] text-ivory/25">
                    {String(index + 3).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[1.45rem] leading-tight font-light text-ivory/90">
                  {amenity.title}
                </h3>
                <p className="mt-2 max-w-[19rem] text-[10.5px] leading-[1.8] font-light text-ivory/45">
                  {amenity.body}
                </p>
                <p className="mt-5 flex items-center gap-2.5 text-[7.5px] tracking-[0.24em] text-ivory/30 uppercase">
                  <span className="h-px w-4 bg-gold/50" />
                  {amenity.meta}
                </p>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-7 border-t border-ivory/12 pt-8 md:flex-row md:items-end md:justify-between">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-12">
            {[
              ["45,000", "Sq. ft. clubhouse"],
              ["30+", "Curated experiences"],
              ["07", "Sky gardens"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-2xl leading-none font-light text-ivory/90 md:text-3xl">
                  {value}
                </p>
                <p className="mt-1.5 text-[7.5px] tracking-[0.2em] text-ivory/35 uppercase">
                  {label}
                </p>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onEnquire("The Avira Club tour")}
            className="group inline-flex items-center justify-between gap-8 border border-ivory/20 px-6 py-4 text-[9px] font-medium tracking-[0.22em] text-ivory/80 uppercase transition-all duration-500 hover:border-gold hover:bg-gold hover:text-ink"
          >
            Book a club tour
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.5}
            />
          </button>
        </div>
      </div>
    </section>
  );
});
