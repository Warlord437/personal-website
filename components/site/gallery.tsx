"use client";

import Image from "next/image";
import { useState } from "react";

import type { GalleryImage } from "@/lib/content";

type GalleryProps = {
  images: readonly GalleryImage[];
  sizes?: string;
};

export function Gallery({ images, sizes = "(min-width: 1120px) 1040px, 100vw" }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const current = images[index];
  const contain = current.fit === "contain";

  return (
    <div className="overflow-hidden rounded-[14px] bg-panel">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          key={index}
          src={current.src}
          alt={current.alt}
          fill
          sizes={sizes}
          placeholder={current.src.blurDataURL ? "blur" : "empty"}
          className={contain ? "object-contain object-center" : "object-cover object-left-top"}
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2.5 px-3.5 py-3">
        <span className="text-sm text-footer" aria-live="polite">
          {current.caption}
        </span>
        {images.length > 1 ? (
          <div className="flex gap-1.5">
            {images.map((image, n) => (
              <button
                key={image.caption}
                type="button"
                onClick={() => setIndex(n)}
                aria-label={`Show image ${n + 1} of ${images.length}: ${image.caption}`}
                aria-pressed={n === index}
                className={`relative h-9 w-14 cursor-pointer overflow-hidden rounded-md border-2 bg-ink p-0 transition-opacity ${
                  n === index ? "border-white opacity-100" : "border-transparent opacity-60 hover:opacity-90"
                }`}
              >
                <Image src={image.src} alt="" fill sizes="56px" className="rounded object-cover" />
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
