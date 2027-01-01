"use client";

import { createContext, useContext, useRef, useState } from "react";
import type { QuoteRequest } from "@/lib/whatsapp";
import QuoteForm from "./QuoteForm";

type Preset = { product?: string; category?: string };

const QuoteContext = createContext<(preset?: Preset) => void>(() => {});
export const useQuote = () => useContext(QuoteContext);

const emptyRequest: QuoteRequest = {
  product: "",
  category: "",
  quantity: "",
  destination: "",
  name: "",
  company: "",
};

export default function QuoteProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Kept here so that closing the form does not lose what was typed.
  const [request, setRequest] = useState(emptyRequest);

  function openQuote(preset?: Preset) {
    setRequest((current) => ({
      ...current,
      category: preset?.category || current.category,
      // A named product wins, so a request never names an earlier one.
      product: preset?.product || current.product,
    }));
    dialogRef.current?.showModal();
  }

  return (
    <QuoteContext.Provider value={openQuote}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="quote-title"
        className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-xl overflow-y-auto bg-white p-0 text-slate-900 backdrop:bg-slate-950/65"
      >
        <QuoteForm
          request={request}
          onChange={setRequest}
          onClose={() => dialogRef.current?.close()}
        />
      </dialog>
    </QuoteContext.Provider>
  );
}
