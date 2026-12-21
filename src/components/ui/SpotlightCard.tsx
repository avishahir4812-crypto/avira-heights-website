import { useRef, type HTMLAttributes, type PointerEvent, type CSSProperties } from "react";
import { cn } from "@/utils/cn";

type SpotlightCardProps = HTMLAttributes<HTMLDivElement> & {
  active?: boolean;
  spotlightColor?: string;
};

export default function SpotlightCard({
  active = false,
  spotlightColor = "#C1A274",
  className,
  children,
  style,
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--spot-x",
      `${((event.clientX - bounds.left) / bounds.width) * 100}%`,
    );
    event.currentTarget.style.setProperty(
      "--spot-y",
      `${((event.clientY - bounds.top) / bounds.height) * 100}%`,
    );
  };

  const handlePointerLeave = () => {
    cardRef.current?.style.removeProperty("--spot-x");
    cardRef.current?.style.removeProperty("--spot-y");
  };

  const cardStyle: CSSProperties = {
    ...style,
    backgroundImage: `linear-gradient(#101814,#101814),radial-gradient(220px circle at var(--spot-x,50%) var(--spot-y,50%),${spotlightColor} 0%,rgba(193,162,116,.22) 35%,#2A3A32 100%)`,
    backgroundOrigin: "border-box",
    backgroundClip: "padding-box,border-box",
  };

  return (
    <div
      {...props}
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "group relative isolate overflow-hidden rounded-xl border border-transparent",
        className,
      )}
      style={cardStyle}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 z-0 rounded-[inherit] transition-opacity duration-500 motion-reduce:transition-none",
          active
            ? "opacity-100"
            : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100",
        )}
        style={{
          background: `radial-gradient(220px circle at var(--spot-x,50%) var(--spot-y,50%),${spotlightColor}22,transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
