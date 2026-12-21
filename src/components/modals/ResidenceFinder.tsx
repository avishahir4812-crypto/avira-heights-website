import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, RotateCcw, X } from "lucide-react";
import { cn } from "@/utils/cn";
import { residences } from "@/data/content";
import { useLockBody } from "@/lib/hooks";

type Space = "three" | "four" | "penthouse";
type Priority = "light" | "entertain" | "view";
type View = "skyline" | "green" | "panoramic";

type Answers = {
  space?: Space;
  priority?: Priority;
  view?: View;
};

const steps = [
  {
    key: "space" as const,
    index: "01",
    title: "How much room do you need?",
    hint: "Every home has a private lift lobby and a planted deck.",
    options: [
      { value: "three", label: "3 bedrooms", meta: "2,410 — 2,760 sq ft", note: "For a family finding its rhythm" },
      { value: "four", label: "4 bedrooms", meta: "3,280 sq ft", note: "For those who need a little more" },
      { value: "penthouse", label: "A penthouse", meta: "4,950 sq ft", note: "Only three, in the crown of the tower" },
    ],
  },
  {
    key: "priority" as const,
    index: "02",
    title: "What matters most to you?",
    hint: "There is no wrong answer — only a different morning.",
    options: [
      { value: "light", label: "Morning light", meta: "East orientation", note: "Sunrise through 12-foot glass" },
      { value: "entertain", label: "Room to entertain", meta: "Dining for ten", note: "A kitchen made for a full house" },
      { value: "view", label: "The highest view", meta: "Levels 26 — 40", note: "The city, gold at every hour" },
    ],
  },
  {
    key: "view" as const,
    index: "03",
    title: "What should you wake up to?",
    hint: "We will match the floor plate and the orientation.",
    options: [
      { value: "skyline", label: "The city skyline", meta: "East · Sunrise", note: "Banjara Hills turning to glass" },
      { value: "green", label: "Hills & greenery", meta: "North-East", note: "KBR park and the Deccan ridge" },
      { value: "panoramic", label: "360° of sky", meta: "The crown", note: "Nothing above you, and no one beside" },
    ],
  },
];

const resultFor = (answers: Answers) => {
  if (answers.space === "penthouse" || answers.view === "panoramic") {
    return residences.find((r) => r.id === "aurelia")!;
  }
  if (answers.space === "four") return residences.find((r) => r.id === "onyx")!;
  if (answers.priority === "entertain" || answers.view === "green") {
    return residences.find((r) => r.id === "arden")!;
  }
  return residences.find((r) => r.id === "jade")!;
};

