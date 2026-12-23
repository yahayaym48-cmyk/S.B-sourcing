"use client";

import { useQuote } from "./QuoteProvider";

export default function QuoteButton({
  product,
  category,
  children = "Request a quote",
  className = "btn-primary",
}: {
  product?: string;
  category?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const openQuote = useQuote();

  return (
    <button
      type="button"
      onClick={() => openQuote({ product, category })}
      className={className}
    >
      {children}
    </button>
  );
}
