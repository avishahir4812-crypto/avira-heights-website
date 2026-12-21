import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type ShinyTextProps = HTMLAttributes<HTMLSpanElement> & {
  shineColor?: string;
};

export default function ShinyText({
  children,
  className,
  shineColor = "#E8D4AF",
  style,
  ...props
}: ShinyTextProps) {
  return (
    <>
      <style>{`
        @keyframes avira-shiny-text-sweep {
          0%, 62% { background-position: 120% 0; }
          100% { background-position: -120% 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .avira-shiny-text { animation: none !important; background-position: center; }
        }
      `}</style>
      <span
        {...props}
        className={cn("avira-shiny-text inline-block bg-clip-text text-transparent", className)}
        style={{
          backgroundImage: `linear-gradient(110deg,#F5F1E9 0%,#F5F1E9 42%,${shineColor} 50%,#F5F1E9 58%,#F5F1E9 100%)`,
          backgroundSize: "220% 100%",
          animation: "avira-shiny-text-sweep 5.4s cubic-bezier(.2,.8,.2,1) infinite",
          ...style,
        }}
      >
        {children}
      </span>
    </>
  );
}
