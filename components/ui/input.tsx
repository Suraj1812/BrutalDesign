import * as React from "react";

import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "min-h-12 w-full rounded-[0.95rem] border-[4px] border-black bg-card px-4 py-3 text-sm text-foreground shadow-brutal-sm transition duration-150 placeholder:text-foreground/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className,
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";
