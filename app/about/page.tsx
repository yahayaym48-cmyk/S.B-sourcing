import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import QuoteButton from "@/components/QuoteButton";
import { chinaPhotos } from "@/lib/china";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us: Sourcing and Procurement Company in Abuja",
  description:
    "Silicon Base Sourcing is a sourcing and procurement company in Abuja, Nigeria. See how we work, who leads the company and what we do in China.",
  path: "/about",
});

const capabilities = [
  "Clarifying product and project requirements",
  "Researching products and supplier options",
  "Coordinating quotations and procurement details",
  "Arranging procurement and delivery",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About us"
        description="Silicon Base Sourcing helps businesses and individuals source products and coordinate procurement, from first request to delivery."
      />

      <section className="container-page grid gap-10 py-12 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            How we support sourcing
          </h2>
          <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {capabilities.map((capability) => (
              <li key={capability} className="py-3 text-slate-800">
                {capability}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Leadership
          </h2>
          <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            <div className="py-4">
              <p className="text-[15px] text-slate-600">Chief Executive Officer</p>
              <p className="mt-1 font-semibold text-slate-950">
                Yasin Muhammad Yahaya
              </p>
            </div>
            <div className="py-4">
              <p className="text-[15px] text-slate-600">
                Chief Operating Officer
              </p>
              <p className="mt-1 font-semibold text-slate-950">
                Yahaya Muhammad
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="china"
        className="container-page scroll-mt-20 pb-14"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          On the ground in China
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
          Our team visits factories and reviews products in person as part of
          sourcing enquiries.
        </p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chinaPhotos.map(({ src, alt, caption }) => (
            <figure key={src}>
              <div className="relative aspect-[3/2] overflow-hidden bg-tint">
                <Image
                  src={src}
                  alt={alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-2 text-[15px] text-slate-700">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <QuoteButton className="btn-primary mt-8" />
      </section>
    </>
  );
}
