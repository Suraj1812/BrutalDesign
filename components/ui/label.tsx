import type { LabelHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Label({
  className,
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "font-display text-xs uppercase tracking-[0.18em] text-foreground",
        className,
      )}
      {...props}
    />
  );
}
