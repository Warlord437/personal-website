import { siteConfig } from "@/lib/site-config";

export function ContactFooter() {
  return (
    <footer id="contact" className="bg-ink py-[clamp(56px,8vw,96px)] text-white">
      <div className="mx-auto flex max-w-page flex-wrap items-end justify-between gap-8 px-[clamp(20px,5vw,56px)]">
        <div className="flex-[1_1_460px]">
          <h2 data-reveal className="text-[clamp(32px,4.4vw,54px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
            Let&rsquo;s talk about AI agents, research or product work.
          </h2>
          <p className="mt-[18px] text-footer">Email is the fastest way to reach me.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={siteConfig.links.email}
            className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-medium text-ink no-underline"
          >
            Email me
          </a>
          <a
            href={siteConfig.links.resume}
            className="py-2.5 text-white underline underline-offset-[3px]"
          >
            Resume (PDF)
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noreferrer"
            className="py-2.5 text-white underline underline-offset-[3px]"
          >
            GitHub
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="py-2.5 text-white underline underline-offset-[3px]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
