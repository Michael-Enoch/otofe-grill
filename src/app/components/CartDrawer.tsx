import { useEffect, useState } from "react";
import { Heart, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router";
import { formatPrice, WA } from "../config";
import { useShop } from "../context/ShopContext";
import { handleImageError, imageUrl } from "../lib/images";
import { ContactAction } from "./ContactAction";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  defaultTab?: "cart" | "wishlist";
}

export function CartDrawer({ open, onClose, defaultTab = "cart" }: CartDrawerProps) {
  const navigate = useNavigate();
  const {
    orderTray,
    savedItems,
    removeFromOrder,
    updateQuantity,
    clearOrder,
    orderTotal,
    toggleSavedItem,
  } = useShop();
  const [activeTab, setActiveTab] = useState<"cart" | "wishlist">(defaultTab);

  useEffect(() => {
    if (open) setActiveTab(defaultTab);
  }, [open, defaultTab]);

  const whatsappLines = orderTray
    .map(({ menuItem, quantity }) => `• ${menuItem.name} × ${quantity} — ${formatPrice(menuItem.price * quantity)}`)
    .join("\n");

  const viewItem = (slug: string) => {
    navigate(`/menu-item/${slug}`);
    onClose();
  };

  const browseMenu = () => {
    navigate("/menu");
    onClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#12100E]/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeTab === "cart" ? "Order tray" : "Saved items"}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col bg-[#F7EFE4] shadow-2xl"
          >
            <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3 sm:px-5">
              <div className="flex gap-1" role="tablist" aria-label="Order tray tabs">
                <button
                  role="tab"
                  aria-selected={activeTab === "cart"}
                  onClick={() => setActiveTab("cart")}
                  className={`min-h-10 cursor-pointer px-3 text-[10px] uppercase tracking-[0.14em] ${activeTab === "cart" ? "bg-[#12100E] text-[#F7EFE4]" : "text-muted-foreground"}`}
                >
                  Order Tray ({orderTray.reduce((sum, item) => sum + item.quantity, 0)})
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === "wishlist"}
                  onClick={() => setActiveTab("wishlist")}
                  className={`min-h-10 cursor-pointer px-3 text-[10px] uppercase tracking-[0.14em] ${activeTab === "wishlist" ? "bg-[#12100E] text-[#F7EFE4]" : "text-muted-foreground"}`}
                >
                  Saved ({savedItems.length})
                </button>
              </div>
              <button onClick={onClose} aria-label="Close drawer" className="flex h-11 w-11 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground">
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto" role="tabpanel">
              {activeTab === "cart" ? (
                orderTray.length ? (
                  <div className="divide-y divide-border">
                    {orderTray.map(({ menuItem, quantity }) => (
                      <div key={menuItem.id} className="flex gap-3 p-4">
                        <button onClick={() => viewItem(menuItem.slug)} className="h-24 w-20 shrink-0 cursor-pointer overflow-hidden bg-[#12100E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42]" aria-label={`View ${menuItem.name}`}>
                          <img src={imageUrl(menuItem.image)} alt={menuItem.alt} className="h-full w-full object-cover" loading="lazy" onError={handleImageError} />
                        </button>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[#9C6D35]">{menuItem.category}</p>
                          <p className="line-clamp-2 text-base leading-tight" style={{ fontFamily: "var(--font-display)" }}>{menuItem.name}</p>
                          <p className="mt-1 text-sm">{formatPrice(menuItem.price * quantity)}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button onClick={() => updateQuantity(menuItem.id, -1)} aria-label={`Decrease ${menuItem.name} quantity`} className="flex h-9 w-9 cursor-pointer items-center justify-center border border-border hover:border-[#C58B42] disabled:cursor-not-allowed disabled:opacity-40" disabled={quantity <= 1}>
                              <Minus size={13} aria-hidden="true" />
                            </button>
                            <span className="w-6 text-center text-sm" aria-live="polite">{quantity}</span>
                            <button onClick={() => updateQuantity(menuItem.id, 1)} aria-label={`Increase ${menuItem.name} quantity`} className="flex h-9 w-9 cursor-pointer items-center justify-center border border-border hover:border-[#C58B42] disabled:cursor-not-allowed disabled:opacity-40" disabled={quantity >= 99}>
                              <Plus size={13} aria-hidden="true" />
                            </button>
                            <button onClick={() => removeFromOrder(menuItem.id)} aria-label={`Remove ${menuItem.name} from order tray`} className="ml-auto flex h-9 w-9 cursor-pointer items-center justify-center text-muted-foreground hover:text-[#B94E26]">
                              <Trash2 size={16} aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-12 text-center">
                    <ShoppingBag size={50} className="text-[#C58B42]/35" aria-hidden="true" />
                    <p className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>Your order tray is empty</p>
                    <p className="max-w-xs text-sm text-muted-foreground">Explore the menu and add a premium grill experience to your order.</p>
                    <button onClick={browseMenu} className="min-h-12 cursor-pointer bg-[#12100E] px-7 py-3 text-xs uppercase tracking-[0.14em] text-[#F7EFE4] hover:bg-[#C58B42] hover:text-[#12100E]">Browse Menu</button>
                  </div>
                )
              ) : savedItems.length ? (
                <div className="grid grid-cols-2 gap-2 p-4">
                  {savedItems.map((menuItem) => (
                    <div key={menuItem.id} className="group relative">
                      <button onClick={() => viewItem(menuItem.slug)} className="w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42]">
                        <div className="aspect-[4/5] overflow-hidden bg-[#12100E]"><img src={imageUrl(menuItem.image)} alt={menuItem.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" onError={handleImageError} /></div>
                        <p className="mt-2 truncate text-sm" style={{ fontFamily: "var(--font-display)" }}>{menuItem.name}</p>
                        <p className="text-xs text-muted-foreground">{menuItem.formattedPrice}</p>
                      </button>
                      <button onClick={() => toggleSavedItem(menuItem)} aria-label={`Remove ${menuItem.name} from saved items`} className="absolute right-2 top-2 flex h-10 w-10 cursor-pointer items-center justify-center bg-[#12100E]/85 text-[#F7EFE4] hover:text-[#C58B42]">
                        <X size={14} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 px-6 py-12 text-center">
                  <Heart size={50} className="text-[#C58B42]/35" aria-hidden="true" />
                  <p className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>No saved items yet</p>
                  <p className="max-w-xs text-sm text-muted-foreground">Use the heart on any menu item to keep it here.</p>
                </div>
              )}
            </div>

            {activeTab === "cart" && orderTray.length ? (
              <div className="shrink-0 space-y-3 border-t border-border bg-[#EFE1CF] p-5" style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Menu subtotal</span>
                  <span className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>{formatPrice(orderTotal)}</span>
                </div>
                <ContactAction href={WA.cart(whatsappLines, orderTotal)} className="flex min-h-13 w-full items-center justify-center gap-2 bg-[#25D366] px-4 py-4 text-xs uppercase tracking-[0.14em] text-white hover:bg-[#1ebe57]">
                  <MessageCircle size={17} aria-hidden="true" /> Order on WhatsApp
                </ContactAction>
                <p className="text-center text-[11px] text-muted-foreground">Final availability and total are confirmed on WhatsApp.</p>
                <button onClick={clearOrder} className="min-h-10 w-full cursor-pointer text-xs text-muted-foreground hover:text-foreground">Clear order tray</button>
              </div>
            ) : null}
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
