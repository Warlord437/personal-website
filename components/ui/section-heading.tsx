import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  titleId?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  titleId,
  align = "left",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl space-y-4",
        isCentered && "mx-auto text-center",
        className,
      )}
    >
      <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-white/54">
        {eyebrow}
      </span>
      <div className="space-y-3">
        <h2
          id={titleId}
          className="text-balance text-3xl font-semibold text-white sm:text-4xl lg:text-[3.25rem]"
        >
          {title}
        </h2>
        <p className="max-w-2xl text-base text-white/68 sm:text-lg">{description}</p>
      </div>
    </div>
  );
}
