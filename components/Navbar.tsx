"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigationLinks } from "@/lib/site";

const textLink =
  "text-[13px] font-medium text-slate-700 transition-colors hover:text-[#145d37]";

export default function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const previousScrollY = useRef(0);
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
    <header
      className={`sticky top-0 z-50 border-b border-slate-200 bg-white transition-transform duration-300 ${
        hidden && !mobile ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1366px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
          aria-label="Silicon Base Sourcing home"
        >
          <Image
            src="/logo/logo-mark.webp"
            alt=""
            aria-hidden="true"
            width={38}
            height={38}
            priority
          />
          <span className="leading-tight">
            <span className="block text-sm font-bold text-slate-950">
              Silicon Base
            </span>
            <span className="mt-0.5 block text-xs font-medium text-[#187b45]">
              Sourcing
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-4 lg:flex"
          aria-label="Main navigation"
        >
          {navigationLinks.map(({ name, href }) => (
            <Link
              key={href}
              href={href}
              className={textLink}
              aria-current={pathname === href ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobile((isOpen) => !isOpen)}
          className="grid h-9 min-w-12 place-items-center border border-slate-300 px-2 text-xs font-medium text-slate-800 lg:hidden"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          aria-expanded={mobile}
          aria-controls="mobile-navigation"
        >
          <span>{mobile ? "Close" : "Menu"}</span>
        </button>
      </div>

      {mobile && (
        <nav
          id="mobile-navigation"
          className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-slate-200 bg-white px-5 py-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col">
            {navigationLinks.map(({ name, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobile(false)}
                aria-current={pathname === href ? "page" : undefined}
                className="border-b border-slate-100 py-3 text-sm font-medium text-slate-800 last:border-0"
              >
                {name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
