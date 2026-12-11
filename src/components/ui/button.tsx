import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "outline" | "emerald" | "ghost";
type Size = "default" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

const variantStyles: Record<Variant, string> = {
  gold:
    "bg-gradient-to-r from-[var(--gold-soft)] to-[var(--gold)] text-[#021005] font-semibold hover:brightness-110 shadow-[0_8px_30px_-10px_rgba(0,230,57,0.5)]",
  outline:
    "border border-line-strong text-cream hover:border-gold/60 hover:text-gold bg-transparent",
  emerald:
    "bg-emerald text-[#021005] font-semibold hover:brightness-110 shadow-[0_8px_30px_-10px_rgba(0,230,57,0.5)]",
  ghost: "text-cream/80 hover:text-cream",
};

const sizeStyles: Record<Size, string> = {
  default: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-[15px] py-3.5",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "gold", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap transition-all duration-300 ease-out tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald/60 focus-visible:ring-offset-2 focus-visible:ring-offset-matte-black disabled:opacity-50 disabled:pointer-events-none",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
