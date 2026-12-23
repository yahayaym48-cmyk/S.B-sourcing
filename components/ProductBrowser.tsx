"use client";

import { useState } from "react";
import {
  filterProducts,
  getFilters,
  getSorts,
  sortProducts,
  type Sort,
} from "@/lib/filters";
import type { Product } from "@/lib/products";
import ProductCard from "./ProductCard";
import QuoteButton from "./QuoteButton";

/** Shorter lists are quicker to read than to filter. */
const MINIMUM_FOR_CONTROLS = 4;

export default function ProductBrowser({ products }: { products: Product[] }) {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [sort, setSort] = useState<Sort>("default");

  const results = sortProducts(
    filterProducts(products, search, selected),
    sort,
  );
  const isFiltered =
    search.trim() !== "" || Object.values(selected).some(Boolean);

  function clear() {
    setSearch("");
    setSelected({});
  }

  return (
    <>
      {products.length >= MINIMUM_FOR_CONTROLS && (
        <div className="mt-6">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <label className="col-span-2 block">
              <span className="mb-1.5 block text-sm font-medium text-slate-800">
                Search
              </span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Name, make or reference"
                className="field"
              />
            </label>
            {getFilters(products).map(({ key, label, options }) => (
              <label key={key} className="block">
                <span className="mb-1.5 block text-sm font-medium text-slate-800">
                  {label}
                </span>
                <select
                  value={selected[key] ?? ""}
                  onChange={(event) =>
                    setSelected({ ...selected, [key]: event.target.value })
                  }
                  className="field"
                >
                  <option value="">Any</option>
                  {options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-800">
                Sort by
              </span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as Sort)}
                className="field"
              >
                {getSorts(products).map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-4 flex min-h-11 items-center gap-4 text-sm text-slate-700">
            <p role="status">
              {results.length} {results.length === 1 ? "product" : "products"}
            </p>
            {isFiltered && (
              <button
                type="button"
                onClick={clear}
                className="min-h-11 cursor-pointer font-semibold text-brand-dark underline underline-offset-4"
              >
                Clear search and filters
              </button>
            )}
          </div>
        </div>
      )}

      {results.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-4 border border-slate-300 p-6 sm:p-8">
          <p className="text-lg font-semibold text-slate-950">
            No listed product matches
          </p>
          <p className="mt-2 max-w-xl text-slate-700">
            We source more than we list. Tell us what you need and we will look
            for it.
          </p>
          <QuoteButton product={search.trim()} className="btn-primary mt-5" />
        </div>
      )}
    </>
  );
}
