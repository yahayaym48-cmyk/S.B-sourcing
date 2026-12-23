import Image from "next/image";
import Link from "next/link";
import { navigationLinks, siteConfig } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/whatsapp";

// Set when the site is built.
const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-[#0a2a1d] text-white">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-9 sm:grid-cols-2 lg:grid-cols-[1fr_1.5fr_1fr]">
        <div>
          <Link href="/">
            <Image
              src="/logo/logo-footer.png"
              alt="Silicon Base Sourcing"
              width={190}
              height={136}
            />
          </Link>
          <p className="mt-3 max-w-sm text-[15px] leading-6 text-slate-200">
            Sourcing and procurement coordination.
          </p>
        </div>

        <nav
          className="grid grid-cols-2 content-start gap-x-4 text-[15px] text-slate-200"
          aria-label="Footer navigation"
        >
          {[
            ...navigationLinks,
            { name: "All Products", href: "/products" },
          ].map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-11 items-center hover:text-white hover:underline"
            >
              {name}
            </Link>
          ))}
        </nav>

        <div className="text-[15px] text-slate-200">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex min-h-11 items-center break-all hover:text-white hover:underline"
          >
            {siteConfig.email}
          </a>
          <a
            href={`tel:+${siteConfig.whatsappNumber}`}
            className="flex min-h-11 items-center hover:text-white hover:underline"
          >
            {siteConfig.phoneDisplay}
          </a>
          <p className="py-2.5">{siteConfig.address}</p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex min-h-11 items-center border border-white/60 px-3 font-medium hover:bg-white hover:text-[#0a2a1d]"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-4 text-sm text-slate-300 sm:flex-row sm:justify-between">
          <p>© {currentYear} Silicon Base Sourcing.</p>
          <Link
            href="/photo-credits"
            className="hover:text-white hover:underline"
          >
            Photo credits
          </Link>
          <p>{siteConfig.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
