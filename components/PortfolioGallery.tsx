"use client";

import { useState } from "react";
import { type DivisionId, divisions } from "@/lib/divisions";
import { medicalPhotos, portfolioPhotos } from "@/lib/portfolio";
import PhotoMosaic from "./PhotoMosaic";

const filters: { id?: DivisionId; name: string }[] = [
  { name: "All" },
  ...divisions.map(({ id, shortName }) => ({ id, name: shortName })),
];

export default function PortfolioGallery() {
  const [selected, setSelected] = useState<DivisionId>();
  const photos = portfolioPhotos.filter(
    ({ division }) => !selected || division === selected,
  );

  return (
    <>
      <div
        role="group"
        aria-label="Filter by division"
        className="mb-6 flex flex-wrap gap-x-7 border-b border-slate-200 sm:mb-8"
      >
        {filters.map(({ id, name }) => (
          <button
            key={name}
            type="button"
            aria-pressed={id === selected}
            onClick={() => setSelected(id)}
            className="-mb-px min-h-12 cursor-pointer border-b-2 border-transparent font-medium text-slate-600 transition-colors hover:text-brand-dark aria-pressed:border-brand aria-pressed:text-slate-950"
          >
            {name}
          </button>
        ))}
      </div>

      {photos.length > 0 && (
        // A new filter starts from its own first photo.
        <PhotoMosaic
          key={selected ?? "all"}
          photos={photos}
          leadCount={photos.length > 6 ? 2 : 0}
        />
      )}

      {(!selected || selected === "medical") && (
        <section className={photos.length > 0 ? "mt-14 sm:mt-20" : ""}>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Medical equipment
          </h2>
          <p className="mt-3 mb-6 max-w-2xl leading-7 text-slate-700">
            Stock photos of the types of equipment we can source.
          </p>
          <PhotoMosaic photos={medicalPhotos} leadCount={2} />
        </section>
      )}
    </>
  );
}
