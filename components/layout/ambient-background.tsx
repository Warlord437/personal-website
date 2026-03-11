export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(56,189,248,0.12),transparent_24%),radial-gradient(circle_at_82%_12%,rgba(129,140,248,0.1),transparent_22%),radial-gradient(circle_at_50%_88%,rgba(34,211,238,0.08),transparent_20%)]" />
      <div className="absolute inset-0 bg-grid-soft bg-[size:68px_68px] opacity-[0.16] [mask-image:radial-gradient(circle_at_center,white,transparent_82%)]" />
      <div className="absolute left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,11,22,0.1),rgba(7,11,22,0.82)_75%,rgba(7,11,22,0.96))]" />
    </div>
  );
}
