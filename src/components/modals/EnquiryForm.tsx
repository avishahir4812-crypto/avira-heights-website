import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, CheckCircle2, Loader2, Phone } from "lucide-react";
import { cn } from "@/utils/cn";
import { project } from "@/data/content";

type Fields = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof Fields, string>>;

const interestOptions = ["3 Bedroom residence", "4 Bedroom residence", "Sky penthouse", "Not sure yet"];

export default function EnquiryForm({
  compact = false,
  context,
  tone = "light",
}: {
  compact?: boolean;
  context?: string;
  tone?: "light" | "dark";
}) {
  const ctx = (context ?? "").toLowerCase();
  const initialInterest = ctx.includes("penthouse") || ctx.includes("aurelia")
    ? "Sky penthouse"
    : ctx.includes("4 bedroom") || ctx.includes("onyx")
      ? "4 Bedroom residence"
      : ctx.includes("3 bedroom") || ctx.includes("jade") || ctx.includes("arden")
        ? "3 Bedroom residence"
        : "";
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    phone: "",
    interest: initialInterest,
    message: context ? `I'd like to know more about ${context.toLowerCase()}.` : "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const submissionTimerRef = useRef<number | null>(null);

  useEffect(() => () => {
    if (submissionTimerRef.current !== null) {
      window.clearTimeout(submissionTimerRef.current);
    }
  }, []);

  const dark = tone === "dark";

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Errors = {};
    if (fields.name.trim().length < 2) next.name = "Please share your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim()))
      next.email = "A valid email is needed to send the details.";
    if (fields.phone.replace(/\D/g, "").length < 8)
      next.phone = "Please enter a reachable phone number.";
    if (!fields.interest) next.interest = "Select the residence you're interested in.";
    if (!fields.consent) next.consent = "Please agree to be contacted about this enquiry.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    submissionTimerRef.current = window.setTimeout(() => setStatus("sent"), 950);
  };

  const inputBase = cn(
    "w-full border-b bg-transparent pb-2.5 pt-1 text-[12.5px] font-light tracking-wide outline-none transition-colors duration-300 placeholder:text-[10px]",
    dark
      ? "border-ivory/20 text-ivory placeholder:text-ivory/25 focus:border-gold-2"
      : "border-ink/20 text-ink placeholder:text-ink/25 focus:border-gold",
  );
  const labelBase = cn(
    "mb-2 block text-[7.5px] font-medium tracking-[0.24em] uppercase",
    dark ? "text-ivory/40" : "text-ink/45",
  );
  const errorBase = "mt-1.5 text-[9.5px] leading-snug text-[#b4684f]";

  if (status === "sent") {
    return (
      <div className="fade-in-soft flex min-h-[19rem] flex-col justify-center py-4">
        <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/40 text-gold">
          <CheckCircle2 className="h-6 w-6" strokeWidth={1} />
        </span>
        <h3
          className={cn(
            "mt-6 font-display text-[2rem] leading-tight font-light",
            dark ? "text-ivory" : "text-ink",
          )}
        >
          Thank you, {fields.name.split(" ")[0]}.
        </h3>
        <p
          className={cn(
            "mt-3 max-w-sm text-[11.5px] leading-[1.9] font-light",
            dark ? "text-ivory/55" : "text-ink/55",
          )}
        >
          Your request has reached the Avira residences team. A private advisor will
          be in touch within one working day to share floor plans, pricing and
          available viewing times.
        </p>
        <div
          className={cn(
            "mt-6 flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between",
            dark ? "border-ivory/15" : "border-ink/10",
          )}
        >
          <a
            href={`tel:${project.phoneHref}`}
            className={cn(
              "inline-flex items-center gap-2 text-[10px] tracking-[0.14em] uppercase",
              dark ? "text-gold-2" : "text-ink/70 hover:text-ink",
            )}
          >
            <Phone className="h-3 w-3" strokeWidth={1.5} /> {project.phone}
          </a>
          <button
            type="button"
            onClick={() => {
              setFields({
                name: "",
                email: "",
                phone: "",
                interest: "",
                message: "",
                consent: false,
              });
              setStatus("idle");
            }}
            className={cn(
              "link-u self-start text-[8.5px] font-medium tracking-[0.22em] uppercase",
              dark ? "text-ivory/50" : "text-ink/45",
            )}
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className={cn("grid gap-5", compact ? "grid-cols-1" : "sm:grid-cols-2")}>
        <div>
          <label className={labelBase} htmlFor={`name-${compact ? "m" : "s"}`}>
            Full name <span className="text-gold">*</span>
          </label>
          <input
            id={`name-${compact ? "m" : "s"}`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            className={cn(inputBase, errors.name && "border-[#b4684f]")}
          />
          {errors.name && <p className={errorBase}>{errors.name}</p>}
        </div>
        <div>
          <label className={labelBase} htmlFor={`phone-${compact ? "m" : "s"}`}>
            Phone <span className="text-gold">*</span>
          </label>
          <input
            id={`phone-${compact ? "m" : "s"}`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+91 00000 00000"
            value={fields.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            className={cn(inputBase, errors.phone && "border-[#b4684f]")}
          />
          {errors.phone && <p className={errorBase}>{errors.phone}</p>}
        </div>
      </div>

      <div className={cn("grid gap-5", compact ? "grid-cols-1" : "sm:grid-cols-2")}>
        <div>
          <label className={labelBase} htmlFor={`email-${compact ? "m" : "s"}`}>
            Email <span className="text-gold">*</span>
          </label>
          <input
            id={`email-${compact ? "m" : "s"}`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={fields.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            className={cn(inputBase, errors.email && "border-[#b4684f]")}
          />
          {errors.email && <p className={errorBase}>{errors.email}</p>}
        </div>
        <div>
          <label className={labelBase} htmlFor={`interest-${compact ? "m" : "s"}`}>
            I&rsquo;m interested in <span className="text-gold">*</span>
          </label>
          <div className="relative">
            <select
              id={`interest-${compact ? "m" : "s"}`}
              name="interest"
              value={fields.interest}
              onChange={(e) => set("interest", e.target.value)}
              aria-invalid={Boolean(errors.interest)}
              className={cn(
                inputBase,
                "cursor-pointer appearance-none pr-7",
                !fields.interest && (dark ? "text-ivory/25" : "text-ink/30"),
                errors.interest && "border-[#b4684f]",
              )}
            >
              <option value="" className="text-ink">
                Select a residence
              </option>
              {interestOptions.map((option) => (
                <option key={option} value={option} className="text-ink">
                  {option}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 12 8"
              className={cn("pointer-events-none absolute right-0 bottom-3.5 h-2 w-3", dark ? "fill-ivory/50" : "fill-ink/40")}
              aria-hidden="true"
            >
              <path d="M6 8 0 0h12L6 8Z" />
            </svg>
          </div>
          {errors.interest && <p className={errorBase}>{errors.interest}</p>}
        </div>
      </div>

      {!compact && (
        <div>
          <label className={labelBase} htmlFor="message-s">
            A note for the team <span className="normal-case opacity-60">(optional)</span>
          </label>
          <textarea
            id="message-s"
            name="message"
            rows={2}
            placeholder="Preferred floor, view, visiting time…"
            value={fields.message}
            onChange={(e) => set("message", e.target.value)}
            className={cn(inputBase, "resize-none")}
          />
        </div>
      )}

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <span className="relative mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center border border-current/30">
            <input
              type="checkbox"
              checked={fields.consent}
              onChange={(e) => set("consent", e.target.checked)}
              className="peer absolute inset-0 cursor-pointer appearance-none"
              aria-invalid={Boolean(errors.consent)}
              aria-label="Consent to be contacted"
            />
            <Check
              className={cn(
                "pointer-events-none h-2.5 w-2.5 text-gold transition-opacity duration-200",
                fields.consent ? "opacity-100" : "opacity-0",
              )}
              strokeWidth={3}
            />
          </span>
          <span
            className={cn(
              "text-[9.5px] leading-relaxed font-light",
              dark ? "text-ivory/40" : "text-ink/45",
            )}
          >
            I agree to be contacted by the {project.group} residences team regarding
            Avira Heights. My details will not be shared with third parties.
          </span>
        </label>
        {errors.consent && <p className={errorBase}>{errors.consent}</p>}
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className={cn(
            "group flex w-full items-center justify-center gap-3 px-6 py-4 text-[10px] font-semibold tracking-[0.2em] uppercase transition-all duration-500 disabled:opacity-70",
            "bg-ink text-ivory hover:bg-gold hover:text-ink",
          )}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.5} />
              Sending your request
            </>
          ) : (
            <>
              {compact ? "Request a callback" : "Request a private viewing"}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.5}
              />
            </>
          )}
        </button>
        <p
          className={cn(
            "mt-3 text-center text-[7.5px] tracking-[0.16em] uppercase",
            dark ? "text-ivory/30" : "text-ink/35",
          )}
        >
          No spam · One advisor, start to finish · RERA registered
        </p>
      </div>
    </form>
  );
}
