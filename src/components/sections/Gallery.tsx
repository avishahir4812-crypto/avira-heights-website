import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { Reveal, SectionHead } from "@/components/ui";
import { gallery } from "@/data/content";
import { useLockBody } from "@/lib/hooks";

export default function Gallery({
  onEnquire,
}: {
  onEnquire: (context?: string) => void;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const reelRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, startX: 0, startLeft: 0, moved: false });
  const dragResetTimerRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useLockBody(index !== null);

  useEffect(() => {
    if (index !== null) closeButtonRef.current?.focus();
  }, [index]);

  useEffect(() => () => {
    if (dragResetTimerRef.current !== null) {
      window.clearTimeout(dragResetTimerRef.current);
    }
  }, []);

  const go = (delta: number) =>
    setIndex((current) =>
      current === null ? current : (current + delta + gallery.length) % gallery.length,
    );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const el = reelRef.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const max = el.scrollWidth - el.clientWidth;
        setProgress(max > 0 ? el.scrollLeft / max : 0);
        frame = 0;
      });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  const scrollByCard = (dir: number) => {
    const el = reelRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-reel-card]");
    const step = card ? card.offsetWidth + 16 : el.clientWidth * 0.7;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    const el = reelRef.current;
    if (!el) return;
    drag.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
    el.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const el = reelRef.current;
    if (!el || !drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    el.scrollLeft = drag.current.startLeft - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
    dragResetTimerRef.current = window.setTimeout(() => {
      drag.current.moved = false;
    }, 40);
  };

  const active = useMemo(
    () => (index !== null ? gallery[index] : null),
    [index],
  );

  return (
    <section id="gallery" className="relative overflow-hidden bg-ivory-2 py-20 md:py-28 lg:py-32">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead
              eyebrow="The gallery"
              title={[
                "A glimpse of",
                <span key="2">
                  the life <em className="text-ink/70">within.</em>
                </span>,
              ]}
            />
          </div>
          <div className="lg:col-span-5 lg:pb-2">
            <Reveal delay={100}>
              <div className="flex items-end justify-between gap-6">
                <p className="max-w-[19rem] text-[0.9rem] leading-[1.8] font-light text-ink/55">
                  Interiors, light and landscape — photographed at Avira Heights.
                  Drag the reel, or open a frame.
                </p>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollByCard(-1)}
                    aria-label="Previous images"
                    data-cursor="Prev"
                    className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink/55 transition-colors hover:border-ink hover:text-ink"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.25} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollByCard(1)}
                    aria-label="Next images"
                    data-cursor="Next"
                    className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink/55 transition-colors hover:border-ink hover:text-ink"
                  >
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.25} />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="mt-10 lg:mt-14">
        <div
          ref={reelRef}
          data-cursor="Drag"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          className={cn(
            "reel flex gap-4 overflow-x-auto px-[1.35rem] pb-2 md:px-10 xl:px-16",
            drag.current.down ? "cursor-grabbing select-none" : "cursor-grab",
          )}
        >
          {gallery.map((item, i) => (
            <button
              key={item.src + i}
              data-reel-card
              data-cursor="Open"
              type="button"
              onClick={() => {
                if (drag.current.moved) return;
                setIndex(i);
              }}
              aria-label={`Open image: ${item.caption}`}
              className="reel-card group relative w-[78%] shrink-0 overflow-hidden bg-sand/40 text-left sm:w-[46%] lg:w-[30.5%]"
            >
              <span className="relative block aspect-[4/5] w-full overflow-hidden">
                <img decoding="async"
                  src={item.src}
                  alt={item.caption}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-ink/25" />

              <span className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
                <span className="border border-ivory/25 bg-ink/25 px-2.5 py-1 font-mono text-[7px] tracking-[0.18em] text-ivory/80 uppercase backdrop-blur-sm">
                  {item.tag}
                </span>
                <span className="font-display text-[0.95rem] text-ivory/55 italic">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>

              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 md:p-5">
                <span>
                  <span className="block font-mono text-[7px] tracking-[0.2em] text-gold-2/80 uppercase">
                    {item.tag}
                  </span>
                  <span className="mt-1.5 block font-display text-[1.15rem] leading-tight text-ivory">
                    {item.caption}
                  </span>
                </span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ivory/30 text-ivory/80 transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
                  <Expand className="h-3 w-3" strokeWidth={1.5} />
                </span>
              </span>

              <span className="pointer-events-none absolute inset-3 border border-ivory/0 transition-colors duration-500 group-hover:border-ivory/20" />
            </button>
          ))}

          <div className="flex w-[54%] shrink-0 items-center px-2 sm:w-[22%] lg:w-[12%]">
            <div className="border-t border-ink/15 pt-4">
              <p className="font-display text-[1.3rem] leading-snug text-ink/70 italic">
                More, on request.
              </p>
              <button
                type="button"
                onClick={() => onEnquire("Full image portfolio")}
                className="group mt-3 inline-flex items-center gap-2 font-mono text-[8px] tracking-[0.16em] text-ink/55 uppercase transition-colors hover:text-ink"
              >
                Full portfolio
                <ArrowUpRight
                  className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="shell mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="relative h-px w-28 bg-ink/15 sm:w-40">
            <span
              className="absolute inset-y-0 left-0 bg-gold transition-[width] duration-200"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
          <span className="font-mono text-[8px] tracking-[0.18em] text-ink/40 uppercase">
            Drag · {String(Math.round(progress * 100)).padStart(2, "0")}%
          </span>
        </div>
        <p className="max-w-lg font-mono text-[7.5px] leading-relaxed tracking-[0.14em] text-ink/35 uppercase">
          Artistic impressions · Private viewings of the experience centre daily
        </p>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery viewer"
          className="fade-in-soft fixed inset-0 z-[90] flex flex-col bg-ink/97 text-ivory backdrop-blur-xl"
          onClick={() => setIndex(null)}
        >
          <div className="flex items-center justify-between gap-4 px-5 py-5 md:px-8">
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
                <path d="M16 4.5 27.5 27.5h-5.1L16 13.2l-6.4 14.3H4.5L16 4.5Z" fill="#C1A274" />
              </svg>
              <span className="font-mono text-[8px] tracking-[0.24em] text-ivory/50 uppercase">
                The Avira Gallery
              </span>
            </div>
            <div className="flex items-center gap-5">
              <span className="font-mono text-[10px] tracking-[0.12em] text-ivory/60">
                {String((index ?? 0) + 1).padStart(2, "0")}{" "}
                <span className="text-ivory/25">/ {String(gallery.length).padStart(2, "0")}</span>
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(null);
                }}
                aria-label="Close gallery"
                className="grid h-11 w-11 place-items-center border border-ivory/20 text-ivory/70 transition-colors hover:border-gold hover:text-gold md:h-9 md:w-9"
              >
                <X className="h-4 w-4" strokeWidth={1.25} />
              </button>
            </div>
          </div>

          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-2 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-ivory/20 bg-ink/40 text-ivory/70 backdrop-blur-md transition-all hover:border-gold hover:text-gold sm:left-5 sm:h-12 sm:w-12"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.25} />
            </button>
            <img decoding="async"
              key={active.src}
              src={active.src}
              alt={active.caption}
              className="zoom-in-soft max-h-[66dvh] w-auto max-w-full object-contain shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] md:max-h-[66svh]"
            />
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full border border-ivory/20 bg-ink/40 text-ivory/70 backdrop-blur-md transition-all hover:border-gold hover:text-gold sm:right-5 sm:h-12 sm:w-12"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>

          <div className="relative flex flex-col gap-4 px-5 py-5 md:flex-row md:items-end md:justify-between md:px-8">
            <div>
              <p className="font-mono text-[7.5px] tracking-[0.24em] text-gold-2/80 uppercase">
                {active.tag}
              </p>
              <p className="mt-1.5 font-display text-xl text-ivory/90">{active.caption}</p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              {gallery.map((item, i) => (
                <button
                  key={item.src + i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIndex(i);
                  }}
                  aria-label={`View ${item.caption}`}
                  className={cn(
                    "h-10 w-12 overflow-hidden border transition-all duration-300",
                    i === index
                      ? "border-gold opacity-100"
                      : "border-transparent opacity-40 hover:opacity-80",
                  )}
                >
                  <img decoding="async" src={item.src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
