import * as React from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "highlight";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-yellow text-foreground shadow-brutal-sm hover:bg-brand-cyan hover:shadow-brutal-md",
  secondary:
    "bg-brand-pink text-foreground shadow-brutal-sm hover:bg-brand-green hover:shadow-brutal-md",
  outline:
    "bg-card text-foreground shadow-brutal-sm hover:bg-muted hover:shadow-brutal-md",
  highlight:
    "bg-brand-orange text-white shadow-brutal-sm hover:bg-brand-yellow hover:text-foreground hover:shadow-brutal-md",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-4 text-sm md:text-base",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    "font-display inline-flex items-center justify-center gap-2 rounded-[0.95rem] border-[4px] border-black uppercase tracking-[0.18em] transition duration-150 hover:-translate-x-1 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-60",
    variantStyles[variant],
    sizeStyles[size],
    className,
  );
}

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={buttonStyles({ variant, size, className })}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
