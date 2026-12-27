import type { ResearchResult } from "@/lib/content";

import { LinkRow } from "./link-row";

// Draws each rate as 100 dots, with the ones that got through filled in.
export function ResultDots({ result }: { result: ResearchResult }) {
  return (
    <figure className="m-0 flex h-full flex-col rounded-[14px] bg-ground p-5">
      <h5 className="text-[19px] font-bold leading-[1.3]">{result.title}</h5>
      <div className="mt-5 flex gap-6">
        {result.bars.map((bar) => (
          <div key={bar.label} className="min-w-0 flex-1">
            <svg viewBox="0 0 100 100" aria-hidden="true" className="block h-auto w-full">
              {Array.from({ length: 100 }, (_, n) => (
                <circle
                  key={n}
                  cx={(n % 10) * 10 + 5}
                  cy={Math.floor(n / 10) * 10 + 5}
                  r={3.8}
                  className={n < bar.value ? "fill-removed-mark" : "fill-line"}
                />
              ))}
            </svg>
            <p className="m-0 mt-3 text-[40px] font-extrabold leading-none">{bar.value}</p>
            <p className="m-0 mt-1 text-base text-soft">{bar.label}</p>
          </div>
        ))}
      </div>
      <figcaption className="mt-auto pt-4 text-sm text-quiet">{result.note}</figcaption>
      <LinkRow links={[result.link]} />
    </figure>
  );
}
