import { memo, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Heart, ShoppingBag } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import { useShop } from "../context/ShopContext";
import type { MenuItem } from "../data/types";
import { ProgressiveImage } from "./ProgressiveImage";

interface MenuItemCardProps {
  readonly menuItem: MenuItem;
  readonly onViewDetails: (slug: string) => void;
}

function MenuItemCardComponent({ menuItem, onViewDetails }: Readonly<MenuItemCardProps>) {
  const { addToOrder, saveItem, removeSavedItem, isSaved } = useShop();
  const saved = isSaved(menuItem.id);
  const hoverImage = menuItem.hoverImage && menuItem.hoverImage !== menuItem.image ? menuItem.hoverImage : null;
  const [added, setAdded] = useState(false);
  const addedTimeoutRef = useRef<number>();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => () => window.clearTimeout(addedTimeoutRef.current), []);

  const addItem = () => {
    addToOrder(menuItem);
    setAdded(true);
    toast.success("Added to order", { description: menuItem.name });
    window.clearTimeout(addedTimeoutRef.current);
    addedTimeoutRef.current = window.setTimeout(() => setAdded(false), 1600);
  };

  const toggleSaved = () => {
    if (saved) {
      removeSavedItem(menuItem.id);
      toast("Removed from wishlist", {
        description: menuItem.name,
        action: {
          label: "Undo",
          onClick: () => saveItem(menuItem),
        },
      });
      return;
    }

    saveItem(menuItem);
    toast.success("Item saved", { description: menuItem.name });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className="product-card group border border-[#C58B42]/35 bg-[#12100E] text-[#F7EFE4] shadow-[0_0_0_rgba(18,16,14,0)] transition-colors duration-300 hover:border-[#D7A45E]/80 hover:shadow-[0_22px_50px_rgba(18,16,14,0.18)]"
    >
      <div className="product-card__media relative aspect-4/5 overflow-hidden bg-[#1B1814]">
        <button
          onClick={() => onViewDetails(menuItem.slug)}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
          aria-label={`View ${menuItem.name}`}
        />
        <ProgressiveImage
          src={menuItem.image}
          alt={menuItem.alt}
          wrapperClassName="absolute inset-0"
          imageClassName={`transition-all duration-700 group-hover:scale-105 ${hoverImage ? "group-hover:opacity-0" : ""}`}
          loading="lazy"
          decoding="async"
        />
        {hoverImage ? (
          <ProgressiveImage
            src={hoverImage}
            alt={`${menuItem.name} alternate view`}
            wrapperClassName="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            imageClassName="transition-all duration-700 group-hover:scale-105"
            shimmerClassName="opacity-0"
            loading="lazy"
            decoding="async"
          />
        ) : null}
        <div
          className="absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#12100E]/90 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          aria-hidden="true"
        />

        <span className="absolute left-2 top-2 z-20 bg-[#C58B42] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#12100E] shadow-[0_8px_24px_rgba(18,16,14,0.18)]">
          {menuItem.badge}
        </span>
        <button
          onClick={toggleSaved}
          className="absolute right-2 top-2 z-20 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#F7EFE4]/25 bg-[#12100E]/80 text-[#F7EFE4] backdrop-blur-sm transition-colors hover:border-[#C58B42] hover:text-[#C58B42] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
          aria-label={saved ? `Remove ${menuItem.name} from saved items` : `Save ${menuItem.name}`}
        >
          <Heart size={17} className={saved ? "fill-[#C58B42] text-[#C58B42]" : ""} aria-hidden="true" />
        </button>
      </div>

      <div className="product-card__body p-4">
        <button
          onClick={() => onViewDetails(menuItem.slug)}
          className="w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-4"
        >
          <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-[#C58B42]">
            {menuItem.category}
          </p>
          <h3 className="product-card__title min-h-12 text-lg leading-tight text-[#F7EFE4]">
            {menuItem.name}
          </h3>
        </button>
        <div className="product-card__footer mt-4 grid items-center gap-3 border-t border-[#C58B42]/30 pt-3">
          <button
            onClick={() => onViewDetails(menuItem.slug)}
            className="min-w-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-4"
          >
            <span className="block text-lg text-[#D7A45E] font-display">
              {menuItem.formattedPrice}
            </span>
            <span className="mt-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#C8B9A7] transition-colors group-hover:text-[#D7A45E]">
              View Item <ArrowRight size={13} aria-hidden="true" />
            </span>
          </button>
          <motion.button
            type="button"
            whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
            onClick={addItem}
            aria-label={`Add ${menuItem.name} to order`}
            className={`product-card__add flex h-11 cursor-pointer items-center justify-center gap-1.5 border px-3 text-[10px] uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-[#D7A45E] ${
              added
                ? "border-[#D7A45E] bg-[#D7A45E] text-[#12100E]"
                : "border-[#C58B42]/55 text-[#F7EFE4] hover:bg-[#C58B42] hover:text-[#12100E]"
            }`}
          >
            {added ? (
              <>
                <Check size={14} aria-hidden="true" /> Added
              </>
            ) : (
              <>
                <ShoppingBag size={14} aria-hidden="true" /> Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export const MenuItemCard = memo(MenuItemCardComponent);
