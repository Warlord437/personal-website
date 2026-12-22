import Image from "next/image";

import { featuredTeardown, teardowns } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export function Writing() {
  return (
    <section
      id="writing"
      aria-labelledby="writing-h"
      className="border-t border-line py-[clamp(56px,8vw,96px)]"
    >
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <p className="mb-2.5 font-mono text-sm text-quiet">On Substack</p>
          <h2
            id="writing-h"
            className="text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.05] tracking-[-0.02em]"
          >
            Startup teardowns
          </h2>
          <p className="mt-4 max-w-[36em] text-body">
            How startups win, fail and come back, read from the product and business side.
          </p>
        </div>
        <a
          href={siteConfig.links.substack}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-12 items-center rounded-full border-[1.5px] border-ink px-[22px] font-medium text-ink no-underline transition-colors hover:bg-white"
        >
          Subscribe on Substack
        </a>
      </div>

      <a
        data-reveal
        href={featuredTeardown.href}
        target="_blank"
        rel="noreferrer"
        className="mt-9 flex flex-wrap overflow-hidden rounded-[18px] bg-ink text-white no-underline"
      >
        <div className="relative aspect-video min-w-0 flex-[1_1_420px]">
          <Image
            src={featuredTeardown.cover.src}
            alt={featuredTeardown.cover.alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1120px) 560px, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex min-w-0 flex-[1_1_360px] flex-col justify-center gap-3.5 p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            {featuredTeardown.company ? (
              <span className="rounded-full bg-white px-2.5 py-[3px] text-[13px] font-semibold text-ink">
                {featuredTeardown.company}
              </span>
            ) : null}
            <span className="text-sm text-footer">Latest teardown, {featuredTeardown.date}</span>
          </div>
          <p className="m-0 text-[clamp(26px,3vw,36px)] font-extrabold leading-[1.15]">
            {featuredTeardown.title}
          </p>
          <p className="m-0 text-footer">{featuredTeardown.teaser}</p>
          <span className="font-medium underline underline-offset-[3px]">Read the teardown</span>
        </div>
      </a>

      <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-5">
        {teardowns.map((post) => (
          <a
            key={post.href}
            data-reveal
            href={post.href}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-ink no-underline transition-shadow hover:shadow-[0_18px_40px_-28px_rgba(24,32,46,0.45)]"
          >
            <div className="relative aspect-video">
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1120px) 340px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-2 px-[22px] pb-[22px] pt-5">
              <div className="flex flex-wrap items-center gap-2.5">
                {post.company ? (
                  <span className="rounded-full bg-cobalt-tint px-2.5 py-[3px] text-[13px] font-medium text-cobalt-ink">
                    {post.company}
                  </span>
                ) : null}
                <span className="text-sm text-quiet">{post.date}</span>
              </div>
              <span className="text-[21px] font-bold leading-[1.25]">{post.title}</span>
              <span className="text-base text-body">{post.teaser}</span>
              <span className="mt-auto pt-2 text-base font-medium text-cobalt">
                Read the teardown
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
