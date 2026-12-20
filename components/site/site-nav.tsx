const navLinks = [
  { href: "#about", label: "About" },
  { href: "#research", label: "Research" },
  { href: "#projects", label: "Projects" },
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
      </div>
    </nav>
  );
}
