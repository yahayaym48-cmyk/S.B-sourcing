import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import QuoteButton from "@/components/QuoteButton";
import { productCategories, type ProductCategory } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/metadata";
import { processSteps, siteConfig } from "@/lib/site";

const homeMetadata = pageMetadata({
  title: `${siteConfig.name} | International Sourcing from Abuja, Nigeria`,
  description:
    "S.B Sourcing finds vehicles, building materials, furniture, medical equipment and machinery from China and other markets, and arranges delivery.",
  path: "/",
});

export const metadata = {
  ...homeMetadata,
  title: { absolute: homeMetadata.title as string },
};

function CategoryLink({ name, slug, description, groups }: ProductCategory) {
  return (
    <Link
      href={`/${slug}`}
      className="group block border border-slate-300 p-6 transition-colors hover:border-brand sm:p-7"
    >
      <h3 className="text-2xl font-semibold tracking-tight text-slate-950 group-hover:text-brand-dark group-hover:underline group-hover:underline-offset-4">
        {name}
      </h3>
      <p className="mt-2 leading-7 text-slate-700">{description}</p>
      <ul className="mt-5 grid gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-[15px] text-slate-800 sm:grid-cols-2">
        {groups.slice(0, 4).map((group) => (
          <li key={group.name}>{group.name}</li>
        ))}
      </ul>
    </Link>
  );
}

const sectionTitle =
  "text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl";

export default function Home() {
  return (
    <>
      <PageHeader
        title="Vehicles, equipment and building materials, sourced for you."
        description="From our base in Abuja, we find products from manufacturers and suppliers in China and other markets, compare the options and arrange delivery."
      >
        <div className="flex flex-wrap gap-3">
          <QuoteButton />
          <Link href="/products" className="btn-secondary">
            View products
          </Link>
        </div>
      </PageHeader>

      <section id="categories" className="container-page scroll-mt-20 py-14">
        <h2 className={sectionTitle}>What we source</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {productCategories.map((category) => (
            <CategoryLink key={category.slug} {...category} />
          ))}
          <div className="flex flex-col items-start bg-tint p-6 sm:p-7">
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
              Something else?
            </h3>
            <p className="mt-2 mb-5 leading-7 text-slate-700">
              We also source specialised products and equipment outside these
              categories.
            </p>
            <QuoteButton className="btn-secondary mt-auto">
              Tell us what you need
            </QuoteButton>
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <h2 className={sectionTitle}>Recent work</h2>
        <p className="mt-6 border-t border-slate-300 pt-6 text-2xl font-semibold text-slate-950 sm:text-3xl">
          50+ vehicles procured for clients in 2026
        </p>
        <ul className="mt-6 grid gap-x-8 text-slate-800 md:grid-cols-3">
          {["Forklift", "Carpet", "Furniture"].map((item) => (
            <li key={item} className="border-t border-slate-200 py-4">
              {item} supply and delivery
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page py-14">
        <h2 className={sectionTitle}>How it works</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.title} className="border-t border-slate-300 pt-5">
              <p aria-hidden="true" className="font-semibold text-brand">
                {index + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-slate-950">
                {step.title}
              </h3>
              <p className="mt-2 leading-7 text-slate-700">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-slate-700">
          Our team visits factories in China in person.{" "}
          <Link
            href="/about#china"
            className="font-semibold text-brand-dark underline underline-offset-4"
          >
            Read about our work in China
          </Link>
        </p>
      </section>
    </>
  );
}
