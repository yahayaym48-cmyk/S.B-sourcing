import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { productCategories } from "@/lib/catalogue";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHeader
        title="Page not found"
        description="This page may have moved, or the item may no longer be listed. Choose a category, or ask us directly."
      >
        <div className="flex flex-wrap gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Ask on WhatsApp
          </a>
          <Link href="/" className="btn-secondary">
            Go to the home page
          </Link>
        </div>
      </PageHeader>
      <nav aria-label="Product categories" className="container-page py-10">
        <ul className="max-w-xl divide-y divide-slate-200 border-y border-slate-200">
          {productCategories.map(({ name, slug }) => (
            <li key={slug}>
              <Link
                href={`/${slug}`}
                className="flex min-h-12 items-center font-medium text-slate-900 hover:text-brand-dark hover:underline"
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
