"use client";

import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { industries, siteConfig } from "@/lib/site";

export default function Footer() {
  const whatsapp = `https://wa.me/${siteConfig.whatsappNumber}`;
  return (
    <footer className="bg-[#101a18] text-white">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_1fr_1fr] lg:px-8">
        <div>
          <div className="inline-block bg-white px-3 py-2"><Image src="/logo/brand.png" alt="Silicon Base Sourcing" width={200} height={149} className="h-16 w-auto object-contain" /></div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">A professional sourcing and procurement partner helping businesses and individuals connect with suitable suppliers and sourcing opportunities.</p>
        </div>
        <div><h3 className="text-sm font-bold uppercase tracking-wider">Quick links</h3><div className="mt-5 flex flex-col gap-3 text-sm text-slate-300">{[["About Us","/about"],["Services","/services"],["Catalogue","/catalogue"],["Contact","/contact"]].map(([label,href]) => <Link key={href} href={href} className="hover:text-[#69bd45]">{label}</Link>)}</div></div>
        <div><h3 className="text-sm font-bold uppercase tracking-wider">Industries</h3><div className="mt-5 flex flex-col gap-3 text-sm text-slate-300">{industries.map((item) => <Link key={item.slug} href={`/industries#${item.slug}`} className="hover:text-[#69bd45]">{item.name}</Link>)}</div></div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider">Contact</h3>
          <div className="mt-5 space-y-3 text-sm text-slate-300">
            <a href={`mailto:${siteConfig.email}`} className="block hover:text-[#69bd45]">{siteConfig.email}</a>
            <a href={`tel:+${siteConfig.whatsappNumber}`} className="block hover:text-[#69bd45]">{siteConfig.phoneDisplay}</a>
            <p>{siteConfig.address}</p>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-4 flex h-11 items-center justify-center gap-2 rounded-sm bg-[#16864a] font-bold text-white"><MessageCircle size={16} /> WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10"><div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-5 py-5 text-xs text-slate-400 sm:flex-row sm:justify-between lg:px-8"><p>© 2026 Silicon Base Sourcing. All Rights Reserved.</p><p>{siteConfig.slogan}</p></div></div>
    </footer>
  );
}
