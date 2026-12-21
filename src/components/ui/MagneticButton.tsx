import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";
import { Magnetic } from "./ui";

type MagneticButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  strength?: number;
};

export default function MagneticButton({
  children,
  className,
  strength = 12,
  type = "button",
  ...props
}: MagneticButtonProps) {
  return (
    <Magnetic strength={strength} className="pointer-events-none">
      <button
        {...props}
        type={type}
        className={cn(
          "pointer-events-auto inline-flex items-center justify-center gap-2 transition-[transform,background-color,border-color,color,box-shadow] duration-300 motion-reduce:transform-none",
          className,
        )}
      >
        {children}
      </button>
    </Magnetic>
  );
}
