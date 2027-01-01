import Image from "next/image";
import Link from "next/link";
import QuoteButton from "@/components/QuoteButton";
import {
  experience,
  figures,
  industries,
  processStages,
  reasons,
  servicePhases,
} from "@/lib/about";
import { pageMetadata } from "@/lib/metadata";
import type { Photo } from "@/lib/photos";
import { siteConfig } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "About Us: International Sourcing and Turnkey Procurement",
  description:
    "Who S.B Sourcing is, what we source, and how we manage procurement from your first requirement through inspection and shipping to delivery.",
  path: "/about",
});

const sectionTitle =
  "text-balance text-3xl font-semibold tracking-tight sm:text-4xl";

const leaders = [
  { name: "Yasin Muhammad Yahaya", role: "Chief Executive Officer" },
  { name: "Yahaya Muhammad", role: "Chief Operating Officer" },
];

const portfolioPreview: Photo[] = [
  {
    src: "/portfolio/pipe-coiler.webp",
    alt: "Blue plastic pipe being wound onto an orange reel in a factory",
  },
  {
    src: "/products/changan-suv.webp",
    alt: "White Changan SUV in a car park",
  },
  {
    src: "/portfolio/forklift-loading.webp",
    alt: "Forklift lifting a wrapped machine onto a truck",
  },
];

