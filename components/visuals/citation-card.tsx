import { cn } from "@/lib/utils";

type CitationCardProps = {
  label: string;
  fileName: string;
  lineReference: string;
  explanation: string;
  className?: string;
};

export function CitationCard({
  label,
  fileName,
  lineReference,
  explanation,
  className,
}: CitationCardProps) {
  return (
    <article
      className={cn(
        "rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4 shadow-[0_18px_60px_rgba(2,6,23,0.42)] backdrop-blur-xl sm:p-5",
        className,
      )}
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-white/62">
            {label}
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-white/42">
            {lineReference}
          </span>
        </div>

        <div className="space-y-5">
          <div className="flex items-start gap-4 border-b border-white/8 pb-4">
            <span className="mt-2 inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-300/80 shadow-[0_0_18px_rgba(34,211,238,0.3)]" />
            <div className="space-y-2">
              <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/36">
                Source file
              </span>
              <p className="font-mono text-base font-medium tracking-[0.01em] text-white/84 sm:text-lg">
                {fileName}
              </p>
            </div>
          </div>

          <div className="relative pl-5">
            <div className="absolute bottom-1 left-0 top-1 w-px bg-[linear-gradient(180deg,rgba(34,211,238,0.7),rgba(129,140,248,0.18))]" />
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/36">
              Grounding note
            </span>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/74 sm:text-[15px]">
              {explanation}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
