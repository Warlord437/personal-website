import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "#story", label: "Story" },
  { href: "#research", label: "Research" },
  { href: "#projects", label: "Projects" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteNav() {
  return (
    <nav
      aria-label="Main"
      className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3 py-7"
    >
      <a href="#top" className="text-xl font-bold text-ink no-underline">
        Tathagata Saha
      </a>
      <div className="flex flex-wrap gap-x-[22px] gap-y-1 text-base">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="py-2.5 text-soft no-underline transition-colors hover:text-ink"
          >
            {link.label}
          </a>
        ))}
        <a
          href={siteConfig.links.resume}
          className="py-2.5 font-medium text-cobalt no-underline hover:text-cobalt-dark"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
