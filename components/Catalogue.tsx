"use client";

import Image from "next/image";
import { useState } from "react";
import { type CatalogueGroup, getGroupId, searchGroups } from "@/lib/groups";
import {
  type CatalogueEnquiry,
  getCatalogueEnquiry,
  getWhatsAppUrl,
} from "@/lib/whatsapp";
import QuoteButton from "./QuoteButton";

/** Few enough results to show their items without another tap. */
const OPEN_UP_TO = 3;
/** Shorter lists are quicker to read than to search. */
const MINIMUM_FOR_SEARCH = 5;

/** Groups that open to show their items, each with a WhatsApp enquiry. */
export default function Catalogue({
  groups,
  searchLabel,
  searchExample,
  countLabel,
  enquiry,
  compact = false,
}: {
  groups: CatalogueGroup[];
  searchLabel: string;
  searchExample: string;
  /** One and many, e.g. ["brand", "brands"]. */
  countLabel: [string, string];
  enquiry: CatalogueEnquiry;
  /** More columns, for short names such as car brands. */
  compact?: boolean;
}) {
  const [search, setSearch] = useState("");
  const query = search.trim();
  const results = searchGroups(groups, query);
  const isOpen = query !== "" && results.length <= OPEN_UP_TO;

  return (
    <>
      {groups.length >= MINIMUM_FOR_SEARCH && (
        <>
          <label className="mt-6 block max-w-xl">
            <span className="mb-1.5 block text-sm font-medium text-slate-800">
              {searchLabel}
            </span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={`For example, ${searchExample}`}
              className="field"
            />
          </label>
          <p role="status" className="mt-4 text-sm text-slate-700">
            {results.length} {countLabel[results.length === 1 ? 0 : 1]}
          </p>
        </>
      )}

      {results.length > 0 ? (
        <div
          className={`mt-4 grid grid-flow-dense gap-3 ${
            compact
              ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
              : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {results.map((group) => (
            <details
              // A new search starts from its own open or closed state.
              key={`${group.name} ${query}`}
              open={isOpen}
              className="group border border-slate-300 bg-white open:col-span-full open:border-brand"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 font-semibold text-slate-950 hover:bg-tint hover:text-brand-dark group-open:bg-tint [&::-webkit-details-marker]:hidden">
                {group.name}
                <span
                  aria-hidden="true"
                  className="text-lg font-normal text-brand"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <div
                id={getGroupId(group.name)}
                className={`scroll-mt-32 border-t border-slate-200 p-4 ${
                  group.photo ? "grid gap-6 md:grid-cols-[1fr_1.6fr]" : ""
                }`}
              >
                {group.photo && (
                  <div className="relative aspect-[3/2] overflow-hidden bg-tint">
                    <Image
                      src={group.photo.src}
                      alt={group.photo.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 430px"
                      className="object-cover"
                      style={{ objectPosition: group.photo.position }}
                    />
                  </div>
                )}
                <ul
                  className={`grid content-start gap-x-6 ${
                    compact
                      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                      : group.photo
                        ? "sm:grid-cols-2"
                        : "sm:grid-cols-2 lg:grid-cols-3"
                  }`}
                >
                  {group.items.map((item) => (
                    <li key={item}>
                      <a
                        href={getWhatsAppUrl(
                          getCatalogueEnquiry(enquiry, group.name, item),
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="flex min-h-11 items-center text-brand-dark underline underline-offset-4"
                      >
                        <span className="sr-only">
                          Ask on WhatsApp about {group.name}{" "}
                        </span>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      ) : (
        <div className="mt-4 border border-slate-300 p-6 sm:p-8">
          <p className="text-lg font-semibold text-slate-950">
            Not in this list
          </p>
          <p className="mt-2 max-w-xl text-slate-700">
            We source more than we list. Tell us what you need.
          </p>
          <QuoteButton product={query} className="btn-primary mt-5" />
        </div>
      )}
    </>
  );
}
