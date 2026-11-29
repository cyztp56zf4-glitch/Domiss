"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { InquiryInput } from "@/lib/inquiry";

export type InquiryPrefill = Partial<Pick<InquiryInput, "package" | "industry" | "budget" | "message">>;

type Ctx = {
  prefill: InquiryPrefill & { nonce: number };
  setPrefill: (p: InquiryPrefill) => void;
};

const InquiryContext = createContext<Ctx | null>(null);

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [prefill, setState] = useState<Ctx["prefill"]>({ nonce: 0 });
  const setPrefill = useCallback((p: InquiryPrefill) => setState((s) => ({ ...p, nonce: s.nonce + 1 })), []);
  const value = useMemo(() => ({ prefill, setPrefill }), [prefill, setPrefill]);
  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry() {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry musí být uvnitř InquiryProvider");
  return ctx;
}
