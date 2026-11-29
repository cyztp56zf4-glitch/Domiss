import type { PortfolioItem } from "@/data/portfolio";

/** Mockup ukázkového e-shopu vykreslený čistě v CSS podle barev projektu */
export function ShopPreview({ item }: { item: PortfolioItem }) {
  const { bg, surface, ink, accent, shape, layout } = item.theme;
  const radius = shape === "round" ? "9999px" : shape === "tall" ? "0.6rem" : "0.5rem";
  const productAspect = shape === "tall" ? "3/4" : "1/1";
  const Product = ({ i }: { i: number }) => (
    <div>
      <div className="grid w-full place-items-center rounded-md" style={{ backgroundColor: surface, aspectRatio: productAspect }}>
        <div
          className="h-1/2 w-1/2"
          style={{ backgroundColor: i % 2 ? accent : ink, opacity: i % 2 ? 0.85 : 0.18, borderRadius: radius }}
        />
      </div>
      <div className="mt-1.5 h-1.5 w-3/4 rounded-full" style={{ backgroundColor: ink, opacity: 0.55 }} />
      <div className="mt-1 h-1.5 w-1/3 rounded-full" style={{ backgroundColor: accent }} />
    </div>
  );

  return (
    <div aria-hidden="true" className="relative aspect-[4/3] w-full overflow-hidden" style={{ backgroundColor: bg }}>
      <div className="absolute inset-x-[7%] top-[9%] bottom-0 overflow-hidden rounded-t-xl shadow-[0_20px_50px_-20px_rgb(0_0_0/0.45)] transition-transform duration-700 group-hover:-translate-y-2" style={{ backgroundColor: bg }}>
        <div className="flex h-7 items-center gap-1.5 px-3" style={{ backgroundColor: surface }}>
          <span className="size-2 rounded-full bg-black/15" />
          <span className="size-2 rounded-full bg-black/15" />
          <span className="size-2 rounded-full bg-black/15" />
        </div>
        <div className="flex items-center justify-between px-[6%] py-3">
          <span className="text-[11px] font-bold tracking-[0.16em]" style={{ color: ink }}>
            {item.name.toUpperCase()}
          </span>
          <div className="flex gap-2">
            {[0, 1, 2].map((k) => (
              <span key={k} className="h-1.5 w-6 rounded-full" style={{ backgroundColor: ink, opacity: 0.25 }} />
            ))}
          </div>
        </div>
        <div className="px-[6%]">
          {layout === "hero" && (
            <>
              <div className="flex h-24 items-end rounded-lg p-3 sm:h-28" style={{ background: `linear-gradient(135deg, ${surface}, ${accent}55)` }}>
                <div>
                  <div className="h-2.5 w-28 rounded-full" style={{ backgroundColor: ink }} />
                  <div className="mt-1.5 h-2.5 w-20 rounded-full" style={{ backgroundColor: ink, opacity: 0.5 }} />
                  <div className="mt-2.5 h-4 w-14 rounded-full" style={{ backgroundColor: accent }} />
                </div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {[0, 1, 2].map((i) => (
                  <Product key={i} i={i} />
                ))}
              </div>
            </>
          )}
          {layout === "grid" && (
            <div className="flex gap-3">
              <div className="hidden w-1/5 space-y-1.5 sm:block">
                {[0, 1, 2, 3, 4].map((k) => (
                  <div key={k} className="h-1.5 rounded-full" style={{ backgroundColor: ink, opacity: k === 1 ? 0.8 : 0.2, width: `${60 + ((k * 13) % 40)}%` }} />
                ))}
              </div>
              <div className="grid flex-1 grid-cols-3 gap-2.5">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <Product key={i} i={i} />
                ))}
              </div>
            </div>
          )}
          {layout === "list" && (
            <div className="space-y-2">
              <div className="flex gap-2">
                <div className="h-6 flex-1 rounded-md" style={{ backgroundColor: surface }} />
                <div className="h-6 w-16 rounded-md" style={{ backgroundColor: accent }} />
              </div>
              {[0, 1, 2, 3, 4].map((r) => (
                <div key={r} className="flex items-center gap-3 rounded-md px-2 py-2" style={{ backgroundColor: r % 2 ? "transparent" : surface }}>
                  <div className="size-6 rounded" style={{ backgroundColor: ink, opacity: 0.15 }} />
                  <div className="h-1.5 flex-1 rounded-full" style={{ backgroundColor: ink, opacity: 0.5 }} />
                  <div className="h-1.5 w-10 rounded-full" style={{ backgroundColor: ink, opacity: 0.3 }} />
                  <div className="h-4 w-10 rounded" style={{ backgroundColor: accent }} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
