import Image from "next/image";
import Link from "next/link";
import Divisions, { type DivisionPanel } from "@/components/Divisions";
import QuoteButton from "@/components/QuoteButton";
import { type CategorySlug, getProductCategory } from "@/lib/catalogue";
import { divisions } from "@/lib/divisions";
import { getGroupId } from "@/lib/groups";
import { pageMetadata } from "@/lib/metadata";
import { constructionPhoto, stockPhotos } from "@/lib/photos";
import { services, siteConfig } from "@/lib/site";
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

/** Links that open a group in a category's catalogue. */
const getGroupLinks = (slug: CategorySlug) =>
  (getProductCategory(slug)?.groups ?? []).map(({ name }) => ({
    name,
    href: `/${slug}#${getGroupId(name)}`,
  }));

const divisionPanels: DivisionPanel[] = [
  {
    ...automobiles,
    photo: getProductCategory("automotive")!.photo,
    links: [
      { name: "Passenger & commercial vehicles", href: "/automotive" },
      { name: "Electric & hybrid vehicles", href: "/automotive" },
      ...getGroupLinks("machinery"),
    ],
    pages: [
      { name: "Browse automobiles", href: "/automotive" },
      { name: "Browse machinery", href: "/machinery" },
    ],
  },
  {
    ...building,
    photo: constructionPhoto,
    links: getGroupLinks("building-materials"),
    pages: [
      { name: "Browse construction materials", href: "/building-materials" },
      { name: "Browse furniture", href: "/furniture" },
    ],
  },
  {
    ...medical,
    photo: stockPhotos.imagingRoom,
    links: getGroupLinks("healthcare"),
    pages: [{ name: "Browse medical equipment", href: "/healthcare" }],
  },
];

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
          <h2 className={sectionTitle}>
            What we do: turnkey international procurement
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-700">
            S.B Sourcing manages international procurement from the first
            specification to final delivery, with one point of contact for
            suppliers, inspection and freight.
          </p>
          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((step, index) => (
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

      <section
        id="divisions"
        className="container-page scroll-mt-20 py-12 sm:py-20"
      >
        <h2 className={sectionTitle}>Our three business divisions</h2>
        <Divisions items={divisionPanels} />
      </section>

      <section className="container-page grid items-center gap-x-14 gap-y-8 py-12 sm:py-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden bg-tint">
          <Image
            src="/portfolio/gweike-visit.webp"
            alt="Two people in front of a screen that welcomes the Silicon Base Limited team to Gweike"
            fill
            sizes="(max-width: 1024px) 100vw, 640px"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className={sectionTitle}>Our sourcing portfolio</h2>
          <p className="mt-4 text-lg leading-8 text-slate-700">
            See our factory visits, vehicles, machinery and goods being loaded.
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
