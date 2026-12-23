import Image from "next/image";
import Link from "next/link";
import {
  availabilityLabels,
  formatPrice,
  type Product,
} from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const photo = product.photos?.[0];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col border border-slate-300 bg-white hover:border-brand transition-colors"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-tint">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
        ) : (
          <p className="flex h-full items-center justify-center text-sm text-slate-600">
            Photos on request
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-brand">{product.type}</p>
        <h3 className="mt-1 text-xl font-semibold text-slate-950 group-hover:text-brand-dark group-hover:underline group-hover:underline-offset-4">
          {product.name}
        </h3>
        <p className="mt-2 mb-5 text-[15px] leading-6 text-slate-700">
          {product.summary}
        </p>
        <p className="mt-auto flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-slate-200 pt-4 text-sm text-slate-800">
          <span>{formatPrice(product.price)}</span>
          <span>{availabilityLabels[product.availability]}</span>
        </p>
      </div>
    </Link>
  );
}
