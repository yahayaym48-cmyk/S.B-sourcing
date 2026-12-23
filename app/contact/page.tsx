import type { Metadata } from "next";
import Link from "next/link";
import QuoteButton from "@/components/QuoteButton";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Silicon Base Sourcing about a sourcing requirement.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-[#f4f7f4]">
        <div className="mx-auto max-w-[1200px] px-5 py-12 sm:py-16">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Contact
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700">
            Tell us what you are looking for and include any product
            specifications or project details you have.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-10 px-5 py-12 md:grid-cols-2 md:py-16">
        <div>
          <h2 className="text-2xl font-semibold text-slate-950">
            Get in touch
          </h2>
          <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
            <div className="py-4">
              <dt className="text-xs font-medium text-slate-500">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm font-medium text-[#145d37] hover:underline"
                >
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-medium text-slate-500">Phone</dt>
              <dd className="mt-1">
                <a
                  href={`tel:+${siteConfig.whatsappNumber}`}
                  className="text-sm font-medium text-slate-800 hover:underline"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="py-4">
              <dt className="text-xs font-medium text-slate-500">Address</dt>
              <dd className="mt-1 text-sm font-medium text-slate-800">
                {siteConfig.address}
              </dd>
            </div>
          </dl>
          <Link
            href={`https://wa.me/${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex h-10 items-center bg-[#187b45] px-4 text-sm font-semibold text-white hover:bg-[#125d35]"
          >
            Message us on WhatsApp
          </Link>
        </div>

        <div className="border-l-2 border-[#187b45] bg-[#f8faf8] px-6 py-7 sm:px-8">
          <h2 className="text-2xl font-semibold text-slate-950">
            Request a quote
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Share your product, quantity and destination. The guided form will
            prepare a message for WhatsApp so you can review it before sending.
          </p>
          <QuoteButton className="mt-6 h-10 bg-[#187b45] px-5 text-sm font-semibold text-white hover:bg-[#125d35]">
            Start an enquiry
          </QuoteButton>
        </div>
      </section>
    </>
  );
}
