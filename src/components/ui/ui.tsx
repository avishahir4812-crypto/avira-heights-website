import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";
import { useInView, useMagnetic } from "@/lib/hooks";

/** Wraps an action so it drifts gently toward the pointer. */
export function Magnetic({
  children,
  strength = 8,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useMagnetic<HTMLSpanElement>(strength);
  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {children}
    </span>
  );
}

type RevealVariant = "up" | "left" | "right" | "scale" | "blur" | "clip";

export function Reveal({
  children,
  variant = "up",
  delay = 0,
  className,
  as: Tag = "div",
  threshold = 0.14,
}: {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  as?: ElementType;
  threshold?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => {
      el.style.willChange = "opacity, transform";
      el.classList.add("is-in");
      const removeWillChange = (event: TransitionEvent) => {
        if (event.target === el) el.style.willChange = "";
      };
      el.addEventListener("transitionend", removeWillChange);
      observer.disconnect();
    };

    // Fail-safe: if the element is already at / above the viewport (anchor jump,
    // restore-on-reload, screenshot tooling), reveal it immediately.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 || rect.bottom < 0) {
      el.classList.add("is-in");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) show();
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      style={{ transitionDelay: `${delay}ms` }}
      className={className}
    >
      {children}
    </Tag>
  );
}

export function SplitLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  step = 110,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  step?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.96) {
      el.classList.add("is-in");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-in");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <span ref={ref} className={cn("block", className)}>
      {lines.map((line, i) => (
        <span className={cn("line-mask", lineClassName)} key={i}>
          <span style={{ transitionDelay: `${delay + i * step}ms` }}>{line}</span>
        </span>
      ))}
    </span>
  );
}

export function Eyebrow({
  children,
  className,
  line = true,
}: {
  children: ReactNode;
  className?: string;
  line?: boolean;
}) {
  return (
    <span className={cn("eyebrow", className)}>
      {line && <span aria-hidden className="h-px w-7 bg-current opacity-45" />}
      {children}
    </span>
  );
}

export function Counter({
  value,
  className,
  duration = 1700,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.5);
  const match = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const suffix = match?.[3] ?? "";
  const rawNumber = (match?.[2] ?? "0").replace(/,/g, "");
  const numeric = parseFloat(rawNumber);
  const decimals = rawNumber.includes(".") ? (rawNumber.split(".")[1]?.length ?? 1) : 0;
  const grouped = rawNumber.length > 3 && !rawNumber.includes(".");
  const [display, setDisplay] = useState(decimals ? "0.0" : "0");

  useEffect(() => {
    if (!inView) return;
    if (Number.isNaN(numeric)) {
      setDisplay(value);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const format = (n: number) =>
      grouped
        ? Math.round(n).toLocaleString("en-IN")
        : n.toFixed(decimals);
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(format(numeric * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(format(numeric));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, numeric, decimals, grouped, duration, value]);

  return (
    <span ref={ref} className={className} aria-label={value}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <a
      href="#top"
      aria-label="Avira Heights — back to top"
      className={cn("group flex items-center gap-3", className)}
    >
      <span
        className={cn(
          "relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden border transition-colors duration-500",
          light ? "border-ivory/25" : "border-ink/20",
        )}
      >
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
          <path
            d="M16 4.5 27.5 27.5h-5.1L16 13.2l-6.4 14.3H4.5L16 4.5Z"
            fill="#C2A578"
          />
          <path d="M16 21.8 19.6 27.5h-7.2L16 21.8Z" fill="#C2A578" opacity="0.55" />
        </svg>
        <span className="absolute inset-x-0 bottom-0 h-px bg-gold/60" />
      </span>
      <span className="flex flex-col">
        <span className="font-display text-[1.45rem] leading-none tracking-[0.2em] uppercase">
          Avira
        </span>
        <span
          className={cn(
            "mt-1 font-mono text-[6.5px] leading-none font-medium tracking-[0.4em] uppercase",
            light ? "text-[#ffe39a]/75" : "text-ink/55",
          )}
        >
          Heights
        </span>
      </span>
    </a>
  );
}

export function SectionHead({
  eyebrow,
  title,
  body,
  tone = "dark",
  className,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  body?: ReactNode;
  tone?: "dark" | "light";
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "mx-auto max-w-3xl text-center", className)}>
      <Reveal>
        <Eyebrow className={tone === "light" ? "text-gold-2" : "text-ink/55"}>{eyebrow}</Eyebrow>
      </Reveal>
      <h2
        className={cn(
          "mt-6 font-display text-[clamp(2.3rem,5vw,4.15rem)] leading-[1.01] tracking-[-0.02em]",
          tone === "light" ? "text-ivory" : "text-ink",
        )}
      >
        <SplitLines lines={Array.isArray(title) ? title : [title]} />
      </h2>
      {body && (
        <Reveal delay={120}>
          <p
            className={cn(
              "mt-6 max-w-xl text-[0.92rem] leading-[1.8] font-light text-pretty",
              align === "center" && "mx-auto",
              tone === "light" ? "text-ivory/60" : "text-ink/60",
            )}
          >
            {body}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function TextLink({
  children,
  onClick,
  href,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const classes = cn(
    "btn-line group",
    tone === "light" ? "text-ivory/90 hover:text-gold-2" : "text-ink hover:text-gold",
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
        strokeWidth={1.5}
      />
    </>
  );
  return href ? (
    <a href={href} className={classes}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}

export function GoldButton({
  children,
  onClick,
  href,
  variant = "fill",
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "fill" | "outline";
  className?: string;
}) {
  const classes = cn(
    variant === "fill" ? "btn-fill" : "btn-line",
    variant === "outline" && "border border-ivory/25 px-6 hover:border-gold/70",
    "group",
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <ArrowUpRight
        className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
        strokeWidth={1.5}
      />
    </>
  );
  return href ? (
    <a href={href} className={classes}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
