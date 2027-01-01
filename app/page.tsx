import Image from "next/image";
import Link from "next/link";
import Divisions, { type DivisionPanel } from "@/components/Divisions";
import QuoteButton from "@/components/QuoteButton";
import { type CategorySlug, getProductCategory } from "@/lib/catalogue";
import { getGroupId } from "@/lib/groups";
import { pageMetadata } from "@/lib/metadata";
import { constructionPhoto, stockPhotos } from "@/lib/photos";
import { services, siteConfig } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const homeMetadata = pageMetadata({
  title: `${siteConfig.name} | International Sourcing and Procurement`,
  description:
    "S.B Sourcing sources vehicles, machinery, building materials and medical equipment from international markets, and manages each order through to delivery.",
  path: "/",
});

export const metadata = {
  ...homeMetadata,
  title: { absolute: homeMetadata.title as string },
};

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
      "Our team visits factories and reviews products in person as part of sourcing enquiries.",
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

const sectorPanels: DivisionPanel[] = [
  {
    id: "automobiles-machinery",
    name: "Automobiles & Industrial Machinery",
    summary:
      "Petrol, diesel, hybrid and electric vehicles, industrial machinery and forklifts.",
    overview:
      "We source everyday cars, luxury automobiles, commercial vehicles and specialised requirements from international automotive markets. For each vehicle, we confirm the model, year and specification, and coordinate verification and inspection. For industry, we source industrial machinery, manufacturing equipment, electric forklifts, other material-handling equipment and specialised assets, matched to the load, capacity and power supply of the job.",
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
    id: "building",
    name: "Building, Infrastructure & Interior Solutions",
    summary:
      "Construction materials, fittings and furniture, from structure to interior.",
    overview:
      "This sector covers building and construction materials, doors and windows, lighting, plumbing and electrical materials, architectural fittings, interior finishes, furniture and other construction-related products. For a home, a commercial building or a larger development, one request can bring several of these together, so that quantities, dimensions and finishes are settled as a set.",
    photo: constructionPhoto,
    links: getGroupLinks("building-materials"),
    pages: [
      { name: "Browse construction materials", href: "/building-materials" },
      { name: "Browse furniture", href: "/furniture" },
    ],
  },
  {
    id: "medical",
    name: "Medical Equipment & Healthcare Technology",
    summary:
      "Diagnostic, hospital and rehabilitation equipment for healthcare providers.",
    overview:
      "We source medical, diagnostic and hospital equipment, and therapy and rehabilitation machines. Technical fit decides these purchases, so we look for manufacturers suited to the clinical use, evaluate them, and settle details such as specification, power supply and certification before you commit.",
    photo: stockPhotos.radiotherapyRoom,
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
                International sourcing and procurement, from enquiry to delivery.
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-8 text-white/85">
                Vehicles, machinery, building materials and medical equipment,
                found, compared and delivered for you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <QuoteButton />
                <a href="#divisions" className="btn-secondary">
                  View industries we serve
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
            {siteConfig.name} is an international sourcing and procurement
            company. Established in 2021 and headquartered in Abuja, Nigeria, we
            work for individuals, businesses, organisations and institutions,
            and have served more than 100 clients across several industries.
          </p>
          <p className="mt-4">
            We work with manufacturers, suppliers and established partners
            across different international markets. Your requirement decides
            where we look: China is one of our sourcing markets, and we also
            take on procurement from other countries and regions. Wherever the
            goods come from, we identify and verify suppliers, negotiate terms,
            arrange quality inspection and coordinate logistics through to
            delivery.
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
            As your turnkey procurement partner, S.B Sourcing coordinates each
            stage from first requirement to handover. You deal with one team
            instead of managing suppliers, inspectors and freight companies
            yourself.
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
        <h2 className={sectionTitle}>Industries we serve</h2>
        <Divisions items={sectorPanels} />
      </section>

      <section className="container-page grid items-start gap-x-14 gap-y-8 py-12 sm:py-20 lg:grid-cols-[1.4fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden bg-tint">
          <Image
            src="/portfolio/showroom-visit.webp"
            alt="Two people in front of a screen that welcomes the Silicon Base Limited team"
            fill
            sizes="(max-width: 1024px) 100vw, 640px"
            className="object-cover"
          />
        </div>
        {/* Raised so the capitals, not the line box, meet the top of the photo. */}
        <div className="lg:-mt-2">
          <h2 className={sectionTitle}>Our gallery</h2>
          <p className="mt-4 text-lg leading-8 text-slate-700">
            See our factory visits, vehicles, machinery and goods being loaded.
          </p>
          <Link href="/portfolio" className="btn-primary mt-6">
            Explore our gallery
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
