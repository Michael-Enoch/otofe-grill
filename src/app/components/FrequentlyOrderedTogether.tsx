import { ShoppingBag, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import { useShop } from "../context/ShopContext";
import type { MenuItem } from "../data/types";
import { getFrequentlyOrderedTogether } from "../services/productService";
import { MenuItemCard } from "./ProductCard";
import { ProductGrid } from "./ProductGrid";

interface FrequentlyOrderedTogetherProps {
  readonly menuItem: MenuItem;
}

export function FrequentlyOrderedTogether({ menuItem }: FrequentlyOrderedTogetherProps) {
  const navigate = useNavigate();
  const { addToOrder } = useShop();
  const recommendations = getFrequentlyOrderedTogether(menuItem, 3);

  if (!recommendations.length) return null;

  const addBundle = () => {
    recommendations.forEach((item) => addToOrder(item));
    toast.success("Suggested pairings added", {
      description: `${recommendations.length} item${recommendations.length === 1 ? "" : "s"} added to order`,
    });
  };

  return (
    <section className="bg-[#EFE1CF] py-16 md:py-20" aria-labelledby="pairings-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#9C6D35]">
              <Sparkles size={14} aria-hidden="true" /> Frequently ordered together
            </p>
            <h2 id="pairings-heading" className="text-3xl md:text-4xl">
              Round Out the Table
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
              Category-based pairings that work well with {menuItem.name.toLowerCase()}.
            </p>
          </div>
          <button
            type="button"
            onClick={addBundle}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 bg-[#12100E] px-5 text-[10px] uppercase tracking-[0.14em] text-[#F7EFE4] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
          >
            <ShoppingBag size={15} aria-hidden="true" /> Add Pairings
          </button>
        </div>
        <ProductGrid maxColumns={3}>
          {recommendations.map((item) => (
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
