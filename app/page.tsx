import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import QuoteButton from "@/components/QuoteButton";
import { productCategories, type ProductCategory } from "@/lib/catalogue";
import { chinaPhotos } from "@/lib/china";
import { pageMetadata } from "@/lib/metadata";
import { stockPhotos } from "@/lib/photos";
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

function CategoryLink({
  name,
  slug,
  description,
  photo,
  groups,
}: ProductCategory) {
  return (
    <Link
      href={`/${slug}`}
      className="group block border border-slate-300 transition-colors hover:border-brand"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-200">
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 570px"
          className="object-cover"
          style={{ objectPosition: photo.position }}
        />
      </div>
      <div className="p-6 sm:p-7">
        <h3 className="text-2xl font-semibold tracking-tight text-slate-950 group-hover:text-brand-dark group-hover:underline group-hover:underline-offset-4">
          {name}
        </h3>
        <p className="mt-2 leading-7 text-slate-700">{description}</p>
        <ul className="mt-5 grid gap-x-6 gap-y-2 border-t border-slate-200 pt-5 text-[15px] text-slate-800 sm:grid-cols-2">
          {groups.slice(0, 4).map((group) => (
            <li key={group.name}>{group.name}</li>
          ))}
        </ul>
      </div>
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
        photo={stockPhotos.containerPort}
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
          <div
            data-dark
            className="flex flex-col items-start bg-brand-dark p-6 text-white sm:p-7"
          >
            <h3 className="text-2xl font-semibold tracking-tight">
              Something else?
            </h3>
            <p className="mt-2 mb-5 leading-7 text-white/90">
              We also source specialised products and equipment outside these
              categories.
            </p>
            <QuoteButton className="btn-primary mt-auto">
              Tell us what you need
            </QuoteButton>
          </div>
        </div>
      </section>

      <section className="bg-sand">
        <div className="container-page py-14">
          <h2 className={sectionTitle}>Recent work</h2>
          <p className="mt-6 border-t-2 border-gold pt-6 text-2xl font-semibold text-slate-950 sm:text-3xl">
            50+ vehicles procured for clients in 2026
          </p>
          <ul className="mt-6 grid gap-x-8 text-slate-800 md:grid-cols-3">
            {["Forklift", "Carpet", "Furniture"].map((item) => (
              <li key={item} className="border-t border-gold/60 py-4">
                {item} supply and delivery
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-tint">
        <div className="container-page py-14">
          <h2 className={sectionTitle}>How it works</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-brand pt-5">
                <p
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center bg-brand font-semibold text-white"
                >
                  {index + 1}
                </p>
                <h3 className="mt-4 text-lg font-semibold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-2 leading-7 text-slate-700">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page grid items-center gap-8 py-14 lg:grid-cols-2 lg:gap-12">
        <div className="relative aspect-[3/2] overflow-hidden bg-tint">
          <Image
            src={chinaPhotos[0].src}
            alt={chinaPhotos[0].alt}
            fill
            sizes="(max-width: 1024px) 100vw, 556px"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className={sectionTitle}>On the ground in China</h2>
          <p className="mt-4 max-w-xl text-lg leading-8 text-slate-700">
            Our team visits factories and reviews products in person as part of
            sourcing enquiries.
          </p>
          <Link href="/about#china" className="btn-secondary mt-6">
            See our work in China
          </Link>
        </div>
      </section>
    </>
  );
}
