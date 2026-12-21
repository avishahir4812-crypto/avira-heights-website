import { memo, useMemo, useState } from "react";
import { ArrowUpRight, Car, MapPin, Navigation } from "lucide-react";
import { cn } from "@/utils/cn";
import { Eyebrow, Reveal, SectionHead } from "@/components/ui";
import { placeCategories, places, project } from "@/data/content";

export default memo(function Location({
  onEnquire,
}: {
  onEnquire: (context?: string) => void;
}) {
  const [category, setCategory] = useState("All");
  const [activeId, setActiveId] = useState("kbr");

  const filtered = useMemo(
    () => (category === "All" ? places : places.filter((p) => p.category === category)),
    [category],
  );
  const visibleIds = useMemo(() => new Set(filtered.map((p) => p.id)), [filtered]);

  return (
    <section id="location" className="relative overflow-hidden bg-ivory py-20 md:py-28 lg:py-36">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead
              eyebrow="The address"
              title={[
                "Banjara Hills,",
                <span key="2">
                  at the centre of <em className="text-ink/70">everything.</em>
                </span>,
              ]}
            />
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={100}>
              <p className="max-w-md text-[0.9rem] leading-[1.95] font-light text-ink/60 lg:ml-auto">
                Set back from Road No. 12, yet minutes from the city&rsquo;s most
                established schools, hospitals, restaurants and workspaces. The rare
                address that is both quiet and connected.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid border border-ink/10 lg:mt-16 lg:grid-cols-12">
          <Reveal variant="scale" className="relative lg:col-span-7">
            <div className="relative h-[24rem] overflow-hidden bg-ink sm:h-[30rem] lg:h-full lg:min-h-[34rem]">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(80% 70% at 50% 45%, #1b2f26 0%, #12211b 55%, #0c1512 100%)",
                }}
              />

              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                <path
                  d="M-5 74 C 18 68, 26 55, 44 52 S 76 44, 105 30"
                  fill="none"
                  stroke="#F4F0E7"
                  strokeOpacity="0.22"
                  strokeWidth="0.7"
                />
                <path
                  d="M-5 88 C 22 82, 35 70, 52 68 S 82 58, 105 50"
                  fill="none"
                  stroke="#F4F0E7"
                  strokeOpacity="0.12"
                  strokeWidth="0.5"
                />
                <path
                  d="M18 -5 C 22 20, 32 32, 50 45 S 66 74, 62 105"
                  fill="none"
                  stroke="#F4F0E7"
                  strokeOpacity="0.2"
                  strokeWidth="0.6"
                />
                <path
                  d="M78 -5 C 72 22, 64 34, 68 54 S 82 82, 88 105"
                  fill="none"
                  stroke="#F4F0E7"
                  strokeOpacity="0.15"
                  strokeWidth="0.5"
                />
                <path
                  d="M-5 30 C 24 34, 40 24, 55 20 S 84 18, 105 8"
                  fill="none"
                  stroke="#C2A578"
                  strokeOpacity="0.25"
                  strokeWidth="0.5"
                  strokeDasharray="1.6 1.6"
                />
                <path
                  d="M0 58 C 20 55, 34 62, 50 60 S 80 66, 100 62"
                  fill="none"
                  stroke="#F4F0E7"
                  strokeOpacity="0.08"
                  strokeWidth="0.35"
                />
                <path
                  d="M4 14 C 22 22, 26 42, 44 42 S 70 34, 94 40"
                  fill="none"
                  stroke="#F4F0E7"
                  strokeOpacity="0.09"
                  strokeWidth="0.35"
                />
                <path
                  d="M30 96 C 34 78, 44 68, 58 68 S 78 78, 96 92"
                  fill="none"
                  stroke="#F4F0E7"
                  strokeOpacity="0.08"
                  strokeWidth="0.35"
                />

                <path
                  d="M30 62 C 34 56, 42 56, 43 63 C 44 70, 36 76, 31 72 C 27 68, 27 65, 30 62 Z"
                  fill="#8A9A8C"
                  fillOpacity="0.18"
                  stroke="#8A9A8C"
                  strokeOpacity="0.3"
                  strokeWidth="0.3"
                />
                <path
                  d="M6 40 C 12 34, 22 36, 23 43 C 24 50, 14 52, 9 49 C 5 46, 3 44, 6 40 Z"
                  fill="#C2A578"
                  fillOpacity="0.07"
                  stroke="#C2A578"
                  strokeOpacity="0.16"
                  strokeWidth="0.3"
                />

                <circle
                  cx="50"
                  cy="47"
                  r="13"
                  fill="none"
                  stroke="#C2A578"
                  strokeOpacity="0.28"
                  strokeWidth="0.3"
                  strokeDasharray="1.2 1.6"
                />
                <circle
                  cx="50"
                  cy="47"
                  r="21"
                  fill="none"
                  stroke="#C2A578"
                  strokeOpacity="0.12"
                  strokeWidth="0.25"
                />

              </svg>

              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                <span className="absolute top-[55%] left-[21%] text-[5.5px] tracking-[0.26em] text-ivory/25 uppercase md:text-[6.5px]">
                  KBR National Park
                </span>
                <span className="absolute top-[12%] right-[9%] text-[5.5px] tracking-[0.26em] text-ivory/25 uppercase md:text-[6.5px]">
                  Jubilee Hills
                </span>
                <span className="absolute top-[29%] left-[6%] text-[5.5px] tracking-[0.26em] text-ivory/20 uppercase md:text-[6.5px]">
                  Banjara Hills
                </span>
                <span className="absolute top-[86%] left-[22%] text-[5.5px] tracking-[0.28em] text-gold/45 uppercase md:text-[6.5px]">
                  Road No. 12
                </span>
              </div>

              <div className="absolute top-5 left-5 flex items-center gap-2.5 rounded-none border border-ivory/15 bg-ink/40 px-3 py-2 backdrop-blur-md">
                <Navigation className="h-3 w-3 text-gold" strokeWidth={1.5} />
                <span className="text-[7.5px] tracking-[0.24em] text-ivory/70 uppercase">
                  Banjara Hills · 17.4126° N, 78.4321° E
                </span>
              </div>

              <span className="absolute top-5 right-5 flex flex-col items-center gap-1 text-ivory/40">
                <span className="font-display text-xs">N</span>
                <ArrowUpRight className="h-3 w-3 -rotate-45" strokeWidth={1} />
              </span>

              {filtered.map((place) =>
                place.anchor ? (
                  <div
                    key={place.id}
                    className="absolute z-10"
                    style={{ left: `${place.x}%`, top: `${place.y}%`, transform: "translate(-50%, -50%)" }}
                  >
                    <span className="absolute inset-0 -m-6 animate-ping rounded-full border border-gold/30" />
                    <span className="absolute inset-0 -m-3 rounded-full border border-gold/40" />
                    <span className="relative grid h-4 w-4 place-items-center rounded-full bg-gold shadow-[0_0_22px_rgba(194,165,120,0.7)]">
                      <span className="h-1 w-1 rounded-full bg-ink" />
                    </span>
                    <span className="absolute top-6 left-1/2 -translate-x-1/2 border border-gold/30 bg-ink/80 px-2.5 py-1.5 text-[6.5px] tracking-[0.22em] whitespace-nowrap text-gold-2 uppercase backdrop-blur-sm">
                      Avira Heights
                    </span>
                  </div>
                ) : (
                  <button
                    key={place.id}
                    type="button"
                    aria-label={`${place.name}, ${place.distance} away`}
                    onMouseEnter={() => setActiveId(place.id)}
                    onFocus={() => setActiveId(place.id)}
                    onClick={() => setActiveId(place.id)}
                    className={cn(
                      "group absolute z-10 grid h-5 w-5 place-items-center transition-all duration-500 max-md:portrait:h-11 max-md:portrait:w-11",
                      visibleIds.has(place.id) ? "opacity-100" : "pointer-events-none opacity-20",
                    )}
                    style={{ left: `${place.x}%`, top: `${place.y}%`, transform: "translate(-50%, -50%)" }}
                  >
                    <span
                      className={cn(
                        "block rounded-full border transition-all duration-500",
                        activeId === place.id
                          ? "h-2.5 w-2.5 border-gold bg-gold"
                          : "h-1.5 w-1.5 border-ivory/50 bg-ivory/20 group-hover:border-gold-2 group-hover:bg-gold-2",
                      )}
                    />
                    <span
                      className={cn(
                        "pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 border border-ivory/15 bg-ink/85 px-2 py-1 text-[6px] tracking-[0.16em] whitespace-nowrap text-ivory/85 uppercase transition-opacity duration-300",
                        activeId === place.id ? "opacity-100" : "opacity-0",
                      )}
                    >
                      {place.name}
                    </span>
                  </button>
                ),
              )}

              <div className="absolute bottom-5 left-5 flex items-center gap-3 text-[7px] tracking-[0.22em] text-ivory/35 uppercase">
                <span className="relative h-8 w-8">
                  <span className="absolute inset-0 rounded-full border border-ivory/25" />
                  <span className="absolute top-1/2 left-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 bg-gold" />
                  <ArrowUpRight className="absolute -top-0.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -rotate-45 text-gold" strokeWidth={1.5} />
                </span>
                Indicative map, not to scale
              </div>
              <div className="absolute right-5 bottom-5 flex items-center gap-2 text-[7px] tracking-[0.2em] text-ivory/30 uppercase">
                <Car className="h-3 w-3" strokeWidth={1.25} />
                Drive times shown
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <div className="border-b border-ink/10 px-5 py-5 md:px-7">
              <Eyebrow className="text-ink/40">Neighbourhood</Eyebrow>
              <div className="hide-scrollbar mt-4 flex gap-1.5 overflow-x-auto">
                {placeCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    aria-pressed={category === cat}
                    className={cn(
                      "min-h-11 shrink-0 border px-4 py-2.5 text-[8px] font-medium tracking-[0.16em] uppercase transition-all duration-300 md:min-h-0 md:px-3 md:py-1.5",
                      category === cat
                        ? "border-ink bg-ink text-ivory"
                        : "border-ink/15 text-ink/50 hover:border-ink/40 hover:text-ink/80",
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-h-[24rem] overflow-y-auto lg:max-h-[26rem]">
              {filtered.map((place) => (
                <button
                  key={place.id}
                  type="button"
                  onMouseEnter={() => setActiveId(place.id)}
                  onFocus={() => setActiveId(place.id)}
                  onClick={() => setActiveId(place.id)}
                  className={cn(
                    "group flex w-full items-center justify-between gap-4 border-b border-ink/8 px-5 py-4 text-left transition-colors duration-300 md:px-7",
                    activeId === place.id ? "bg-ivory-2" : "hover:bg-ivory-2/60",
                    place.anchor && "bg-ink/[0.04]",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-3.5">
                    <MapPin
                      className={cn(
                        "h-3.5 w-3.5 shrink-0 transition-colors",
                        place.anchor ? "text-gold" : "text-ink/25 group-hover:text-gold",
                      )}
                      strokeWidth={1.25}
                    />
                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block truncate text-[11.5px] font-medium tracking-wide",
                          activeId === place.id ? "text-ink" : "text-ink/70",
                        )}
                      >
                        {place.name}
                      </span>
                      <span className="mt-0.5 block text-[7.5px] tracking-[0.18em] text-ink/35 uppercase">
                        {place.category}
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block font-display text-[0.95rem] text-ink/75">
                      {place.distance}
                    </span>
                    <span className="mt-0.5 block text-[7px] tracking-[0.18em] text-ink/35 uppercase">
                      {place.minutes}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <div className="px-5 py-5 md:px-7">
              <p className="text-[8px] leading-relaxed tracking-[0.14em] text-ink/35 uppercase">
                {project.address} · Distances and drive times are indicative
              </p>
              <button
                type="button"
                onClick={() => onEnquire("Site visit")}
                className="group mt-4 inline-flex items-center gap-3 text-[9px] font-medium tracking-[0.22em] text-ink/75 uppercase transition-colors hover:text-ink"
              >
                Arrange a chauffeured site visit
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
