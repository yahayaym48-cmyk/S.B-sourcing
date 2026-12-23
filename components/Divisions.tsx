"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useState } from "react";
import type { DivisionId } from "@/lib/divisions";
import type { Photo } from "@/lib/photos";

type PageLink = { name: string; href: string };

export type DivisionPanel = {
  id: DivisionId;
  name: string;
  summary: string;
  overview: string;
  photo: Photo;
  /** Groups in the catalogues. */
  links: PageLink[];
  /** The division's main pages, most important first. */
  pages: PageLink[];
};

/** Shows each division briefly and its details once Overview is chosen. */
export default function Divisions({ items }: { items: DivisionPanel[] }) {
  const [openId, setOpenId] = useState<DivisionId>();

  return (
    <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-3">
      {items.map(({ id, name, summary, overview, photo, links, pages }) => {
        const isOpen = id === openId;
        return (
          <Fragment key={id}>
            <div className="flex flex-col items-start">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-tint">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover"
                  style={{ objectPosition: photo.position }}
                />
              </div>
              <h3 className="mt-5 text-balance text-2xl font-semibold tracking-tight text-slate-950 md:text-xl lg:text-2xl">
                {name}
              </h3>
              <p className="mt-2 mb-4 leading-7 text-slate-700">{summary}</p>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`overview-${id}`}
                onClick={() => setOpenId(isOpen ? undefined : id)}
                className="btn-secondary mt-auto gap-3 aria-expanded:border-forest aria-expanded:bg-forest aria-expanded:text-white"
              >
                Overview
                <span className="sr-only"> of {name}</span>
                <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
              </button>
            </div>

            {/* Below its own division on a phone, below all three on a computer. */}
            <div
              id={`overview-${id}`}
              hidden={!isOpen}
              className="border-t-2 border-brand bg-tint p-5 sm:p-8 md:order-last md:col-span-3"
            >
              <p className="max-w-3xl leading-7 text-slate-800">{overview}</p>
              <ul className="mt-5 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
                {links.map((link) => (
                  <li key={link.name}>
                    {/* A full page load, so the browser opens the linked group. */}
                    <a
                      href={link.href}
                      className="flex min-h-11 items-center py-1.5 leading-6 text-brand-dark underline underline-offset-4"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                {pages.map((page, index) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    className={index === 0 ? "btn-primary" : "btn-secondary"}
                  >
                    {page.name}
                  </Link>
                ))}
              </div>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
