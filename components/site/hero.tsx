import { ProfileDiff } from "./profile-diff";

export function Hero() {
  return (
    <header
      id="top"
      className="flex flex-wrap items-center gap-x-14 gap-y-12 pb-[clamp(56px,8vw,104px)] pt-[clamp(32px,7vw,88px)]"
    >
      <div className="min-w-0 flex-[1_1_440px]">
        <h1 className="text-[clamp(38px,5.4vw,68px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
          I study how AI agents and the people who review them share the work.
        </h1>
        <p className="mt-7 max-w-[34em] text-[19px] text-body">
          I started as a software engineer, built AI products in India, the US and Taiwan, and
          now research what happens when AI agents write and approve code. I also build open
          tools you can try.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#research"
            className="inline-flex min-h-12 items-center rounded-full bg-cobalt px-6 font-medium text-white no-underline transition-colors hover:bg-cobalt-dark"
          >
            Read my research
          </a>
          <a
            href="#projects"
            className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-ink px-6 font-medium text-ink no-underline transition-colors hover:bg-white"
          >
            See projects
          </a>
        </div>
      </div>
      <ProfileDiff />
    </header>
  );
}
