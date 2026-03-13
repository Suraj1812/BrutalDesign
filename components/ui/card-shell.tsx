import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function CardShell({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "theme-panel theme-lift bg-card p-6",
        className,
      )}
      {...props}
    />
  );
}
