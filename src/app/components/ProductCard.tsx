import { memo } from "react";
import { ArrowRight, Heart } from "lucide-react";
import { motion } from "motion/react";
import { useShop } from "../context/ShopContext";
import type { MenuItem } from "../data/types";
import { handleImageError, imageUrl } from "../lib/images";

interface MenuItemCardProps {
  menuItem: MenuItem;
  onViewDetails: (slug: string) => void;
}

function MenuItemCardComponent({ menuItem, onViewDetails }: MenuItemCardProps) {
  const { toggleSavedItem, isSaved } = useShop();
  const saved = isSaved(menuItem.id);
  const hoverImage = menuItem.hoverImage && menuItem.hoverImage !== menuItem.image ? menuItem.hoverImage : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4 }}
      className="group border border-[#C58B42]/35 bg-[#12100E] text-[#F7EFE4]"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#1B1814]">
        <button
          onClick={() => onViewDetails(menuItem.slug)}
          className="absolute inset-0 z-10 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-[-2px]"
          aria-label={`View ${menuItem.name}`}
        />
        <img
          src={imageUrl(menuItem.image)}
          alt={menuItem.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${hoverImage ? "group-hover:opacity-0" : ""}`}
          loading="lazy"
          decoding="async"
          onError={handleImageError}
        />
        {hoverImage ? (
          <img
            src={imageUrl(hoverImage)}
            alt={`${menuItem.name} alternate view`}
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
            loading="lazy"
            decoding="async"
            onError={handleImageError}
          />
        ) : null}

        <span className="absolute left-2 top-2 z-20 bg-[#C58B42] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#12100E]">
          {menuItem.badge}
        </span>
        <button
          onClick={() => toggleSavedItem(menuItem)}
          className="absolute right-2 top-2 z-20 flex h-11 w-11 cursor-pointer items-center justify-center border border-[#F7EFE4]/25 bg-[#12100E]/80 text-[#F7EFE4] backdrop-blur-sm transition-colors hover:border-[#C58B42] hover:text-[#C58B42] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42]"
          aria-label={saved ? `Remove ${menuItem.name} from saved items` : `Save ${menuItem.name}`}
        >
          <Heart size={17} className={saved ? "fill-[#C58B42] text-[#C58B42]" : ""} aria-hidden="true" />
        </button>
      </div>

      <button
        onClick={() => onViewDetails(menuItem.slug)}
        className="w-full cursor-pointer p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-[-2px]"
      >
        <p className="mb-1 text-[10px] uppercase tracking-[0.18em] text-[#C58B42]">
          {menuItem.category}
        </p>
        <h3 className="min-h-12 text-lg leading-tight text-[#F7EFE4]">{menuItem.name}</h3>
        <div className="mt-3 flex items-center justify-between border-t border-[#C58B42]/30 pt-3">
          <span className="text-lg text-[#D7A45E]" style={{ fontFamily: "var(--font-display)" }}>
            {menuItem.formattedPrice}
          </span>
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#C8B9A7] transition-colors group-hover:text-[#D7A45E]">
            View Item <ArrowRight size={13} aria-hidden="true" />
          </span>
        </div>
      </button>
    </motion.article>
  );
}

export const MenuItemCard = memo(MenuItemCardComponent);
