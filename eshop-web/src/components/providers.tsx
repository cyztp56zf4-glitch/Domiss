"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { InquiryProvider } from "./inquiry-context";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <InquiryProvider>{children}</InquiryProvider>
    </MotionConfig>
  );
}
