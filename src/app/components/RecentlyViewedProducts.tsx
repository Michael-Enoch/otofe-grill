import { useEffect, useState } from "react";
import { History } from "lucide-react";
import { useNavigate } from "react-router";
import type { MenuItem } from "../data/types";
import { readRecentlyViewedProducts } from "../lib/recentlyViewed";
import { MenuItemCard } from "./ProductCard";
import { ProductGrid } from "./ProductGrid";

interface RecentlyViewedProductsProps {
  readonly excludeId?: number;
}

export function RecentlyViewedProducts({ excludeId }: RecentlyViewedProductsProps) {
  const navigate = useNavigate();
  const [items, setItems] = useState<MenuItem[]>([]);

  useEffect(() => {
    setItems(readRecentlyViewedProducts(excludeId));
  }, [excludeId]);

  if (!items.length) return null;

  return (
    <section className="bg-[#F7EFE4] py-16 md:py-20" aria-labelledby="recently-viewed-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#9C6D35]">
              <History size={14} aria-hidden="true" /> Recently viewed
            </p>
            <h2 id="recently-viewed-heading" className="text-3xl md:text-4xl">
              Pick Up Where You Left Off
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate("/menu")}
            className="min-h-11 cursor-pointer border border-[#15120F] px-5 text-[10px] uppercase tracking-[0.14em] transition-colors hover:bg-[#15120F] hover:text-[#F7EFE4] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
          >
            View full menu
          </button>
        </div>
        <ProductGrid>
          {items.slice(0, 4).map((item) => (
            <MenuItemCard
              key={item.id}
              menuItem={item}
              onViewDetails={(slug) => navigate(`/menu-item/${slug}`)}
            />
          ))}
        </ProductGrid>
      </div>
    </section>
  );
}
