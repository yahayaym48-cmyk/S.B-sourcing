import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import QuoteButton from "@/components/QuoteButton";
import { getProductCategory, productCategories } from "@/lib/catalogue";

export function generateStaticParams() {
  return productCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getProductCategory(slug);
  if (!category) return {};

  return {
    title: category.name,
    description: category.description,
  };
}

export default function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = getProductCategory(slug);
  if (!category) notFound();

  return (
    <>
      <section className="border-b border-slate-200 bg-[#f4f7f4]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              {category.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
              {category.description}
            </p>
          </div>
          <QuoteButton
            product={category.name}
            industry={category.name}
            className="h-10 shrink-0 bg-[#187b45] px-5 text-sm font-semibold text-white hover:bg-[#125d35]"
          >
            Request a quote
          </QuoteButton>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 py-9 sm:py-11">
        <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {category.products.map((product) => (
            <li
              key={product}
              className="border-b border-slate-200 py-3 text-sm text-slate-700"
            >
              {product}
            </li>
          ))}
        </ul>

        {category.brands && (
          <details className="mt-6 border-y border-slate-200 py-3">
            <summary className="cursor-pointer text-sm font-semibold text-slate-800">
              Vehicle brands
            </summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {category.brands.map((group) => (
                <div key={group.region}>
                  <h2 className="text-sm font-medium text-slate-800">
                    {group.region}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {group.names.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </details>
        )}

        {category.photos.length > 0 && (
          <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {category.photos.map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-[4/3] bg-[#f2f4f1]"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
