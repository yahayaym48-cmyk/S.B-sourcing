import Link from "next/link";
import QuoteButton from "@/components/QuoteButton";
import { getProductCategory } from "@/lib/catalogue";
import { categories, processSteps, siteConfig } from "@/lib/site";

function CategoryLink({
  name,
  slug,
  description,
}: (typeof categories)[number]) {
  return (
    <Link
      href={`/${slug}`}
      className="group block border border-slate-300 p-6 hover:border-[#187b45] sm:p-7"
    >
      <h3 className="text-xl font-semibold text-slate-950 group-hover:text-[#145d37] group-hover:underline group-hover:underline-offset-4 sm:text-2xl">
        {name}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <ul className="mt-5 grid gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-sm text-slate-800 sm:grid-cols-2">
        {getProductCategory(slug)
          ?.products.slice(0, 4)
          .map((product) => <li key={product}>{product}</li>)}
      </ul>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <section className="border-b border-slate-200 bg-[#f4f7f4]">
        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:py-16">
          <p className="text-sm text-[#187b45]">{siteConfig.slogan}</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[48px]">
            Vehicles, machinery, healthcare and building materials, sourced
            for you.
          </h1>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <QuoteButton className="h-10 bg-[#187b45] px-5 text-sm font-semibold text-white hover:bg-[#125d35]">
              Request a quote
            </QuoteButton>
            <Link
              href="#categories"
              className="flex h-10 items-center border border-slate-400 px-5 text-sm font-semibold text-slate-800 hover:border-[#187b45] hover:text-[#145d37]"
            >
              Browse categories
            </Link>
          </div>
          <Link
            href="/about#china"
            className="mt-5 inline-block text-sm font-semibold text-[#145d37] underline decoration-[#187b45] underline-offset-4 hover:text-[#187b45]"
          >
            On the ground in China
          </Link>
        </div>
      </section>

      <section
        id="categories"
        className="mx-auto max-w-[1200px] px-5 py-12 sm:py-14"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Categories
        </h2>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {categories.map((category) => (
            <CategoryLink key={category.slug} {...category} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:py-14">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Recent work
        </h2>
        <ul className="mt-5 grid gap-x-8 md:grid-cols-2">
          <li className="border-y border-slate-300 py-5 text-2xl font-semibold text-slate-950 md:col-span-2 sm:text-3xl">
            50+ vehicles procured for clients in 2026
          </li>
          <li className="border-b border-slate-200 py-4 text-base text-slate-700">
            Forklift supply and delivery
          </li>
          <li className="border-b border-slate-200 py-4 text-base text-slate-700">
            Carpet supply and delivery
          </li>
          <li className="border-b border-slate-200 py-4 text-base text-slate-700">
            Furniture supply and delivery
          </li>
        </ul>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-12 sm:py-14">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          How it works
        </h2>
        <div className="mt-6 grid gap-6 border-t border-slate-300 pt-5 md:grid-cols-4">
          {processSteps.map((step) => (
            <div key={step.title}>
              <h3 className="text-lg font-semibold text-slate-950">
                {step.title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#eaf2ec]">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xl font-medium text-slate-950">
            Let’s talk about what you need to source.
          </p>
          <QuoteButton className="h-10 w-fit bg-[#187b45] px-5 text-sm font-semibold text-white hover:bg-[#125d35]">
            Request a quote
          </QuoteButton>
        </div>
      </section>
    </>
  );
}
