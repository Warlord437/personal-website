import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type PillBadgeProps = {
  children: ReactNode;
  className?: string;
};

export function PillBadge({ children, className }: PillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/12 bg-white/[0.05] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/78 backdrop-blur-md",
        className,
      )}
    >
      {children}
    </span>
  );
}
