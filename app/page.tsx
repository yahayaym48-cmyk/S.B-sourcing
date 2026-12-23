import Image from "next/image";
import Link from "next/link";
import QuoteButton from "@/components/QuoteButton";
import { type CategorySlug, getProductCategory } from "@/lib/catalogue";
import { divisions } from "@/lib/divisions";
import { getGroupId } from "@/lib/groups";
import { pageMetadata } from "@/lib/metadata";
import { type StockPhoto, stockPhotos } from "@/lib/photos";
import { processSteps, siteConfig } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const homeMetadata = pageMetadata({
  title: `${siteConfig.name} | International Sourcing from Abuja, Nigeria`,
  description:
    "S.B Sourcing finds vehicles, machinery, building materials and medical equipment from China and other markets, and arranges delivery.",
  path: "/",
});

export const metadata = {
  ...homeMetadata,
  title: { absolute: homeMetadata.title as string },
};

const [automobiles, building, medical] = divisions;

const sectionTitle =
  "text-balance text-3xl font-semibold tracking-tight sm:text-4xl";

const reasons = [
  {
    title: "50+ vehicles procured in 2026",
    description:
      "We have also supplied and delivered forklifts, carpet and furniture.",
  },
  {
    title: "Factory visits in person",
    description:
      "Our team visits factories in China and reviews products as part of sourcing enquiries.",
  },
  {
    title: "Clear terms before you order",
    description:
      "We confirm the exact specification and price with you before anything is bought.",
  },
];

function Photo({
  photo,
  className,
  sizes,
}: {
  photo: Omit<StockPhoto, "credit">;
  className: string;
  sizes: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-tint ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
    </div>
  );
}

/** Links that open a group in a category's catalogue. */
const getGroupLinks = (slug: CategorySlug) =>
  (getProductCategory(slug)?.groups ?? []).map(({ name }) => ({
    name,
    href: `/${slug}#${getGroupId(name)}`,
  }));

