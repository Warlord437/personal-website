import Image from "next/image";

import { chapters, pressQuote, quoteAfterChapter, type Chapter, type Photo } from "@/lib/content";

import { SectionHeading } from "./section-heading";

function StoryPhoto({ photo, wide }: { photo: Photo; wide: boolean }) {
  return (
    <figure className="m-0">
      <div className={`relative overflow-hidden rounded-[14px] ${wide ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          placeholder="blur"
          sizes={wide ? "(min-width: 1120px) 760px, 100vw" : "(min-width: 1120px) 380px, (min-width: 640px) 50vw, 100vw"}
          className="object-cover"
        />
      </div>
      <figcaption className="mt-2.5 text-[15px] text-quiet">{photo.caption}</figcaption>
    </figure>
  );
}

function ChapterItem({ chapter }: { chapter: Chapter }) {
  return (
    <li data-reveal className="flex flex-wrap gap-x-12 gap-y-2 border-t-2 border-ink py-8">
      <div className="flex-[0_0_200px]">
        <p className="m-0 font-mono text-sm text-quiet">
          {chapter.number} / {chapter.period}
        </p>
        <h3 className="mt-1.5 text-[28px] font-extrabold leading-[1.15]">{chapter.title}</h3>
      </div>
      <div className="min-w-0 flex-[1_1_480px]">
        <p className="m-0 max-w-[36em]">{chapter.text}</p>
        {chapter.photos ? (
          <>
            <div className="mt-6">
              <StoryPhoto photo={chapter.photos.wide} wide />
            </div>
            <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-3">
              {chapter.photos.pair.map((photo) => (
                <StoryPhoto key={photo.caption} photo={photo} wide={false} />
              ))}
            </div>
          </>
        ) : null}
        {chapter.stat ? (
          <div className="mt-4 flex items-baseline gap-3.5 rounded-[14px] border border-line bg-white px-[22px] py-[18px]">
            <span className="text-[40px] font-extrabold leading-none">{chapter.stat.value}</span>
            <span className="text-base text-body">{chapter.stat.label}</span>
          </div>
        ) : null}
        {chapter.link ? (
          <a
            href={chapter.link.href}
            className="mt-3 inline-flex min-h-11 items-center font-medium text-cobalt underline underline-offset-[3px] hover:text-cobalt-dark"
          >
            {chapter.link.label}
          </a>
        ) : null}
      </div>
    </li>
  );
}

export function Story() {
  return (
    <section
      id="story"
      aria-labelledby="story-h"
      className="border-t border-line py-[clamp(56px,8vw,96px)]"
    >
      <SectionHeading id="story-h">How I got here</SectionHeading>
      <p data-reveal className="mt-4 max-w-[40em] text-body">
        Five chapters, from the first code I shipped to the question I study now.
      </p>
      <ol className="m-0 mt-12 list-none p-0">
        {chapters.map((chapter) => (
          <ChapterBlock key={chapter.number} chapter={chapter} />
        ))}
      </ol>
    </section>
  );
}

function ChapterBlock({ chapter }: { chapter: Chapter }) {
  return (
    <>
      <ChapterItem chapter={chapter} />
      {chapter.number === quoteAfterChapter ? (
        <li data-reveal className="border-t-2 border-ink py-10">
          <blockquote className="m-0 max-w-[30em]">
            <p className="m-0 text-[clamp(28px,3.6vw,44px)] font-bold leading-[1.15] tracking-[-0.015em]">
              &ldquo;{pressQuote.quote}&rdquo;
            </p>
            <footer className="mt-4 text-base text-quiet">
              What I told{" "}
              <a
                href={pressQuote.href}
                target="_blank"
                rel="noreferrer"
                className="text-cobalt underline underline-offset-[3px] hover:text-cobalt-dark"
              >
                {pressQuote.source}
              </a>{" "}
              {pressQuote.note}
            </footer>
          </blockquote>
        </li>
      ) : null}
    </>
  );
}
