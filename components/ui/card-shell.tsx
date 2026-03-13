import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function CardShell({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-[1rem] border-[4px] border-black bg-card p-6 shadow-brutal-md transition duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-brutal-lg",
        className,
      )}
      {...props}
    />
  );
}
