import { profileDiff, type DiffLine } from "@/lib/content";

const rowStyles: Record<DiffLine["kind"], string> = {
  same: "text-soft",
  removed: "bg-removed-bg text-removed-ink animate-diff-in",
  added: "bg-added-bg text-added-ink animate-diff-in",
};

const signs: Record<DiffLine["kind"], { mark: string; label?: string }> = {
  same: { mark: " " },
  removed: { mark: "\u2212", label: "removed" },
  added: { mark: "+", label: "added" },
};

export function ProfileDiff() {
  const added = profileDiff.filter((line) => line.kind === "added").length;
  const removed = profileDiff.filter((line) => line.kind === "removed").length;
  let changeIndex = 0;

  return (
    <figure
      aria-label="My profile shown as a reviewed change"
      className="m-0 min-w-0 flex-[1_1_380px] overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-32px_rgba(24,32,46,0.35)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-hairline px-[18px] py-3.5 font-mono text-[13px] text-quiet">
        <span>about-me.md</span>
        <span>
          <span className="text-added-mark">+{added}</span>{" "}
          <span className="text-removed-mark">{"\u2212"}{removed}</span>
        </span>
      </div>
      <div className="py-2.5 font-mono text-sm leading-normal">
        {profileDiff.map((line) => {
          const delay = line.kind === "same" ? undefined : 0.3 + changeIndex++ * 0.3;
          const sign = signs[line.kind];
          return (
            <div
              key={line.text}
              className={`flex gap-3.5 px-[18px] py-[7px] ${rowStyles[line.kind]}`}
              style={delay === undefined ? undefined : { animationDelay: `${delay}s` }}
            >
              <span
                aria-hidden={sign.label ? undefined : true}
                aria-label={sign.label}
                className="w-3 flex-none"
              >
                {sign.mark}
              </span>
              <span className={line.kind === "removed" ? "line-through" : undefined}>
                {line.text}
              </span>
            </div>
          );
        })}
      </div>
      <figcaption className="flex items-center gap-2.5 border-t border-hairline bg-[#F7F9FB] px-[18px] py-3.5 text-[15px] text-soft">
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1F7A55"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12.5l2.7 2.7L16 9.8" />
        </svg>
        Reviewed by a person before merge
      </figcaption>
    </figure>
  );
}
