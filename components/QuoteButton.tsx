"use client";

import { useQuote } from "./QuoteProvider";

export default function QuoteButton({
  product,
  industry,
  children = "Request a quote",
  className = "",
}: {
  product?: string;
  industry?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  const openQuote = useQuote();

  return (
    <button
      type="button"
      onClick={() => openQuote({ product, industry })}
      className={className}
    >
      {children}
    </button>
  );
}
