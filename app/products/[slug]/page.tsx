import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { getProductCategory } from "@/lib/catalogue";
import {
  availabilityLabels,
  formatPrice,
  getProduct,
  getSpecifications,
  products,
} from "@/lib/products";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import {
  getProductEnquiry,
  getProductUrl,
  getWhatsAppUrl,
} from "@/lib/whatsapp";

type ProductPageProps = { params: Promise<{ slug: string }> };

// Product pages are fully static, so an unknown address can return a real 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  return pageMetadata({
    title: product.name,
    description: `${product.summary} Enquire on WhatsApp with S.B Sourcing in Abuja.`,
    path: `/products/${product.slug}`,
    images: product.photos?.slice(0, 1).map(({ src, alt }) => ({ url: src, alt })),
  });
}

const schemaAvailability = {
  "in-stock": "InStock",
  "to-order": "BackOrder",
  sold: "SoldOut",
} as const;

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getProductCategory(product.category);
  const photos = product.photos ?? [];
  const details: [string, string][] = [
    ["Availability", availabilityLabels[product.availability]],
    ...getSpecifications(product),
    ["Reference", product.reference],
  ];

  return (
    <div className="container-page py-8 sm:py-10">
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: siteConfig.siteUrl,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: category?.name,
              item: `${siteConfig.siteUrl}/${product.category}`,
            },
            { "@type": "ListItem", position: 3, name: product.name },
          ],
        }}
      />
      {/* Search engines reject product data that has no price. */}
      {product.price && (
        <JsonLd
          data={{
            "@type": "Product",
            name: product.name,
            description: product.summary,
            sku: product.reference,
            category: category?.name,
            image: photos.map(({ src }) => `${siteConfig.siteUrl}${src}`),
            offers: {
              "@type": "Offer",
              url: getProductUrl(product),
              price: product.price.amount,
              priceCurrency: product.price.currency,
              availability: `https://schema.org/${schemaAvailability[product.availability]}`,
            },
          }}
        />
      )}
      <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
        <ol className="flex flex-wrap items-center gap-x-2">
          <li>
            <Link href="/" className="inline-flex min-h-8 items-center hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/${product.category}`} className="inline-flex min-h-8 items-center hover:underline">
              {category?.name}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-slate-900">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm text-brand">{product.type}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            {product.name}
          </h1>
          <p className="mt-4 text-xl font-medium text-slate-950">
            {formatPrice(product.price)}
          </p>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-700">
            {product.summary}
          </p>
          <a
            href={getWhatsAppUrl(getProductEnquiry(product))}
            target="_blank"
            rel="noreferrer"
            className="btn-primary mt-6"
          >
            Enquire on WhatsApp
          </a>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Opens WhatsApp with the details of this item already written.
          </p>
        </div>

        <div>
          {photos.map((photo, index) => (
            <div
              key={photo.src}
              className="relative mb-4 aspect-[4/3] bg-[#f2f4f1]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                loading={index === 0 ? "eager" : "lazy"}
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-contain"
              />
            </div>
          ))}
          <h2 className="text-lg font-semibold text-slate-950">Details</h2>
          <dl className="mt-3 divide-y divide-slate-200 border-y border-slate-200 text-[15px]">
            {details.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3">
                <dt className="text-slate-600">{label}</dt>
                <dd className="font-medium text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
          {product.availability === "to-order" && (
            <p className="mt-4 text-sm leading-6 text-slate-600">
              We confirm the exact specification and price with you before you
              order.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
