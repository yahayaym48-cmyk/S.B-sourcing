"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryPhoto } from "@/lib/portfolio";

/** Row heights: they follow the screen width between these limits. */
const LEAD_ROW = "clamp(230px, 28vw, 340px)";
const ROW = "clamp(112px, 21.5vw, 265px)";

const viewerButton =
  "flex size-12 cursor-pointer items-center justify-center text-2xl text-white hover:bg-white/15";

/** Uncropped photos in even rows. Choosing one opens it full screen. */
export default function PhotoMosaic({
  photos,
  leadCount = 0,
}: {
  photos: GalleryPhoto[];
  /** How many photos at the start are shown larger. */
  leadCount?: number;
}) {
  const viewerRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const move = (step: number) =>
    setIndex((index + step + photos.length) % photos.length);

  return (
    <>
      <ul className="flex flex-wrap gap-2 sm:gap-3">
        {photos.map(({ src, alt, width, height }, position) => {
          const ratio = width / height;
          const isLead = position < leadCount;
          return (
            <li
              key={src}
              // Growing in proportion to the ratio keeps a row the same height.
              style={{
                aspectRatio: `${width} / ${height}`,
                flex: `${ratio} 1 calc(${ratio} * ${isLead ? LEAD_ROW : ROW})`,
              }}
            >
              <button
                type="button"
                aria-label={`Enlarge: ${alt}`}
                onClick={() => {
                  setIndex(position);
                  viewerRef.current?.showModal();
                }}
                className="group relative block size-full cursor-zoom-in overflow-hidden bg-tint"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  loading={position < 2 ? "eager" : "lazy"}
                  sizes={
                    isLead
                      ? "(max-width: 640px) 100vw, 640px"
                      : "(max-width: 640px) 60vw, 460px"
                  }
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            </li>
          );
        })}
        {/* Fills the last row, so its photos are not stretched. */}
        <li aria-hidden="true" className="h-0 grow-[999]" />
      </ul>

      <dialog
        ref={viewerRef}
        data-dark
        aria-label="Photo viewer"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#08130e] p-0 text-white"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between pl-5">
            <p role="status" className="text-sm text-white/80">
              {index + 1} of {photos.length}
            </p>
            <button
              type="button"
              aria-label="Close"
              onClick={() => viewerRef.current?.close()}
              className={viewerButton}
            >
              <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className="relative min-h-0 flex-1 sm:mx-16">
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <div className="flex justify-center gap-6 py-2">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => move(-1)}
              className={viewerButton}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => move(1)}
              className={viewerButton}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
