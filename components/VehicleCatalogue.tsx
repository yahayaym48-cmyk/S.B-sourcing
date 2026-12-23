"use client";

import { useState } from "react";
import { otherVehicleBrands, searchVehicles } from "@/lib/vehicles";
import { getVehicleEnquiry, getWhatsAppUrl } from "@/lib/whatsapp";
import QuoteButton from "./QuoteButton";

/** Few enough results to show their models without another tap. */
const OPEN_UP_TO = 3;

export default function VehicleCatalogue() {
  const [search, setSearch] = useState("");
  const query = search.trim();
  const brands = searchVehicles(query);
  const isOpen = query !== "" && brands.length <= OPEN_UP_TO;

  return (
    <>
      <label className="mt-6 block max-w-xl">
        <span className="mb-1.5 block text-sm font-medium text-slate-800">
          Search brand or model
        </span>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="For example, Honda or CR-V"
          className="field"
        />
      </label>
      <p role="status" className="mt-4 text-sm text-slate-700">
        {brands.length} {brands.length === 1 ? "brand" : "brands"}
      </p>

      {brands.length > 0 ? (
        <div className="mt-4 grid grid-flow-dense grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {brands.map((brand) => (
            <details
              // A new search starts from its own open or closed state.
              key={`${brand.name} ${query}`}
              open={isOpen}
              className="group border border-slate-300 bg-white open:col-span-full open:border-brand"
            >
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 font-semibold text-slate-950 hover:bg-tint hover:text-brand-dark group-open:bg-tint [&::-webkit-details-marker]:hidden">
                {brand.name}
                <span
                  aria-hidden="true"
                  className="text-lg font-normal text-brand"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <ul className="grid grid-cols-2 gap-x-6 border-t border-slate-200 px-4 py-2 sm:grid-cols-3 lg:grid-cols-5">
                {brand.models.map((model) => (
                  <li key={model}>
                    <a
                      href={getWhatsAppUrl(
                        getVehicleEnquiry(`${brand.name} ${model}`),
                      )}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-11 items-center text-brand-dark underline underline-offset-4"
                    >
                      <span className="sr-only">
                        Ask on WhatsApp about {brand.name}{" "}
                      </span>
                      {model}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      ) : (
        <div className="mt-4 border border-slate-300 p-6 sm:p-8">
          <p className="text-lg font-semibold text-slate-950">
            Not in this list
          </p>
          <p className="mt-2 max-w-xl text-slate-700">
            We source other brands and models too. Tell us which one you need.
          </p>
          <QuoteButton product={query} className="btn-primary mt-5" />
        </div>
      )}
      <p className="mt-6 max-w-3xl leading-7 text-slate-700">
        Also on request: {otherVehicleBrands.join(", ")}.
      </p>
    </>
  );
}