function CoverPhoto({
  photo,
  className,
  sizes,
}: {
  photo: Photo;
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

export default function AboutPage() {
  return (
    <>
      <section data-dark className="bg-forest text-white">
        <div className="container-page grid items-center gap-x-14 gap-y-9 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              We manage procurement from requirement to delivery.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/85">
              {siteConfig.name} is an international sourcing and turnkey
              procurement company based in Abuja, Nigeria.
            </p>
          </div>
          <div className="relative aspect-[3/2] overflow-hidden bg-brand-dark">
            <Image
              src="/china/factory-walk.webp"
              alt="Three people walking through a large factory hall"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="container-page grid gap-x-16 gap-y-6 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
        <h2 className={sectionTitle}>Who we are</h2>
        <div className="max-w-2xl">
          <p className="text-xl leading-9 text-slate-950 sm:text-2xl sm:leading-10">
            Finding a supplier is only the first part of buying abroad. Someone
            still has to check the factory, agree the terms, inspect the goods
            and get them to you. That is our job.
          </p>
          <p className="mt-6 leading-7 text-slate-700">
            S.B Sourcing was established in 2021 to help clients buy from
            suppliers abroad without having to find, check and manage those
            suppliers themselves. The work has since grown to cover vehicles,
            machinery, building materials, furniture and medical equipment, and
            every stage from the first enquiry to delivery. Today we are an
            international sourcing and procurement company serving individuals,
            businesses, organisations and institutions.
          </p>
          <p className="mt-4 leading-7 text-slate-700">
            We are not a shop selling its own stock. We start from your
            requirement and take responsibility for coordinating the procurement
            until the goods are delivered.
          </p>
        </div>
      </section>

      <section data-dark className="bg-forest text-white">
        <div className="container-page py-14 sm:py-20">
          <div className="grid gap-x-16 gap-y-4 lg:grid-cols-2">
            <h2 className={sectionTitle}>Turnkey procurement</h2>
            <p className="text-lg leading-8 text-white/85">
              Buying abroad can mean managing suppliers, purchasing agents,
              inspectors and freight companies separately. With us, you do not
              have to. We bring their work into one coordinated process.
            </p>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {servicePhases.map(({ title, description, services }) => (
              <div key={title}>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-7 text-white/85 lg:min-h-21">
                  {description}
                </p>
                <ul className="mt-5 border-b border-white/25">
                  {services.map((service) => (
                    <li
                      key={service}
                      className="border-t border-white/25 py-3 leading-6"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl leading-7 text-white/85">
            Our own team handles your brief, the supplier search, negotiation
            and coordination of the purchase. Specialist work, such as
            laboratory testing, freight and customs clearance, is carried out by
            third parties, and we coordinate it for you.
          </p>
        </div>
      </section>

      <section className="container-page grid gap-x-16 gap-y-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className={sectionTitle}>How a procurement runs</h2>
          <p className="mt-4 max-w-md leading-7 text-slate-700">
            Seven stages, one team. You approve the specification and the price
            before we buy, and at each stage we tell you what happens next.
          </p>
          <QuoteButton className="btn-primary mt-6">
            Start with a consultation
          </QuoteButton>
        </div>
        <ol>
          {processStages.map(({ title, description }, index) => (
            <li
              key={title}
              className="group relative grid grid-cols-[3.5rem_1fr] pb-9 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-10 bottom-0 left-5 w-px bg-brand group-last:hidden"
              />
              <span
                aria-hidden="true"
                className="flex size-10 items-center justify-center bg-brand text-[15px] font-semibold text-white"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="pt-1">
                <h3 className="text-xl font-semibold text-slate-950">
                  {title}
                </h3>
                <p className="mt-1.5 leading-7 text-slate-700">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="china" className="scroll-mt-20 bg-tint">
        <div className="container-page py-14 sm:py-20">
          <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[1.3fr_1fr]">
            <CoverPhoto
              photo={{
                src: "/china/engine-viewing.webp",
                alt: "Two people standing beside large red engines in a factory",
              }}
              className="aspect-[3/2]"
              sizes="(max-width: 1024px) 100vw, 620px"
            />
            <div>
              <h2 className={sectionTitle}>
                We go to the factory, not only the website
              </h2>
              <p className="mt-4 leading-7 text-slate-700">
                We work with manufacturers and suppliers across international
                markets. Our team visits factories and showrooms, meets the
                people who run them and looks at products in person, so our
                advice rests on more than a catalogue.
              </p>
            </div>
          </div>
          <div className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
            <div>
              <CoverPhoto
                photo={{
                  src: "/china/container-unit.webp",
                  alt: "Two people looking inside a white container unit in a factory",
                }}
                className="aspect-[16/9]"
                sizes="(max-width: 768px) 100vw, 550px"
              />
              <h3 className="mt-5 text-xl font-semibold text-slate-950">
                Quality assurance and inspection
              </h3>
              <p className="mt-2 leading-7 text-slate-700">
                Quality starts with a specification both sides understand. We
                confirm it with the supplier, then coordinate the checks the
                product needs, such as a factory visit, testing or a
                pre-shipment inspection. Problems are cheaper to correct before
                the goods leave.
              </p>
            </div>
            <div>
              <CoverPhoto
                photo={{
                  src: "/portfolio/loading-rolls.webp",
                  alt: "Workers loading wrapped rolls into a red shipping container",
                }}
                className="aspect-[16/9]"
                sizes="(max-width: 768px) 100vw, 550px"
              />
              <h3 className="mt-5 text-xl font-semibold text-slate-950">
                Logistics and delivery
              </h3>
              <p className="mt-2 leading-7 text-slate-700">
                We coordinate packing, container loading, freight and shipping
                documents, support the importation process and arrange the final
                delivery. You follow one shipment through one contact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <h2 className={sectionTitle}>The industries we serve</h2>
        <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          {industries.map(({ name, slug, description, photo }, index) => (
            <li
              key={slug}
              className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <CoverPhoto
                photo={photo}
                className={index < 2 ? "aspect-[16/9]" : "aspect-[4/3]"}
                sizes="(max-width: 640px) 100vw, 570px"
              />
              <h3 className="mt-4 text-xl font-semibold text-slate-950">
                <Link
                  href={`/${slug}`}
                  className="hover:text-brand-dark hover:underline hover:underline-offset-4"
                >
                  {name}
                </Link>
              </h3>
              <p className="mt-2 leading-7 text-slate-700">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-slate-200">
        <dl className="container-page grid grid-cols-2 gap-x-8 gap-y-8 pt-14 sm:pt-20 lg:grid-cols-4">
          {figures.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-slate-700">{label}</dt>
              <dd className="text-4xl font-semibold tracking-tight text-brand-dark sm:text-5xl">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="container-page grid gap-x-16 gap-y-10 py-14 sm:py-20 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <h2 className={sectionTitle}>Our experience and history</h2>
            <p className="mt-4 max-w-md leading-7 text-slate-700">
              Since we were established in 2021, we have served more than 100
              clients across our industries. Here is some of the work behind
              that number.
            </p>
          </div>
          <div>
            <div className="mb-10 bg-forest p-6 text-white sm:p-8">
              <h3 className="text-2xl font-semibold tracking-tight">
                A rice mill in Kano State
              </h3>
              <p className="mt-3 max-w-xl leading-7 text-white/85">
                We set up a rice mill in Kano State, Nigeria, with a production
                capacity of 5 tons a day.
              </p>
            </div>
            <dl className="border-b border-slate-300">
              {experience.map(({ title, description, photo }) => (
                <div
                  key={title}
                  className="grid grid-cols-[7rem_1fr] items-center gap-x-5 border-t border-slate-300 py-4 sm:grid-cols-[11rem_1fr] sm:gap-x-8"
                >
                  <dt className="col-start-2 self-end text-lg font-semibold text-slate-950">
                    {title}
                  </dt>
                  <dd className="col-start-2 self-start leading-7 text-slate-700">
                    {description}
                  </dd>
                  <dd className="col-start-1 row-span-2 row-start-1">
                    <CoverPhoto
                      photo={photo}
                      className="aspect-[4/3]"
                      sizes="176px"
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section data-dark className="bg-forest text-white">
        <div className="container-page py-14 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div>
              <h2 className={sectionTitle}>Our gallery</h2>
              <p className="mt-4 max-w-xl leading-7 text-white/85">
                Vehicles, machinery, furniture, factory visits and container
                loading, in photos.
              </p>
            </div>
            <Link href="/portfolio" className="btn-primary">
              Explore our gallery
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {portfolioPreview.map((photo) => (
              <CoverPhoto
                key={photo.src}
                photo={photo}
                className="aspect-[4/3]"
                sizes="(max-width: 640px) 100vw, 380px"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-20">
        <h2 className={sectionTitle}>Why S.B Sourcing?</h2>
        <ul className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-2">
          {reasons.map(({ title, description }) => (
            <li key={title} className="border-l-2 border-brand pl-5">
              <h3 className="text-xl font-semibold text-slate-950">{title}</h3>
              <p className="mt-2 leading-7 text-slate-700">{description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-tint">
        <div className="container-page grid gap-x-16 gap-y-12 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className={sectionTitle}>Leadership</h2>
            <dl className="mt-6 border-b border-slate-300">
              {leaders.map(({ name, role }) => (
                <div key={name} className="border-t border-slate-300 py-4">
                  <dt className="font-semibold text-slate-950">{name}</dt>
                  <dd className="mt-1 text-slate-700">{role}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 leading-7 text-slate-700">
              {siteConfig.legalName} is registered with the Corporate Affairs
              Commission of Nigeria, company registration number{" "}
              {siteConfig.registrationNumber}.
            </p>
          </div>
          <div>
            <h2 className={sectionTitle}>Tell us what you need to procure</h2>
            <p className="mt-4 max-w-md leading-7 text-slate-700">
              A product name, a drawing or a rough idea is enough to begin. We
              will come back with the questions that matter.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <QuoteButton />
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
