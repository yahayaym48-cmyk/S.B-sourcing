"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useQuote } from "./QuoteProvider";

const links = [
  ["HOME", "/"], ["ABOUT US", "/about"], ["SERVICES", "/services"], ["INDUSTRIES", "/industries"], ["CATALOGUE", "/catalogue"], ["CONTACT", "/contact"],
];

export default function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const previousScrollY = useRef(0);
  const openQuote = useQuote();
  const pathname = usePathname();

  useEffect(() => {
    previousScrollY.current = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (mobile || currentScrollY < 40) {
        setHidden(false);
      } else if (currentScrollY > previousScrollY.current + 6) {
        setHidden(true);
      } else if (currentScrollY < previousScrollY.current - 6) {
        setHidden(false);
      }
      previousScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mobile]);

  return (
    <header className={`sticky top-0 z-50 border-b border-slate-200 bg-white transition-transform duration-300 will-change-transform ${hidden && !mobile ? "-translate-y-full" : "translate-y-0"}`}>
      <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between px-5 lg:px-10">
        <Link href="/" className="flex items-center" aria-label="Silicon Base Sourcing home">
          <Image src="/logo/brand.png" alt="Silicon Base Sourcing" width={200} height={149} className="h-[56px] w-auto object-contain" priority />
        </Link>
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Main navigation">
          {links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`border-b-2 py-2 text-[11px] font-semibold tracking-[0.045em] transition xl:text-xs ${pathname === href ? "border-green-700 text-green-800" : "border-transparent text-slate-600 hover:text-green-800"}`}>{label}</Link>)}
          <button onClick={() => openQuote()} className="ml-1 h-10 whitespace-nowrap rounded-sm bg-[#16864a] px-4 text-[10px] font-bold tracking-[0.04em] text-white transition hover:bg-[#116b3b] xl:text-[11px]">REQUEST A QUOTE</button>
        </nav>
        <button onClick={() => setMobile(!mobile)} className="grid h-11 w-11 place-items-center border border-slate-300 text-slate-800 lg:hidden" aria-label="Toggle navigation" aria-expanded={mobile}>{mobile ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
      {mobile && <nav className="border-t bg-white px-5 py-5 lg:hidden" aria-label="Mobile navigation">
        <div className="mx-auto flex max-w-[1280px] flex-col">
          {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setMobile(false)} className={`border-b border-slate-100 py-3.5 text-xs font-semibold tracking-[0.05em] ${pathname === href ? "text-green-800" : "text-slate-700"}`}>{label}</Link>)}
          <button onClick={() => { setMobile(false); openQuote(); }} className="mt-5 h-11 rounded-sm bg-[#16864a] text-xs font-bold tracking-wide text-white">REQUEST A QUOTE</button>
        </div>
      </nav>}
    </header>
  );
}
