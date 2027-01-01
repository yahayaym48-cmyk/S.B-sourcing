import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Catalogue from "@/components/Catalogue";
import JsonLd from "@/components/JsonLd";
import PageHeader from "@/components/PageHeader";
import ProductBrowser from "@/components/ProductBrowser";
import QuoteButton from "@/components/QuoteButton";

import {
  getProductCategory,
  productCategories,
  type CategorySlug,
} from "@/lib/catalogue";
import { getDivision } from "@/lib/divisions";
import { pageMetadata } from "@/lib/metadata";
import { getProductsByCategory } from "@/lib/products";
import { siteConfig } from "@/lib/site";
import { otherVehicleBrands, vehicleBrands } from "@/lib/vehicles";
import {
  type CatalogueEnquiry,
  getGroupEnquiry,
  getWhatsAppUrl,
} from "@/lib/whatsapp";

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

const contactLink =
  "font-medium text-brand-dark underline underline-offset-4 break-words";

/** How each catalogue is introduced, except the cars, which go by brand. */
const catalogueText: Record<
  Exclude<CategorySlug, "automotive">,
  { title: string; search: string; example: string; label: string }
> = {
  machinery: {
    title: "Browse machinery and equipment",
    search: "Search machinery",
    example: "generator or COD pipes",
    label: "Machinery",
  },
  "building-materials": {
    title: "Browse construction materials",
    search: "Search materials",
    example: "bricks or roof tiles",
    label: "Material",
  },
  furniture: {
    title: "Browse furniture",
    search: "Search furniture",
    example: "sofas",
    label: "Furniture",
  },
  healthcare: {
    title: "Browse medical equipment",
    search: "Search equipment",
    example: "ventilator or dental",
    label: "Equipment",
  },
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: slug } = await params;
  const category = getProductCategory(slug);
  if (!category) notFound();
  const products = getProductsByCategory(category.slug);
  const isVehicles = category.slug === "automotive";
  const text =
    category.slug === "automotive" ? undefined : catalogueText[category.slug];
  const division = getDivision(category.slug);
  const enquiry: CatalogueEnquiry = {
    label: text?.label ?? "Vehicle",
    path: `/${category.slug}`,
    ask: isVehicles
      ? "Year, new or used, and budget"
      : "Quantity and requirements",
    joinNames: isVehicles,
  };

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

      {division.categories.length > 1 && (
        <nav
          aria-label={division.name}
          className="border-b border-slate-200 bg-white"
        >
          <div className="container-page flex flex-wrap gap-x-8">
            {division.categories.map((slug) => (
              <Link
                key={slug}
                href={`/${slug}`}
                aria-current={slug === category.slug ? "page" : undefined}
                className="-mb-px flex min-h-13 items-center border-b-2 border-transparent font-medium text-slate-700 hover:text-brand-dark aria-[current=page]:border-brand aria-[current=page]:text-slate-950"
              >
                {getProductCategory(slug)?.name}
              </Link>
            ))}
          </div>
        </nav>
      )}

      <section className="container-page pt-12">
        <h2 className={sectionTitle}>
          {text?.title ?? "Browse by brand and model"}
        </h2>
        {text ? (
          <p className="mt-3 max-w-2xl leading-7 text-slate-700">
            Open a category, then choose an item to ask about it on WhatsApp.{" "}
            <strong className="font-semibold text-slate-900">
              Helpful to include:
            </strong>{" "}
            {category.requestChecklist}
          </p>
        ) : (
          <p className="mt-3 max-w-2xl leading-7 text-slate-700">
            Open a brand, then choose a model to ask about it on WhatsApp. These
            are cars we can look for, not cars in stock. Years and versions
            depend on what suppliers have.
          </p>
        )}
        <Catalogue
          groups={isVehicles ? vehicleBrands : category.groups}
          searchLabel={text?.search ?? "Search brand or model"}
          searchExample={text?.example ?? "Honda or CR-V"}
          countLabel={
            isVehicles ? ["brand", "brands"] : ["category", "categories"]
          }
          enquiry={enquiry}
          compact={isVehicles}
        />
        {isVehicles && (
          <p className="mt-6 max-w-3xl leading-7 text-slate-700">
            Also on request: {otherVehicleBrands.join(", ")}.
          </p>
        )}
        {isVehicles && (
          <p className="mt-2 max-w-3xl leading-7 text-slate-700">
            If WhatsApp does not open on your device, call{" "}
            <a href={`tel:+${siteConfig.whatsappNumber}`} className={contactLink}>
              {siteConfig.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${siteConfig.email}`} className={contactLink}>
              {siteConfig.email}
            </a>
            .
          </p>
        )}
      </section>

      {products.length > 0 && (
        <section className="container-page pt-12">
          <h2 className={sectionTitle}>Products</h2>
          <ProductBrowser products={products} />
        </section>
      )}

      {isVehicles ? (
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
          </div>
        </section>
      ) : (
        <div className="pb-16" />
      )}
    </>
  );
}
