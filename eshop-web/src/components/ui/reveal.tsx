"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

const anim = (delay: number, y: number) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -12% 0px" },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

type Base = { delay?: number; y?: number };
type RevealProps = (Base & { as?: "div" } & HTMLMotionProps<"div">) | (Base & { as: "li" } & HTMLMotionProps<"li">);

/** Jemné objevení prvku při scrollu */
export function Reveal({ delay = 0, y = 28, as, ...rest }: RevealProps) {
  if (as === "li") return <motion.li {...anim(delay, y)} {...(rest as HTMLMotionProps<"li">)} />;
  return <motion.div {...anim(delay, y)} {...(rest as HTMLMotionProps<"div">)} />;
}
