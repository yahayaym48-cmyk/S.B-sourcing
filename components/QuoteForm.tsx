"use client";

import { useRef, useState } from "react";
import { productCategories } from "@/lib/catalogue";
import {
  getQuoteEnquiry,
  getWhatsAppUrl,
  type QuoteRequest,
} from "@/lib/whatsapp";

export default function QuoteForm({
  request,
  onChange,
  onClose,
}: {
  request: QuoteRequest;
  onChange: (request: QuoteRequest) => void;
  onClose: () => void;
}) {
  const productRef = useRef<HTMLTextAreaElement>(null);
  const [hasError, setHasError] = useState(false);

  const update = (key: keyof QuoteRequest, value: string) =>
    onChange({ ...request, [key]: value });

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!request.product.trim()) {
      setHasError(true);
      productRef.current?.focus();
      return;
    }
    setHasError(false);
    window.open(
      getWhatsAppUrl(getQuoteEnquiry(request)),
      "_blank",
      "noopener,noreferrer",
    );
  }

  const optionalField = (
    key: keyof QuoteRequest,
    label: string,
    autoComplete = "off",
  ) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-800">
        {label}{" "}
        <span className="font-normal text-slate-600">(optional)</span>
      </span>
      <input
        name={key}
        value={request[key]}
        onChange={(event) => update(key, event.target.value)}
        autoComplete={autoComplete}
        className="field"
      />
    </label>
  );

  return (
    <>
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3 sm:px-7">
        <h2 id="quote-title" className="text-xl font-semibold text-slate-950">
          Request a quote
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="-mr-3 min-h-11 cursor-pointer px-3 text-sm font-medium text-slate-700 hover:text-brand-dark"
        >
          Close
        </button>
      </div>
      <form
        onSubmit={submit}
        noValidate
        className="grid gap-4 px-5 py-5 sm:grid-cols-2 sm:px-7 sm:pb-7"
      >
        <div className="sm:col-span-2">
          <label
            htmlFor="quote-product"
            className="mb-1.5 block text-sm font-semibold text-slate-800"
          >
            What do you need?
          </label>
          <textarea
            ref={productRef}
            id="quote-product"
            name="product"
            rows={3}
            required
            autoFocus
            value={request.product}
            onChange={(event) => {
              update("product", event.target.value);
              if (event.target.value.trim()) setHasError(false);
            }}
            aria-invalid={hasError}
            aria-describedby={hasError ? "quote-product-error" : undefined}
            placeholder="Product, model, size or any other details"
            className="field"
          />
          {hasError && (
            <p
              id="quote-product-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-red-700"
            >
              Tell us what you need before you continue.
            </p>
          )}
        </div>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-sm font-semibold text-slate-800">
            Category{" "}
            <span className="font-normal text-slate-600">(optional)</span>
          </span>
          <select
            name="category"
            value={request.category}
            onChange={(event) => update("category", event.target.value)}
            className="field"
          >
            <option value="">Not sure or other</option>
            {productCategories.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        {optionalField("quantity", "Quantity")}
        {optionalField("destination", "Delivery city", "address-level2")}
        {optionalField("name", "Your name", "name")}
        {optionalField("company", "Company", "organization")}
        <button type="submit" className="btn-primary sm:col-span-2">
          Continue to WhatsApp
        </button>
        <p className="text-sm text-slate-600 sm:col-span-2">
          You can review the message in WhatsApp before you send it.
        </p>
      </form>
    </>
  );
}
