"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigationLinks } from "@/lib/site";

/** "page" for the open page, "true" for the division it belongs to. */
const getCurrent = (pathname: string, href: string, related?: string[]) =>
  pathname === href ? "page" : related?.includes(pathname) ? "true" : undefined;

export default function Navbar() {
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const previousScrollY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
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

  useEffect(() => {
    if (!mobile) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobile(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobile]);

  return (
    <header
      onFocus={() => setHidden(false)}
      className={`sticky top-0 z-50 border-b border-slate-200 bg-white transition-transform duration-300 ${
        hidden && !mobile ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-5">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo/logo-mark.webp"
            alt=""
            width={38}
            height={38}
            loading="eager"
          />
          <span className="leading-tight">
            <span className="block text-[15px] font-bold text-slate-950">
              Silicon Base
            </span>{" "}
            <span className="block text-[13px] font-medium text-brand">
              Sourcing
            </span>
          </span>
        </Link>

        <nav
          className="hidden h-full items-stretch gap-5 xl:flex"
          aria-label="Main navigation"
        >
          {navigationLinks.map(({ name, href, related }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center border-y-2 border-transparent text-[15px] font-medium text-slate-700 transition-colors hover:text-brand-dark aria-[current]:border-b-brand aria-[current]:text-slate-950"
              aria-current={getCurrent(pathname, href, related)}
            >
              {name}
            </Link>
          ))}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobile((isOpen) => !isOpen)}
          className="min-h-11 min-w-16 cursor-pointer border border-slate-400 px-3 text-[15px] font-medium text-slate-800 xl:hidden"
          aria-expanded={mobile}
          aria-controls="mobile-navigation"
        >
          {mobile ? "Close" : "Menu"}
        </button>
      </div>

      {mobile && (
        <nav
          id="mobile-navigation"
          className="max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-slate-200 bg-white py-2 xl:hidden"
          aria-label="Main navigation"
        >
          <div className="container-page flex flex-col">
            {navigationLinks.map(({ name, href, related }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobile(false)}
                aria-current={getCurrent(pathname, href, related)}
                className="flex min-h-12 items-center border-b border-slate-200 font-medium text-slate-800 last:border-0 aria-[current]:text-brand"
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
