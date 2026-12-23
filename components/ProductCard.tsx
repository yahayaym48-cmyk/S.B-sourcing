import Image from "next/image";
import Link from "next/link";
import {
  availabilityLabels,
  formatPrice,
  type Product,
} from "@/lib/products";

export default function ProductCard({
  product,
  eager = false,
}: {
  product: Product;
  eager?: boolean;
}) {
  const photo = product.photos[0];

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#f2f4f1]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      </div>
      <p className="mt-4 text-sm text-slate-600">{product.type}</p>
      <h3 className="mt-1 text-lg font-semibold text-slate-950 group-hover:text-[#145d37] group-hover:underline group-hover:underline-offset-4">
        {product.name}
      </h3>
      <p className="mt-1 text-sm text-slate-700">
        {formatPrice(product.price)}
        <span aria-hidden="true"> · </span>
        <span className="sr-only">, </span>
        {availabilityLabels[product.availability]}
      </p>
    </Link>
  );
}