export default function ResidenceFinder({
  open,
  onClose,
  onEnquire,
}: {
  open: boolean;
  onClose: () => void;
  onEnquire: (context?: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const stepTimerRef = useRef<number | null>(null);
  const enquiryTimerRef = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  useLockBody(open);

  useEffect(() => {
    if (open) closeButtonRef.current?.focus();
  }, [open]);

  useEffect(() => () => {
    if (stepTimerRef.current !== null) window.clearTimeout(stepTimerRef.current);
    if (enquiryTimerRef.current !== null) window.clearTimeout(enquiryTimerRef.current);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    setStep(0);
    setAnswers({});
  }, [open]);

  if (!open) return null;

  const complete = step === 3;
  const match = useMemo(() => (complete ? resultFor(answers) : null), [complete, answers]);
  const current = useMemo(() => steps[Math.min(step, 2)], [step]);
  const chosen = answers[current.key];

  const choose = (value: string) => {
    setAnswers((prev) => ({ ...prev, [current.key]: value as never }));
    stepTimerRef.current = window.setTimeout(() => setStep((s) => Math.min(3, s + 1)), 260);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <div className="fixed inset-0 z-[88] flex items-stretch justify-center bg-ink/85 backdrop-blur-md md:items-center md:p-6">
      <button
        type="button"
        aria-label="Close residence finder"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
        tabIndex={-1}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="finder-title"
        className="zoom-in-soft relative z-10 flex max-h-[100dvh] w-full max-w-6xl flex-col overflow-y-auto bg-ink text-ivory md:max-h-[92dvh] md:flex-row"
      >
        {/* Visual column */}
        <div className="relative hidden md:block md:w-[42%] md:shrink-0">
          {residences.map((residence) => (
            <img decoding="async"
              key={residence.id}
              src={residence.image}
              alt=""
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
                (match?.image ?? "/images/facade.jpg") === residence.image ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
          <img decoding="async"
            src="/images/facade.jpg"
            alt=""
            className={cn(
              "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
              match ? "opacity-0" : "opacity-100",
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/10" />
          <div className="relative flex h-full flex-col justify-between p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[8px] tracking-[0.24em] text-ivory/60 uppercase">
                Avira · Residence finder
              </span>
              <span className="font-mono text-[8px] tracking-[0.18em] text-gold-2/80">
                {complete ? "Match" : `0${step + 1} / 03`}
              </span>
            </div>

            <div>
              <span className="block h-px w-10 bg-gold/60" />
              <p className="mt-5 font-display text-[1.85rem] leading-[1.15] text-ivory/95">
                &ldquo;The right home is not the largest one. It is the one that
                fits the way you already live.&rdquo;
              </p>
              <p className="mt-4 font-mono text-[7.5px] tracking-[0.22em] text-ivory/35 uppercase">
                Private advisory · Avira Group
              </p>
            </div>
          </div>
        </div>

        {/* Question column */}
        <div className="relative flex flex-1 flex-col p-6 sm:p-8 md:p-10">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[8px] tracking-[0.24em] text-gold uppercase">
              {complete ? "Your match" : "Find your residence"}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close finder"
              data-cursor="Close"
              className="grid h-11 w-11 place-items-center border border-ivory/20 text-ivory/60 transition-colors hover:border-gold hover:text-gold md:h-9 md:w-9"
            >
              <X className="h-4 w-4" strokeWidth={1.25} />
            </button>
          </div>

          <div className="mt-5 flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn(
                  "h-[2px] flex-1 transition-colors duration-500",
                  complete || step > i ? "bg-gold" : step === i ? "bg-ivory/40" : "bg-ivory/12",
                )}
              />
            ))}
          </div>

          {!complete && (
            <div key={step} className="step-enter mt-7 flex flex-col md:flex-1">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-lg text-gold/70 italic">{current.index}</span>
                <h2
                  id="finder-title"
                  className="font-display text-[clamp(1.7rem,3.2vw,2.5rem)] leading-[1.08] tracking-[-0.015em]"
                >
                  {current.title}
                </h2>
              </div>
              <p className="mt-3 max-w-md text-[11px] leading-relaxed font-light text-ivory/45">
                {current.hint}
              </p>

              <div className="mt-6 space-y-2.5">
                {current.options.map((option) => {
                  const isChosen = chosen === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => choose(option.value)}
                      data-cursor="Select"
                      className={cn(
                        "group flex w-full items-center justify-between gap-4 border px-4 py-3.5 text-left transition-all duration-300 sm:px-5 sm:py-4",
                        isChosen
                          ? "border-gold bg-gold/10"
                          : "border-ivory/15 hover:border-ivory/40 hover:bg-ivory/[0.03]",
                      )}
                    >
                      <span className="min-w-0">
                        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <span className="font-display text-[1.2rem] leading-tight text-ivory">
                            {option.label}
                          </span>
                          <span className="font-mono text-[7.5px] tracking-[0.14em] text-ivory/35 uppercase">
                            {option.meta}
                          </span>
                        </span>
                        <span className="mt-1 block text-[10px] leading-snug text-ivory/40">
                          {option.note}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all duration-300",
                          isChosen
                            ? "border-gold bg-gold text-ink"
                            : "border-ivory/25 text-ivory/0 group-hover:border-gold/60 group-hover:text-gold/60",
                        )}
                      >
                        <Check className="h-3 w-3" strokeWidth={2.25} />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4 pt-7 md:mt-auto">
                <button
                  type="button"
                  onClick={() => (step === 0 ? onClose() : setStep((s) => s - 1))}
                  className="inline-flex items-center gap-2 font-mono text-[8px] tracking-[0.18em] text-ivory/45 uppercase transition-colors hover:text-ivory"
                >
                  <ArrowLeft className="h-3 w-3" strokeWidth={1.5} />
                  {step === 0 ? "Exit" : "Back"}
                </button>
                <span className="font-mono text-[7.5px] tracking-[0.16em] text-ivory/25 uppercase">
                  Takes under a minute
                </span>
              </div>
            </div>
          )}

          {complete && match && (
            <div className="step-enter mt-6 flex flex-col md:flex-1">
              <div className="relative mb-5 h-36 overflow-hidden md:hidden">
                <img decoding="async" src={match.image} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
              </div>

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[8px] tracking-[0.22em] text-gold-2/80 uppercase">
                    {match.typeLabel}
                  </p>
                  <h2
                    id="finder-title"
                    className="mt-2 font-display text-[clamp(2.2rem,4.4vw,3.2rem)] leading-none tracking-[-0.02em]"
                  >
                    {match.name}
                  </h2>
                </div>
                <span className="mt-1 rounded-full border border-gold/40 px-3 py-1 font-mono text-[7px] tracking-[0.14em] text-gold-2 uppercase">
                  Recommended
                </span>
              </div>

              <p className="mt-3 max-w-md text-[11.5px] leading-[1.8] font-light text-ivory/55">
                {match.blurb}
              </p>

              <dl className="mt-5 grid grid-cols-3 border-y border-ivory/12">
                {[
                  ["Area", match.area],
                  ["Levels", match.floors.replace("Levels ", "")],
                  ["Price", match.price],
                ].map(([label, value], i) => (
                  <div
                    key={label}
                    className={cn("py-3.5 pr-3", i !== 0 && "border-l border-ivory/12 pl-4")}
                  >
                    <dt className="font-mono text-[7px] tracking-[0.16em] text-ivory/35 uppercase">
                      {label}
                    </dt>
                    <dd className="mt-1.5 font-display text-[0.98rem] leading-tight text-ivory/90">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {match.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-1.5 text-[9.5px] tracking-wide text-ivory/55"
                  >
                    <span className="h-1 w-1 rotate-45 bg-gold/80" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="space-y-3 pt-7 md:mt-auto">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    enquiryTimerRef.current = window.setTimeout(
                      () => onEnquire(`${match.name} — matched by the residence finder`),
                      240,
                    );
                  }}
                  data-cursor="Enquire"
                  className="group flex w-full items-center justify-between bg-gold px-5 py-4 font-mono text-[9px] font-medium tracking-[0.16em] text-ink uppercase transition-colors hover:bg-ivory"
                >
                  Enquire about {match.name}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                    strokeWidth={1.5}
                  />
                </button>
                <div className="flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex items-center gap-2 font-mono text-[8px] tracking-[0.16em] text-ivory/45 uppercase transition-colors hover:text-ivory"
                  >
                    <RotateCcw className="h-3 w-3" strokeWidth={1.5} /> Start again
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="font-mono text-[8px] tracking-[0.16em] text-ivory/45 uppercase transition-colors hover:text-ivory"
                  >
                    Keep browsing
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
