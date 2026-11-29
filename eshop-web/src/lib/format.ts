const czk = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 0 });

/** 14990 → „14 990 Kč“ (s nezlomitelnými mezerami) */
export function formatCZK(value: number) {
  return `${czk.format(value).replace(/\s/g, " ")} Kč`;
}

export function formatNumber(value: number) {
  return czk.format(value).replace(/\s/g, " ");
}
