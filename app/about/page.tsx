import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Silicon Base Sourcing and its procurement coordination services.",
};

const capabilities = [
  "Clarifying product and project requirements",
  "Researching products and supplier options",
  "Coordinating quotations and procurement details",
  "Arranging procurement and delivery",
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-[#f4f7f4]">
        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:py-14">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            About
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
            Silicon Base Sourcing helps businesses and individuals source
            products and coordinate procurement arrangements.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            How we support sourcing
          </h2>
          <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {capabilities.map((capability) => (
              <li key={capability} className="py-3 text-sm text-slate-700">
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
              <p className="text-sm text-slate-600">Chief Executive Officer</p>
              <p className="mt-1 font-semibold text-slate-950">
                Yasin Muhammad Yahaya
              </p>
            </div>
            <div className="py-4">
              <p className="text-sm text-slate-600">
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
        className="mx-auto max-w-[1200px] scroll-mt-20 px-5 pb-14"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          On the ground in China
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-700">
          Our team visits factories and reviews products in person as part of
          sourcing enquiries.
        </p>
      </section>
    </>
  );
}
