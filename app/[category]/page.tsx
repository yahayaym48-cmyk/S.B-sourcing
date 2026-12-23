import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import ProductBrowser from "@/components/ProductBrowser";
import QuoteButton from "@/components/QuoteButton";
import VehicleCatalogue from "@/components/VehicleCatalogue";
import { getProductCategory, productCategories } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/metadata";
import { getProductsByCategory } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { getGroupEnquiry, getWhatsAppUrl } from "@/lib/whatsapp";

type CategoryPageProps = { params: Promise<{ category: string }> };

// Category pages are fully static, so an unknown address returns a real 404.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return productCategories.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getProductCategory(slug);
  if (!category) return {};

  return pageMetadata({
    title: category.metaTitle,
    description: category.metaDescription,
    path: `/${category.slug}`,
  });
}

const sectionTitle =
  "text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl";

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getProductCategory(slug);
  if (!category) notFound();
  const products = getProductsByCategory(category.slug);

  return (
    <>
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
            { "@type": "ListItem", position: 2, name: category.name },
          ],
        }}
      />
      <PageHeader
        title={category.name}
        description={category.introduction}
        photo={category.photo}
      >
        <QuoteButton category={category.name} />
      </PageHeader>

      {category.slug === "automotive" && (
        <section className="container-page pt-12">
          <h2 className={sectionTitle}>Browse by brand and model</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-700">
            Open a brand, then choose a model to ask about it on WhatsApp. These
            are cars we can look for, not cars in stock. Years and versions
            depend on what suppliers have.
          </p>
          <VehicleCatalogue />
        </section>
      )}

      {products.length > 0 && (
        <section className="container-page pt-12">
          <h2 className={sectionTitle}>Products</h2>
          <ProductBrowser products={products} />
        </section>
      )}

      <section className="mt-12 bg-tint">
        <div className="container-page py-12">
          <h2 className={sectionTitle}>What we can source</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-700">
            Choose a group to ask about it on WhatsApp.{" "}
            <strong className="font-semibold text-slate-900">
              Helpful to include:
            </strong>{" "}
            {category.requestChecklist}
          </p>
          <div className="mt-7 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {category.groups.map((group) => (
              <div
                key={group.name}
                className="flex flex-col items-start border-t-2 border-brand pt-5"
              >
                <h3 className="text-lg font-semibold text-slate-950">
                  {group.name}
                </h3>
                <p className="mt-1 leading-7 text-slate-700">
                  {group.items.join(", ")}
                </p>
                <a
                  href={getWhatsAppUrl(getGroupEnquiry(category, group.name))}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-auto inline-flex min-h-11 items-center font-semibold text-brand-dark underline underline-offset-4"
                >
                  Ask on WhatsApp
                  <span className="sr-only"> about {group.name}</span>
                </a>
              </div>
            ))}
          </div>

          {category.slug === "building-materials" && (
            <p className="mt-12 text-slate-700">
              Furnishing the space too?{" "}
              <Link
                href="/furniture"
                className="font-semibold text-brand-dark underline underline-offset-4"
              >
                See furniture
              </Link>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
