import type { SiteLink } from "@/lib/content";

export function LinkRow({ links }: { links: readonly SiteLink[] }) {
  return (
    <div className="flex flex-wrap gap-x-[22px] gap-y-1 text-base font-medium">
      {links.map((link) => {
        const external = link.href.startsWith("http");
        return (
          <a
            key={link.href}
            href={link.href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="inline-flex min-h-11 items-center text-cobalt underline underline-offset-[3px] hover:text-cobalt-dark"
          >
            {link.label}
          </a>
        );
      })}
    </div>
  );
}