function LinkList({
  links,
  className,
}: {
  links: { name: string; href: string }[];
  className: string;
}) {
  return (
    <ul className={`grid gap-x-5 sm:gap-x-8 ${className}`}>
      {links.map(({ name, href }) => (
        <li
          key={name}
          className="border-t border-slate-300 on-dark:border-white/25"
        >
          {/* A full page load, so that the browser opens the linked group. */}
          <a
            href={href}
            className="flex min-h-12 items-center justify-between gap-3 py-2 leading-6 hover:underline hover:underline-offset-4"
          >
            {name}
            <span aria-hidden="true">→</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <section data-dark className="bg-forest text-white">
        <div className="grid lg:min-h-[560px] lg:grid-cols-2">
          <div className="flex items-center px-5 py-14 lg:py-20 lg:pr-14 lg:pl-[max(1.25rem,calc((100vw-1200px)/2+1.25rem))]">
            <div>
              <h1 className="max-w-xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
                International sourcing and procurement, based in Abuja.
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-8 text-white/85">
                Vehicles, machinery, building materials and medical equipment,
                found, compared and delivered for you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <QuoteButton />
                <a href="#divisions" className="btn-secondary">
                  View our divisions
                </a>
              </div>
            </div>
          </div>
          <div className="relative min-h-64 sm:min-h-96">
            <Image
              src={stockPhotos.containerShip.src}
              alt={stockPhotos.containerShip.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-page grid gap-x-16 gap-y-5 py-12 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
        <h2 className={sectionTitle}>Who we are</h2>
        <div className="max-w-2xl text-lg leading-8 text-slate-700">
          <p>
            {siteConfig.name} is a procurement company in Abuja, Nigeria. We
            work with manufacturers and suppliers in China and other markets,
            and visit factories ourselves.
          </p>
          <Link
            href="/about"
            className="mt-3 inline-flex min-h-11 items-center font-semibold text-brand-dark underline underline-offset-4"
          >
            More about us
          </Link>
        </div>
      </section>

      <section className="bg-tint">
        <div className="container-page py-12 sm:py-20">
          <h2 className={sectionTitle}>What we do</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">
            We handle the search, the comparison and the delivery, so you deal
            with one team from request to arrival.
          </p>
          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-brand pt-5">
                <h3 className="text-lg font-semibold text-slate-950">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 leading-7 text-slate-700">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div id="divisions" className="scroll-mt-20">
        <div className="container-page pt-12 sm:pt-20">
          <h2 className={sectionTitle}>Our three business divisions</h2>
        </div>

        <section className="container-page grid items-center gap-x-14 gap-y-10 py-12 sm:pb-20 lg:grid-cols-2">
          <div className="grid grid-cols-[1.5fr_1fr] gap-3">
            <Photo
              photo={stockPhotos.vehicles}
              className="aspect-[4/5]"
              sizes="(max-width: 1024px) 60vw, 330px"
            />
            <Photo
              photo={{
                src: "/products/forklift.webp",
                alt: "Yellow and black forklift parked in a yard",
              }}
              className="mt-12"
              sizes="(max-width: 1024px) 40vw, 220px"
            />
          </div>
          <div>
            <h3 className="text-balance text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              {automobiles.name}
            </h3>
            <p className="mt-4 leading-7 text-slate-700">
              {automobiles.overview}
            </p>
            <LinkList
              links={[
                {
                  name: "Passenger & commercial vehicles",
                  href: "/automotive",
                },
                { name: "Electric & hybrid vehicles", href: "/automotive" },
                ...getGroupLinks("machinery"),
              ]}
              className="mt-6 sm:grid-cols-2"
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/automotive" className="btn-primary">
                Browse automobiles
              </Link>
              <Link href="/machinery" className="btn-secondary">
                Browse machinery
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-tint">
          <div className="container-page py-12 sm:py-20">
            <div className="grid gap-x-16 gap-y-4 lg:grid-cols-2">
              <h3 className="text-balance text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                {building.name}
              </h3>
              <p className="leading-7 text-slate-700">{building.overview}</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-[2fr_1fr_1fr]">
              <Photo
                photo={stockPhotos.materialsWarehouse}
                className="col-span-2 aspect-[16/9] lg:col-span-1 lg:aspect-auto lg:h-[380px]"
                sizes="(max-width: 1024px) 100vw, 580px"
              />
              <Photo
                photo={stockPhotos.clayPipes}
                className="aspect-square lg:aspect-auto"
                sizes="(max-width: 1024px) 50vw, 290px"
              />
              <Photo
                photo={stockPhotos.floorTiles}
                className="aspect-square lg:aspect-auto"
                sizes="(max-width: 1024px) 50vw, 290px"
              />
            </div>
            <LinkList
              links={getGroupLinks("building-materials")}
              className="mt-10 grid-cols-2 lg:grid-cols-5"
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/building-materials" className="btn-primary">
                Browse construction materials
              </Link>
              <Link href="/furniture" className="btn-secondary">
                Browse furniture
              </Link>
            </div>
          </div>
        </section>

        <section data-dark className="bg-forest text-white">
          <div className="container-page grid gap-x-14 gap-y-10 py-12 sm:py-20 lg:grid-cols-2">
            <div>
              <h3 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                {medical.name}
              </h3>
              <p className="mt-4 leading-7 text-white/85">{medical.overview}</p>
              <LinkList links={getGroupLinks("healthcare")} className="mt-6" />
              <Link href="/healthcare" className="btn-primary mt-8">
                Browse medical equipment
              </Link>
            </div>
            <div className="grid content-start gap-3">
              <Photo
                photo={stockPhotos.imagingRoom}
                className="aspect-[3/2]"
                sizes="(max-width: 1024px) 100vw, 556px"
              />
              <div className="grid grid-cols-2 gap-3">
                <Photo
                  photo={stockPhotos.mriScanner}
                  className="aspect-[4/3]"
                  sizes="(max-width: 1024px) 50vw, 272px"
                />
                <Photo
                  photo={stockPhotos.laboratoryAnalyser}
                  className="aspect-[4/3]"
                  sizes="(max-width: 1024px) 50vw, 272px"
                />
              </div>
              <p className="text-sm text-white/80">
                Photos of our divisions are mostly illustrative.{" "}
                <Link
                  href="/photo-credits"
                  className="underline underline-offset-4"
                >
                  Photo credits
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>

      <section className="container-page grid items-center gap-x-14 gap-y-8 py-12 sm:py-20 lg:grid-cols-[1.4fr_1fr]">
        <Photo
          photo={{
            src: "/portfolio/gweike-visit.webp",
            alt: "Two people in front of a screen that welcomes the Silicon Base Limited team to Gweike",
          }}
          className="aspect-[4/3]"
          sizes="(max-width: 1024px) 100vw, 640px"
        />
        <div>
          <h2 className={sectionTitle}>Our sourcing portfolio</h2>
          <p className="mt-4 text-lg leading-8 text-slate-700">
            Photos from our own work: factory visits, vehicles, machinery and
            goods being loaded.
          </p>
          <Link href="/portfolio" className="btn-primary mt-6">
            Explore Our Portfolio
          </Link>
        </div>
      </section>

      <section className="bg-tint">
        <div className="container-page py-12 sm:py-20">
          <h2 className={sectionTitle}>Why choose us</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {reasons.map(({ title, description }) => (
              <li key={title}>
                <h3 className="text-xl font-semibold text-slate-950">
                  {title}
                </h3>
                <p className="mt-2 leading-7 text-slate-700">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page grid gap-x-14 gap-y-8 py-12 sm:py-20 lg:grid-cols-2">
        <div>
          <h2 className={sectionTitle}>Contact us</h2>
          <p className="mt-4 max-w-md text-lg leading-8 text-slate-700">
            Tell us what you need. WhatsApp is the quickest way to reach us.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              Chat on WhatsApp
            </a>
            <QuoteButton className="btn-secondary">
              Use the quote form
            </QuoteButton>
          </div>
        </div>
        <dl className="grid content-start text-slate-800">
          {[
            [
              "Phone",
              siteConfig.phoneDisplay,
              `tel:+${siteConfig.whatsappNumber}`,
            ],
            ["Email", siteConfig.email, `mailto:${siteConfig.email}`],
            ["Office", siteConfig.address],
          ].map(([label, value, href]) => (
            <div
              key={label}
              className="grid min-h-14 grid-cols-[5rem_1fr] items-center border-t border-slate-300"
            >
              <dt className="text-slate-600">{label}</dt>
              <dd className="min-w-0 break-words font-medium">
                {href ? (
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center hover:underline hover:underline-offset-4"
                  >
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
