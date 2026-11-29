import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

export const buttonStyles = {
  primary: `${base} bg-accent text-white hover:bg-accent-hover shadow-[0_1px_0_rgb(255_255_255/0.2)_inset,0_8px_24px_-8px_rgb(0_98_209/0.6)]`,
  secondary: `${base} border border-line bg-card text-fg hover:border-fg/20 hover:bg-bg-alt`,
  ghost: `${base} text-accent-ink hover:underline underline-offset-4`,
  sizes: {
    md: "h-11 px-5 text-[15px]",
    lg: "h-12 px-7 text-base sm:h-14 sm:px-8 sm:text-[17px]",
  },
};

type Variant = "primary" | "secondary" | "ghost";

export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: "md" | "lg" }) {
  return <Link className={`${buttonStyles[variant]} ${variant !== "ghost" ? buttonStyles.sizes[size] : ""} ${className}`} {...props} />;
}
