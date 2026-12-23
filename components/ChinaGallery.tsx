"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProductPhoto } from "@/lib/catalogue";

export default function ChinaGallery({ photos }: { photos: ProductPhoto[] }) {
  const [selectedPhoto, setSelectedPhoto] = useState<ProductPhoto | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const previousOverflow = document.body.style.overflow;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [selectedPhoto]);

  return (
    <>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {photos.map((photo) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setSelectedPhoto(photo)}
            aria-label={`Enlarge image: ${photo.alt}`}
            className="relative aspect-[4/3] w-full cursor-zoom-in bg-[#edf0ed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#187b45]"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain"
            />
          </button>
        ))}
      </div>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged China visit photo"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedPhoto(null);
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/85 p-4"
        >
          <div className="relative h-[85dvh] w-full max-w-[1100px]">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute right-2 top-2 z-10 h-10 border border-white/70 bg-slate-950/70 px-4 text-sm font-medium text-white hover:bg-slate-950"
            >
              Close
            </button>
            <Image
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              fill
              sizes="96vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
