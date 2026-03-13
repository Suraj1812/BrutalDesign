import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Badge({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "theme-chip font-display inline-flex items-center bg-card px-3 py-1 text-[0.7rem] uppercase tracking-[0.22em]",
        className,
      )}
    >
      {children}
    </span>
  );
}
