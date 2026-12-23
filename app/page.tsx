import Image from "next/image";
import Link from "next/link";
import QuoteButton from "@/components/QuoteButton";
import { categories, processSteps, siteConfig, type CategorySlug } from "@/lib/site";

const categoryPhotos: Partial<
  Record<CategorySlug, { src: string; alt: string }>
> = {
  automotive: {
    src: "/images/web/car-white-suv-outdoors.webp",
    alt: "White SUV outdoors",
  },
  machinery: {
    src: "/images/web/forklift-yard-two.webp",
    alt: "Two orange forklifts outdoors",
  },
  "building-materials": {
    src: "/images/web/furniture-sectional-sofa.webp",
    alt: "Curved sectional sofa",
  },
};

function CategoryLink({
  name,
  slug,
  description,
  featured,
}: (typeof categories)[number] & { featured: boolean }) {
  const photo = categoryPhotos[slug];

  return (
    <Link
      href={`/${slug}`}
      className="group block border-b border-slate-300 pb-5"
    >
      {photo && (
        <div
          className={`relative overflow-hidden bg-[#f2f4f1] ${
            featured ? "aspect-[1.7/1]" : "aspect-[1.4/1]"
          }`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={
              featured
                ? "(max-width: 768px) 100vw, 50vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
            className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}
      <div className={photo ? "pt-4" : ""}>
        <h3
          className={`font-semibold text-slate-950 ${
            featured ? "text-xl sm:text-2xl" : "text-base"
          }`}
        >
          {name}
        </h3>
        <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
          {description}
        </p>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <section className="border-b border-slate-200 bg-[#f4f7f4]">
        <div className="mx-auto grid min-h-[420px] max-w-[1366px] items-center md:grid-cols-[1.12fr_0.88fr]">
          <div className="px-5 py-10 sm:px-8 lg:px-12">
            <p className="text-sm text-[#187b45]">{siteConfig.slogan}</p>
            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-[48px]">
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
              href="/china"
              className="mt-5 inline-block text-sm font-semibold text-[#145d37] underline decoration-[#187b45] underline-offset-4 hover:text-[#187b45]"
            >
              On the ground in China
            </Link>
          </div>
          <div className="relative min-h-60 md:min-h-[420px]">
            <Image
              src="/images/web/car-white-suv-front.webp"
              alt="White SUV viewed from the front"
              fill
              loading="eager"
              sizes="(max-width: 768px) 100vw, 48vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section
        id="categories"
        className="mx-auto max-w-[1200px] px-5 py-12 sm:py-14"
      >
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">
          Categories
        </h2>
        <div className="mt-7 grid items-start gap-x-8 gap-y-8 md:grid-cols-2">
          {categories.map((category, index) => (
            <CategoryLink
              key={category.slug}
              {...category}
              featured={index < 2}
            />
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
