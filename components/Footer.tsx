import Image from "next/image";
import Link from "next/link";
import { navigationLinks, siteConfig } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#10251b] text-white">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-9 sm:grid-cols-2 lg:grid-cols-[1fr_1.5fr_1fr] lg:px-8">
        <div>
          <Link href="/" aria-label="Silicon Base Sourcing home">
            <Image
              src="/logo/logo-footer.png"
              alt="Silicon Base Sourcing"
              width={1016}
              height={729}
              className="h-auto w-[190px] max-w-full"
            />
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-200">
            Sourcing and procurement coordination.
          </p>
        </div>

        <nav
          className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-200 sm:grid-cols-3"
          aria-label="Footer navigation"
        >
          {navigationLinks.map(({ name, href }) => (
            <Link key={href} href={href} className="hover:text-white">
              {name}
            </Link>
          ))}
        </nav>

        <div className="space-y-2.5 text-sm text-slate-200">
          <a
            href={`mailto:${siteConfig.email}`}
            className="block break-all hover:text-white"
          >
            {siteConfig.email}
          </a>
          <a
            href={`tel:+${siteConfig.whatsappNumber}`}
            className="block hover:text-white"
          >
            {siteConfig.phoneDisplay}
          </a>
          <p>{siteConfig.address}</p>
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center border border-white/60 px-3 font-medium hover:bg-white hover:text-[#10251b]"
          >
            WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-4 text-xs text-slate-300 sm:flex-row sm:justify-between lg:px-8">
          <p>© 2026 Silicon Base Sourcing.</p>
          <p>{siteConfig.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
