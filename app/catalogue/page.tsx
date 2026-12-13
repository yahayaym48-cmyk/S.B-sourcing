"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, Search } from "lucide-react";
import CataloguePhoto from "@/components/CataloguePhoto";
import { useQuote } from "@/components/QuoteProvider";
import { catalogue, type CatalogueGroup } from "@/lib/catalogue";

const normalise = (value: string) => value.toLocaleLowerCase().trim();

export default function CataloguePage() {
  const router = useRouter();
  const openQuote = useQuote();
  const [industrySlug, setIndustrySlug] = useState<string | null>(null);
  const [groupId, setGroupId] = useState("");
  const [query, setQuery] = useState("");
  const [brandRegion, setBrandRegion] = useState("All makes");
  const [brandSearch, setBrandSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("category");
    const initialIndustry = catalogue.find((item) => item.slug === slug);
    if (initialIndustry) {
      setIndustrySlug(initialIndustry.slug);
      setGroupId(initialIndustry.groups[0].id);
    }
  }, []);

  const activeIndustry = catalogue.find((item) => item.slug === industrySlug);
  const activeGroup = activeIndustry?.groups.find((group) => group.id === groupId);
  const searchResults = useMemo(() => {
    const searchTerm = normalise(query);
    if (!searchTerm) return [];
    const searchTokens = searchTerm.split(/\s+/);

    return catalogue
      .filter((industry) => !industrySlug || industry.slug === industrySlug)
      .flatMap((industry) =>
        industry.groups.flatMap((group) => {
          const brands = group.brands?.flatMap((set) => set.names) ?? [];
          const otherGroupTerms = group.brands
            ? industry.groups
                .filter((item) => item.id !== group.id)
                .flatMap((item) => [item.title, ...item.products])
                .join(" ")
            : "";
          const searchable = normalise(
            `${group.title} ${group.description} ${group.products.join(" ")} ${brands.join(" ")} ${otherGroupTerms}`,
          );
          if (!searchTokens.every((token) => searchable.includes(token))) return [];

          const groupText = normalise(`${group.title} ${group.description}`);
          const groupMatches = searchTokens.every((token) => groupText.includes(token));
          const products = group.products.filter((product) =>
            groupMatches ||
            searchTokens.every((token) =>
              normalise(`${product} ${group.title} ${group.description}`).includes(token),
            ),
          );
          const matchingBrands = brands.filter((brand) =>
            searchTokens.some((token) => normalise(brand).includes(token)),
          );

          return [{ industry, group, products, brands: matchingBrands }];
        }),
      );
  }, [industrySlug, query]);

  const selectIndustry = (slug: string | null) => {
    const nextIndustry = catalogue.find((item) => item.slug === slug);
    setIndustrySlug(slug);
    setGroupId(nextIndustry?.groups[0].id ?? "");
    setSelectedBrand("");
    setBrandRegion("All makes");
    setBrandSearch("");
    setQuery("");
    router.replace(slug ? `/catalogue?category=${slug}` : "/catalogue", { scroll: false });
  };

  const selectGroup = (industrySlugValue: string, group: CatalogueGroup) => {
    if (industrySlug !== industrySlugValue) {
      const nextIndustry = catalogue.find((item) => item.slug === industrySlugValue);
      if (nextIndustry) selectIndustry(nextIndustry.slug);
    }
    setGroupId(group.id);
    setSelectedBrand("");
    setBrandRegion("All makes");
    setBrandSearch("");
    setQuery("");
  };

  const enquire = (industryName: string, product: string) => {
    openQuote({ product, industry: industryName });
  };

  const openBrand = (brand: string) => {
    setSelectedBrand(brand);
    setQuery("");
    setBrandSearch("");
  };

  const visibleBrands =
    activeGroup?.brands
      ?.filter((set) => brandRegion === "All makes" || set.region === brandRegion)
      .flatMap((set) => set.names)
      .filter((brand) => normalise(brand).includes(normalise(brandSearch))) ?? [];

  return (
    <>
      <section className="bg-[#12201b] px-5 py-14 text-white sm:py-16 lg:px-10">
        <div className="mx-auto max-w-[1380px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8acb69]">
            Product discovery
          </p>
          <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl max-sm:text-[7.5vw]">
                Explore what you need.
                <span className="block">We’ll help source it.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
                Explore sourcing categories across five industries. Every enquiry is matched to your
                requirements; this is not a stock or online checkout catalogue.
              </p>
            </div>
            <label className="relative block w-full md:max-w-[350px]">
              <span className="sr-only">Search products, categories or vehicle brands</span>
              <Search className="absolute left-3.5 top-3.5 text-slate-400" size={15} />
              <input
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedBrand("");
                }}
                placeholder="Search products, categories or makes"
                className="h-11 w-full rounded-sm border border-white/25 bg-white px-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:border-[#8acb69] focus:ring-2 focus:ring-[#8acb69]/30"
              />
            </label>
          </div>
          <div className="mt-8 flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => selectIndustry(null)}
              className={`min-h-11 shrink-0 border px-3.5 text-xs font-semibold transition-colors ${
                industrySlug === null
                  ? "border-white bg-white text-[#12201b]"
                  : "border-white/30 text-white hover:bg-white/10"
              }`}
            >
              All industries
            </button>
            {catalogue.map((industry) => (
              <button
                key={industry.slug}
                onClick={() => selectIndustry(industry.slug)}
                className={`min-h-11 shrink-0 border px-3.5 text-xs font-semibold transition-colors ${
                  industrySlug === industry.slug
                    ? "border-white bg-white text-[#12201b]"
                    : "border-white/30 text-white hover:bg-white/10"
                }`}
              >
                {industry.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1380px] px-5 py-10 lg:px-10 lg:py-14">
        {query.trim() ? (
          <SearchResults
            results={searchResults}
            query={query}
            onSelectBrand={(slug, group, brand) => {
              selectIndustry(slug);
              setGroupId(group.id);
              openBrand(brand);
            }}
            onSelectGroup={(slug, group) => {
              selectIndustry(slug);
              setGroupId(group.id);
            }}
            onEnquire={enquire}
          />
        ) : !activeIndustry ? (
          <div>
            <div className="flex items-end justify-between gap-4 border-b border-slate-300 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-green-800">
                  Browse by industry
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  Find a sourcing category
                </h2>
              </div>
              <span className="hidden text-xs text-slate-500 sm:block">Five industries</span>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {catalogue.map((industry, index) => (
                <button
                  key={industry.slug}
                  onClick={() => selectIndustry(industry.slug)}
                  className="group grid min-h-[178px] grid-cols-[116px_1fr] border border-slate-200 text-left transition-colors hover:border-green-800 hover:bg-[#f7faf8] sm:grid-cols-[145px_1fr]"
                >
                  <CataloguePhoto
                    src={industry.image}
                    alt={industry.name}
                    className="h-full min-h-[178px] w-full object-cover"
                  />
                  <span className="flex flex-col justify-between p-4 sm:p-5">
                    <span>
                      <span className="text-[10px] font-semibold tracking-[0.14em] text-green-800">
                        0{index + 1}
                      </span>
                      <span className="mt-2 block text-sm font-bold text-slate-950 sm:text-base">
                        {industry.name}
                      </span>
                      <span className="mt-2 block text-xs leading-5 text-slate-600">
                        {industry.description}
                      </span>
                    </span>
                    <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-bold tracking-wide text-green-800">
                      EXPLORE CATEGORIES <ArrowRight size={13} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <button onClick={() => selectIndustry(null)} className="hover:text-green-800">
                Catalogue
              </button>
              <ChevronRight size={13} />
              <span className="font-semibold text-slate-800">{activeIndustry.name}</span>
              {activeGroup && (
                <>
                  <ChevronRight size={13} />
                  <span>{activeGroup.title}</span>
                </>
              )}
            </div>
            <div className="mt-5 grid items-center gap-7 border-b border-slate-300 pb-7 md:grid-cols-[1fr_0.8fr]">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-green-800">
                  {activeIndustry.groups.length} sourcing categories
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  {activeIndustry.name}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                  {activeIndustry.description}
                </p>
              </div>
              <CataloguePhoto
                src={activeIndustry.image}
                alt={activeIndustry.name}
                className="h-40 w-full object-cover md:h-36"
              />
            </div>

            <div className="mt-7 grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-[230px_minmax(0,1fr)]">
              <aside className="min-w-0">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Categories
                </p>
                <nav
                  aria-label={`${activeIndustry.name} categories`}
                  className="flex w-full min-w-0 gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible"
                >
                  {activeIndustry.groups.map((group, index) => (
                    <button
                      key={group.id}
                      onClick={() => selectGroup(activeIndustry.slug, group)}
                      className={`flex min-h-11 shrink-0 items-center justify-between gap-3 border px-3 text-left text-xs font-semibold transition-colors lg:w-full ${
                        groupId === group.id
                          ? "border-green-800 bg-[#edf4ef] text-green-900"
                          : "border-slate-200 text-slate-700 hover:border-slate-400"
                      }`}
                    >
                      <span>{group.title}</span>
                      <span className="text-[10px] text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </button>
                  ))}
                </nav>
              </aside>

              {activeGroup && (
                <div className="min-w-0">
                  <div className="grid gap-5 border-b border-slate-200 pb-6 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-center">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-green-800">
                        {activeIndustry.name}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-950">
                        {activeGroup.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">
                        {activeGroup.description}
                      </p>
                    </div>
                    <CataloguePhoto
                      src={activeGroup.image}
                      alt={activeGroup.title}
                      className="h-36 w-full object-cover"
                    />
                  </div>

                  {activeGroup.brands ? (
                    <div className="pt-6">
                      <p className="text-sm font-bold text-slate-950">Explore vehicle makes</p>
                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Brand names are shown for discovery only. No current stock, price or availability is implied.
                      </p>
                      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex gap-2 overflow-x-auto">
                          {["All makes", "Chinese manufacturers", "International manufacturers"].map((region) => (
                            <button
                              key={region}
                              onClick={() => setBrandRegion(region)}
                              className={`min-h-11 shrink-0 border px-3 text-[11px] font-semibold transition-colors ${
                                brandRegion === region
                                  ? "border-[#12201b] bg-[#12201b] text-white"
                                  : "border-slate-300 text-slate-700 hover:border-slate-600"
                              }`}
                            >
                              {region}
                            </button>
                          ))}
                        </div>
                        <label className="relative block sm:w-56">
                          <span className="sr-only">Filter vehicle makes</span>
                          <Search className="absolute left-3 top-3 text-slate-400" size={15} />
                          <input
                            value={brandSearch}
                            onChange={(event) => setBrandSearch(event.target.value)}
                            placeholder="Filter makes"
                            className="h-10 w-full border border-slate-300 pl-9 pr-3 text-xs outline-none focus:border-green-700"
                          />
                        </label>
                      </div>
                      {activeGroup.brands.map((set) => {
                        const names = visibleBrands.filter((brand) => set.names.includes(brand));
                        if (!names.length) return null;
                        return (
                          <div key={set.region} className="mt-6">
                            <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                              {set.region}
                            </h4>
                            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                              {names.map((brand) => (
                                <button
                                  key={brand}
                                  onClick={() => openBrand(brand)}
                                  className={`flex min-h-12 items-center justify-between border px-3 text-left text-xs font-semibold transition-colors ${
                                    selectedBrand === brand
                                      ? "border-green-800 bg-[#edf4ef] text-green-900"
                                      : "border-slate-200 text-slate-800 hover:border-green-700"
                                  }`}
                                >
                                  {brand}
                                  <ArrowRight size={14} className="shrink-0 text-green-800" />
                                </button>
                              ))}
                            </div>
                          </div>
                        );
                      })}
                      {selectedBrand && (
                        <div className="mt-6 flex flex-col gap-4 border-l-2 border-green-700 bg-[#f5f8f6] p-4 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="text-sm font-bold text-slate-950">{selectedBrand} sourcing enquiry</p>
                            <p className="mt-1 text-xs leading-5 text-slate-600">
                              Tell us which vehicle type you are exploring. Requirements and availability are confirmed per enquiry.
                            </p>
                          </div>
                          <button
                            onClick={() => enquire(activeIndustry.name, `${selectedBrand} vehicle`)}
                            className="min-h-11 shrink-0 border border-green-800 px-4 text-[10px] font-bold tracking-wide text-green-900 transition-colors hover:bg-green-800 hover:text-white"
                          >
                            ENQUIRE ABOUT {selectedBrand.toUpperCase()}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="pt-6">
                      <div className="flex items-center justify-between gap-4">
                        <h4 className="text-sm font-bold text-slate-950">Product categories</h4>
                        <span className="text-[11px] text-slate-500">{activeGroup.products.length} categories</span>
                      </div>
                      <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                        {activeGroup.products.map((product) => (
                          <button
                            key={product}
                            onClick={() => enquire(activeIndustry.name, product)}
                            className="group flex min-h-12 items-center justify-between gap-3 border border-slate-200 px-3.5 py-2.5 text-left text-xs font-medium text-slate-800 transition-colors hover:border-green-800 hover:bg-[#f5f8f6]"
                          >
                            <span>{product}</span>
                            <ArrowRight size={14} className="shrink-0 text-green-800 transition-transform group-hover:translate-x-0.5" />
                          </button>
                        ))}
                      </div>
                      <p className="mt-5 text-[11px] leading-5 text-slate-500">
                        Product names are sourcing categories, not stock listings. Specifications, supplier options and availability are confirmed for each enquiry.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
            <button
              onClick={() => selectIndustry(null)}
              className="mt-10 inline-flex min-h-11 items-center gap-2 border-b border-slate-300 pr-1 text-xs font-semibold text-slate-700 hover:border-green-700 hover:text-green-900"
            >
              <ArrowLeft size={14} /> Back to all industries
            </button>
          </div>
        )}
      </section>
    </>
  );
}

function SearchResults({
  results,
  query,
  onSelectBrand,
  onSelectGroup,
  onEnquire,
}: {
  results: {
    industry: (typeof catalogue)[number];
    group: CatalogueGroup;
    products: string[];
    brands: string[];
  }[];
  query: string;
  onSelectBrand: (slug: string, group: CatalogueGroup, brand: string) => void;
  onSelectGroup: (slug: string, group: CatalogueGroup) => void;
  onEnquire: (industryName: string, product: string) => void;
}) {
  return (
    <div>
      <div className="flex items-end justify-between gap-4 border-b border-slate-300 pb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-green-800">
            Catalogue search
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">
            Results for “{query.trim()}”
          </h2>
        </div>
        <span className="text-xs text-slate-500">{results.length} categories</span>
      </div>
      {results.length ? (
        <div className="mt-5 divide-y divide-slate-200">
          {results.map(({ industry, group, products, brands }) => (
            <article key={`${industry.slug}-${group.id}`} className="grid gap-4 py-5 sm:grid-cols-[190px_1fr]">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-green-800">
                  {industry.name}
                </p>
                <h3 className="mt-1 text-sm font-bold text-slate-950">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {products.map((product) => (
                  <button
                    key={product}
                    onClick={() => onEnquire(industry.name, product)}
                    className="min-h-11 border border-slate-200 px-3 text-xs text-slate-800 hover:border-green-800 hover:bg-[#f5f8f6]"
                  >
                    {product} <span className="ml-1 text-green-800">→</span>
                  </button>
                ))}
                {brands.map((brand) => (
                  <button
                    key={brand}
                    onClick={() => onSelectBrand(industry.slug, group, brand)}
                    className="min-h-11 border border-slate-200 px-3 text-xs text-slate-800 hover:border-green-800 hover:bg-[#f5f8f6]"
                  >
                    {brand} <span className="ml-1 text-green-800">→</span>
                  </button>
                ))}
                {!products.length && !brands.length && (
                  <button
                    onClick={() => onSelectGroup(industry.slug, group)}
                    className="min-h-11 border border-green-800 px-3 text-xs font-semibold text-green-900 hover:bg-[#f5f8f6]"
                  >
                    Browse category <span className="ml-1">→</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="py-12 text-sm text-slate-600">
          No matching categories found. Try a product type, industry or vehicle make.
        </p>
      )}
    </div>
  );
}
