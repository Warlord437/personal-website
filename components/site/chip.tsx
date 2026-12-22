import type { ReactNode } from "react";

type ChipTone = "plain" | "cobalt" | "green" | "ongoing";

const toneStyles: Record<ChipTone, string> = {
  plain: "bg-ground text-soft",
  cobalt: "bg-cobalt-tint text-cobalt-ink",
  green: "bg-added-bg text-added-ink",
  ongoing: "bg-added-bg text-added-ink",
};

export function Chip({ tone = "plain", children }: { tone?: ChipTone; children: string }) {
  return (
    <span className={`rounded-full px-3 py-1 ${toneStyles[tone]}`}>
      {tone === "ongoing" ? (
        <span
          aria-hidden="true"
          className="mr-1.5 inline-block h-2 w-2 rounded-full bg-added-mark align-[1px]"
        />
      ) : null}
      {children}
    </span>
  );
}

export function ChipRow({ children }: { children: ReactNode }) {
  return <p className="m-0 flex flex-wrap gap-2 text-sm">{children}</p>;
}
