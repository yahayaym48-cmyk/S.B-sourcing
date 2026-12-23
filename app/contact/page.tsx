import PageHeader from "@/components/PageHeader";
import QuoteButton from "@/components/QuoteButton";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Contact Us on WhatsApp, Phone or Email",
  description:
    "Contact S.B Sourcing in Maitama, Abuja about a product, a quote or an order. Message us on WhatsApp, call or send an email.",
  path: "/contact",
});

const contactLink =
  "inline-flex min-h-11 items-center break-all font-medium text-brand-dark hover:underline";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        description="WhatsApp is the quickest way to reach us. Include the product, quantity and delivery city if you know them."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Message us on WhatsApp
          </a>
          <QuoteButton className="btn-secondary">
            Use the quote form
          </QuoteButton>
        </div>
      </PageHeader>

      <section className="container-page py-12">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          Contact details
        </h2>
        <dl className="mt-6 max-w-2xl divide-y divide-slate-200 border-y border-slate-200">
          <div className="py-3">
            <dt className="text-[15px] text-slate-600">Phone and WhatsApp</dt>
            <dd>
              <a
                href={`tel:+${siteConfig.whatsappNumber}`}
                className={contactLink}
              >
                {siteConfig.phoneDisplay}
              </a>
            </dd>
          </div>
          <div className="py-3">
            <dt className="text-[15px] text-slate-600">Email</dt>
            <dd>
              <a href={`mailto:${siteConfig.email}`} className={contactLink}>
                {siteConfig.email}
              </a>
            </dd>
          </div>
          <div className="py-3">
            <dt className="text-[15px] text-slate-600">Address</dt>
            <dd className="py-2.5 font-medium text-slate-900">
              {siteConfig.address}
            </dd>
          </div>
        </dl>
      </section>
    </>
  );
}
