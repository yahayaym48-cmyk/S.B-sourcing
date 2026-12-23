"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { type DivisionId, divisions } from "@/lib/divisions";
import { illustrativePhotos, portfolioPhotos } from "@/lib/portfolio";

type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  position?: string;
};

function PhotoGrid({ photos }: { photos: GalleryPhoto[] }) {
  return (
    <ul className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map(({ src, alt, caption, position }) => (
        <li key={src}>
          <div className="relative aspect-[4/3] overflow-hidden bg-tint">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
              className="object-cover"
              style={{ objectPosition: position }}
            />
          </div>
          <p className="mt-2 text-[15px] text-slate-800">{caption}</p>
        </li>
      ))}
    </ul>
  );
}

const filters: { id?: DivisionId; name: string }[] = [
  { name: "All" },
  ...divisions,
];

export default function PortfolioGallery() {
  const [selected, setSelected] = useState<DivisionId>();
  const photos = portfolioPhotos.filter(
    ({ division }) => !selected || division === selected,
  );
  const showIllustrative =
    !selected || selected === illustrativePhotos.division;

  return (
    <>
      <div
        role="group"
        aria-label="Filter by division"
        className="flex flex-wrap gap-2"
      >
        {filters.map(({ id, name }) => (
          <button
            key={name}
            type="button"
            aria-pressed={id === selected}
            onClick={() => setSelected(id)}
            className="min-h-11 cursor-pointer border border-slate-400 bg-white px-4 py-2 text-left text-[15px] font-medium text-slate-800 transition-colors hover:border-brand hover:text-brand-dark aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-white"
          >
            {name}
          </button>
        ))}
      </div>

      {photos.length > 0 && <PhotoGrid photos={photos} />}

      {showIllustrative && (
        <section className={photos.length > 0 ? "mt-16" : "mt-10"}>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Medical equipment we can source
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-700">
            These are stock photos of equipment types we can source. They do not
            show past orders.{" "}
            <Link
              href="/photo-credits"
              className="text-brand-dark underline underline-offset-4"
            >
              Photo credits
            </Link>
          </p>
          <PhotoGrid
            photos={illustrativePhotos.photos.map(({ photo, caption }) => ({
              ...photo,
              caption,
            }))}
          />
          <Link href="/healthcare" className="btn-secondary mt-8">
            Browse medical equipment
          </Link>
        </section>
      )}
    </>
  );
}
