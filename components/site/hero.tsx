import { ProfileDiff } from "./profile-diff";

export function Hero() {
  return (
    <header
      id="top"
      className="flex flex-wrap items-center gap-x-14 gap-y-12 pb-[clamp(48px,7vw,88px)] pt-[clamp(32px,6vw,80px)]"
    >
      <div className="min-w-0 flex-[1_1_440px]">
        <p className="mb-[18px] text-[17px] font-medium text-cobalt">
          Tathagata Saha, independent AI researcher
        </p>
        <h1 className="text-[clamp(38px,5.4vw,68px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
          I study how AI agents and the people who review them share the work.
        </h1>
        <p className="mt-7 max-w-[34em] text-[19px] text-body">
          I started by writing backend code, learned how organizations run at Thunderbird, and
          built AI products for clients. Now I research agentic AI and human AI interaction,
          starting with what happens when AI coding agents write and approve code. I also build
          open research tools you can try.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#story"
            className="inline-flex min-h-12 items-center rounded-full bg-cobalt px-6 font-medium text-white no-underline transition-colors hover:bg-cobalt-dark"
          >
            Read my story
          </a>
          <a
            href="#projects"
            className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-ink px-6 font-medium text-ink no-underline transition-colors hover:bg-white"
          >
            See what I am building
          </a>
        </div>
      </div>
      <ProfileDiff />
    </header>
  );
}
