import type { Metadata } from "next";
import Image from "next/image";
import QuoteButton from "@/components/QuoteButton";

export const metadata: Metadata = {
  title: "On the ground in China",
  description:
    "Photos from Silicon Base Sourcing factory visits, equipment checks and container handling in China.",
};

const visitPhotos = [
  {
    src: "/images/web/china-factory-walk.webp",
    alt: "Three people walking through a large factory hall",
    caption: "Walking the factory floor",
  },
  {
    src: "/images/web/china-equipment-inspection.webp",
    alt: "Two people looking inside a containerised machine",
    caption: "Viewing containerised equipment",
  },
  {
    src: "/images/web/china-factory-visit.webp",
    alt: "Two people looking across a factory hall with red engines",
    caption: "Reviewing engines and machinery",
  },
  {
    src: "/images/web/china-production-floor.webp",
    alt: "Three people facing a factory production area",
    caption: "Visiting a production area",
  },
  {
    src: "/images/web/china-container-unloading.webp",
    alt: "Workers moving wrapped rolls at an open shipping container",
    caption: "Handling goods at the container",
  },
];

export default function ChinaPage() {
  return (
    <section className="mx-auto max-w-[1200px] px-5 py-10 sm:py-12">
      <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
        On the ground in China
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
        Our team visits factories and reviews products in person as part of
        sourcing enquiries.
      </p>
      <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {visitPhotos.map((photo, index) => (
          <figure key={photo.src}>
            <div className="relative aspect-[4/3] bg-[#edf0ed]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-slate-700">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <QuoteButton className="mt-10 h-10 bg-[#187b45] px-5 text-sm font-semibold text-white hover:bg-[#125d35]">
        Request a quote
      </QuoteButton>
    </section>
  );
}
