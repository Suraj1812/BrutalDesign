import * as React from "react";

import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "theme-field min-h-32 w-full bg-card px-4 py-3 text-sm text-foreground transition duration-150 placeholder:text-foreground/50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-cyan focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className,
      )}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";
