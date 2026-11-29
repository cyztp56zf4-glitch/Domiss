import { Boxes, Coffee, Cpu, GraduationCap, Mountain, Shirt, Sofa, Sparkles, type LucideProps } from "lucide-react";
import type { IndustryIconKey } from "@/data/industries";

const icons = {
  shirt: Shirt,
  cpu: Cpu,
  sparkles: Sparkles,
  coffee: Coffee,
  sofa: Sofa,
  mountain: Mountain,
  graduation: GraduationCap,
  boxes: Boxes,
} satisfies Record<IndustryIconKey, unknown>;

export function IndustryIcon({ name, ...props }: { name: IndustryIconKey } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" {...props} />;
}
