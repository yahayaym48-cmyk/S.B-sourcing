import Image from "next/image";
import Link from "next/link";
import type { StockPhoto } from "@/lib/photos";

export default function PageHeader({
  title,
  description,
  photo,
  children,
}: {
  title: string;
  description: string;
  photo?: StockPhoto;
  children?: React.ReactNode;
}) {
  return (
    <section data-dark className="bg-forest text-white">
      <div
        className={`container-page py-10 sm:py-14 ${
          photo ? "grid items-center gap-8 lg:grid-cols-2 lg:gap-12" : ""
        }`}
      >
        <div>
          <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/85">
            {description}
          </p>
          {children && <div className="mt-6">{children}</div>}
        </div>
        {photo && (
          <figure>
            <div className="relative aspect-[3/2] overflow-hidden bg-brand-dark">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 556px"
                className="object-cover"
                style={{ objectPosition: photo.position }}
              />
            </div>
            <figcaption className="mt-2 text-sm text-white/80">
              Illustrative photo.{" "}
              <Link
                href="/photo-credits"
                className="underline underline-offset-4"
              >
                Photo credits
              </Link>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
