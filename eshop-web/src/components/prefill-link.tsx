"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useInquiry, type InquiryPrefill } from "./inquiry-context";

/** Odkaz na formulář, který zároveň předvyplní vybrané hodnoty */
export function PrefillLink({
  prefill,
  onClick,
  href = "/#poptavka",
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { prefill: InquiryPrefill; href?: string }) {
  const { setPrefill } = useInquiry();
  return (
    <Link
      href={href}
      onClick={(e) => {
        setPrefill(prefill);
        onClick?.(e);
      }}
      {...props}
    />
  );
}
