"use client";

import { createContext, useContext, useState } from "react";
import QuoteModal from "./QuoteModal";

const QuoteContext = createContext<(preset?: { product?: string; industry?: string }) => void>(() => {});
export const useQuote = () => useContext(QuoteContext);

export default function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [preset, setPreset] = useState<{ product?: string; industry?: string }>();
  const openQuote = (value?: { product?: string; industry?: string }) => { setPreset(value); setOpen(true); };
  return (
    <QuoteContext.Provider value={openQuote}>
      {children}
      {open && (
        <QuoteModal
          open
          onClose={() => setOpen(false)}
          preset={preset}
        />
      )}
    </QuoteContext.Provider>
  );
}
