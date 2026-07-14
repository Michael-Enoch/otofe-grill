import { useEffect, useRef, useState } from "react";
import { ChevronDown, Heart, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { buildCartMessage, formatPrice, WA } from "../config";
import { useShop, type OrderTrayItem } from "../context/ShopContext";
import type { MenuItem } from "../data/types";
import { useOverlayA11y } from "../hooks/useOverlayA11y";
import { BrandedEmptyState } from "./BrandedEmptyState";
import { ContactAction } from "./ContactAction";
import { ProgressiveImage } from "./ProgressiveImage";

interface CartDrawerProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly defaultTab?: "cart" | "wishlist";
}

const ORDER_NOTE_STORAGE_KEY = "otofe-order-note-v1";

/*
 * A thin, on-brand scrollbar for the item list, the footer's overflow
 * backstop, and the WhatsApp message preview. The default OS/browser
 * scrollbar (thick, flat gray) clashed with the cream/gold palette here.
 * Deliberately kept visible rather than hidden — all three regions can
 * have more content below the fold, and a hidden scrollbar removes the
 * only cue that's true. `scrollbar-width`/`scrollbar-color` cover
 * Firefox; the `[&::-webkit-scrollbar*]` arbitrary variants cover
 * Chrome/Safari/Edge.
 */
const THIN_SCROLLBAR =
  "[scrollbar-width:thin] [scrollbar-color:#C58B42_transparent] " +
  "[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar]:h-1.5 " +
  "[&::-webkit-scrollbar-track]:bg-transparent " +
  "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#C58B42]/50 " +
  "[&::-webkit-scrollbar-thumb:hover]:bg-[#C58B42]/80";

function readOrderNote() {
  try {
    return localStorage.getItem(ORDER_NOTE_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function writeOrderNote(value: string) {
  try {
    if (value.trim()) localStorage.setItem(ORDER_NOTE_STORAGE_KEY, value);
    else localStorage.removeItem(ORDER_NOTE_STORAGE_KEY);
  } catch {
    // Notes are a convenience; ordering must keep working if storage fails.
  }
}

export function CartDrawer({ open, onClose, defaultTab = "cart" }: CartDrawerProps) {
  const navigate = useNavigate();
  const {
    orderTray,
    savedItems,
    removeFromOrder,
    restoreOrderItem,
    updateQuantity,
    clearOrder,
    orderTotal,
    restoreOrderTray,
    saveItem,
    removeSavedItem,
  } = useShop();
  const [activeTab, setActiveTab] = useState<"cart" | "wishlist">(defaultTab);
  const [orderNote, setOrderNote] = useState(readOrderNote);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const cartTabRef = useRef<HTMLButtonElement>(null);
  const wishlistTabRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (open) setActiveTab(defaultTab);
  }, [open, defaultTab]);

  useEffect(() => {
    writeOrderNote(orderNote);
  }, [orderNote]);

  useOverlayA11y(open, onClose, closeButtonRef);

  const orderCount = orderTray.reduce((sum, item) => sum + item.quantity, 0);
  const whatsappLines = orderTray
    .map(
      ({ menuItem, quantity }) =>
        `- ${menuItem.name} x ${quantity} - ${formatPrice(menuItem.price * quantity)}`
    )
    .join("\n");
  const whatsappPreview = buildCartMessage(whatsappLines, orderTotal, orderNote);

  const viewItem = (slug: string) => {
    navigate(`/menu-item/${slug}`);
    onClose();
  };

  const browseMenu = () => {
    navigate("/menu");
    onClose();
  };

  const clearOrderWithUndo = () => {
    const previousOrder = orderTray.map((entry) => ({ ...entry }));
    const previousNote = orderNote;
    clearOrder();
    setOrderNote("");
    toast("Order tray cleared", {
      description: "Your current selections were removed.",
      action: {
        label: "Undo",
        onClick: () => {
          restoreOrderTray(previousOrder);
          setOrderNote(previousNote);
        },
      },
    });
  };

  useEffect(() => {
    cartTabRef.current?.setAttribute("aria-selected", activeTab === "cart" ? "true" : "false");
    wishlistTabRef.current?.setAttribute(
      "aria-selected",
      activeTab === "wishlist" ? "true" : "false"
    );
  }, [activeTab]);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 bg-[#12100E]/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={shouldReduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? undefined : { x: "100%" }}
            transition={shouldReduceMotion ? { duration: 0 } : { type: "tween", duration: 0.28 }}
            drag="x"
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={{ left: 0, right: 0.22 }}
            onDragEnd={(_, info) => {
              if (info.offset.x > 90 || info.velocity.x > 650) onClose();
            }}
            role="dialog"
            aria-modal="true"
            aria-label={activeTab === "cart" ? "Order tray" : "Saved items"}
            /*
             * Width/position are now explicit here rather than relying solely on
             * the external `cart-drawer-panel` class: full-bleed sheet under the
             * sm breakpoint, fixed comfortable-reading-width panel from sm up.
             * `max-w-[90vw]` is a backstop so the fixed width can never exceed
             * the viewport on an unusually narrow "sm" edge case.
             */
            className="cart-drawer-panel fixed inset-y-0 right-0 left-auto z-70 flex w-full touch-pan-y flex-col bg-[#F7EFE4] pt-[env(safe-area-inset-top)] shadow-2xl sm:w-105 sm:max-w-[90vw]"
          >
            <div className="flex shrink-0 justify-center pb-1 pt-2 md:hidden" aria-hidden="true">
              <span className="h-1 w-12 bg-[#D9C4A8]" />
            </div>
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border px-4 py-3 sm:px-5">
              <div className="flex min-w-0 gap-2" role="tablist" aria-label="Order tray tabs">
                <button
                  type="button"
                  role="tab"
                  ref={cartTabRef}
                  onClick={() => setActiveTab("cart")}
                  className={`min-h-11 shrink-0 cursor-pointer px-3 text-[10px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] ${
                    activeTab === "cart" ? "bg-[#12100E] text-[#F7EFE4]" : "text-muted-foreground"
                  }`}
                >
                  Order Tray ({orderCount})
                </button>
                <button
                  type="button"
                  role="tab"
                  ref={wishlistTabRef}
                  onClick={() => setActiveTab("wishlist")}
                  className={`min-h-11 shrink-0 cursor-pointer px-3 text-[10px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] ${
                    activeTab === "wishlist"
                      ? "bg-[#12100E] text-[#F7EFE4]"
                      : "text-muted-foreground"
                  }`}
                >
                  Saved ({savedItems.length})
                </button>
              </div>
              <button
                type="button"
                ref={closeButtonRef}
                onClick={onClose}
                aria-label="Close drawer"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42]"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className={`min-h-0 flex-1 overflow-y-auto ${THIN_SCROLLBAR}`} role="tabpanel">
              {activeTab === "cart" ? (
                <CartPanel
                  orderTray={orderTray}
                  viewItem={viewItem}
                  browseMenu={browseMenu}
                  removeFromOrder={removeFromOrder}
                  restoreOrderItem={restoreOrderItem}
                  updateQuantity={updateQuantity}
                />
              ) : (
                <WishlistPanel
                  savedItems={savedItems}
                  viewItem={viewItem}
                  saveItem={saveItem}
                  removeSavedItem={removeSavedItem}
                  browseMenu={browseMenu}
                />
              )}
            </div>

            <CartDrawerFooter
              activeTab={activeTab}
              orderTrayLength={orderTray.length}
              orderTotal={orderTotal}
              whatsappLines={whatsappLines}
              orderNote={orderNote}
              whatsappPreview={whatsappPreview}
              onOrderNoteChange={setOrderNote}
              clearOrder={clearOrderWithUndo}
            />
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

interface CartDrawerFooterProps {
  readonly activeTab: "cart" | "wishlist";
  readonly orderTrayLength: number;
  readonly orderTotal: number;
  readonly whatsappLines: string;
  readonly orderNote: string;
  readonly whatsappPreview: string;
  readonly onOrderNoteChange: (value: string) => void;
  readonly clearOrder: () => void;
}

function CartDrawerFooter({
  activeTab,
  orderTrayLength,
  orderTotal,
  whatsappLines,
  orderNote,
  whatsappPreview,
  onOrderNoteChange,
  clearOrder,
}: CartDrawerFooterProps) {
  if (activeTab !== "cart" || !orderTrayLength) {
    return null;
  }

  return (
    /*
     * `max-h-[50vh]` + its own scroll is a backstop for short/landscape
     * viewports: even with the note field focused and the preview open,
     * the footer can never grow tall enough to push the WhatsApp CTA
     * fully out of reach — it scrolls internally instead.
     */
    <div
      className={`shrink-0 space-y-3 overflow-y-auto border-t border-border bg-[#EFE1CF] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-5 max-h-[50vh] ${THIN_SCROLLBAR}`}
    >
      <div>
        <label
          htmlFor="order-note"
          className="mb-2 block text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
        >
          Special instructions
        </label>
        <textarea
          id="order-note"
          value={orderNote}
          onChange={(event) => onOrderNoteChange(event.target.value.slice(0, 280))}
          placeholder="Pickup time, spice level, delivery area, or extra notes..."
          rows={2}
          className="min-h-16 w-full resize-y border border-border bg-[#F7EFE4] px-3 py-2 text-sm leading-5 text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-[#C58B42] focus-visible:ring-2 focus-visible:ring-[#C58B42]/25"
        />
        {/*
          Collapsed by default: the raw message preview is confirmatory,
          not a required input, so it shouldn't compete with the CTA for
          vertical space on short screens. <details> keeps this keyboard-
          and screen-reader-accessible with zero extra state.
        */}
        <details className="group mt-2 border border-[#D9C4A8] bg-[#F7EFE4]">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-[#9C6D35] focus-visible:outline-2 focus-visible:outline-[#C58B42]">
            Preview WhatsApp message
            <ChevronDown size={14} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <pre
            className={`max-h-40 overflow-y-auto whitespace-pre-wrap wrap-break-word border-t border-[#D9C4A8] px-3 py-2 font-body text-[11px] leading-5 text-muted-foreground ${THIN_SCROLLBAR}`}
          >
            {whatsappPreview}
          </pre>
        </details>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="shrink-0 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Menu subtotal
        </span>
        <span className="truncate text-2xl font-display">{formatPrice(orderTotal)}</span>
      </div>
      <ContactAction
        href={WA.cart(whatsappLines, orderTotal, orderNote)}
        className="flex min-h-13 w-full items-center justify-center gap-2 bg-[#25D366] px-4 py-4 text-xs uppercase tracking-[0.14em] text-white hover:bg-[#1ebe57] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
      >
        <MessageCircle size={17} aria-hidden="true" /> Order on WhatsApp
      </ContactAction>
      <p className="text-center text-[11px] text-muted-foreground">
        Final availability and total are confirmed on WhatsApp.
      </p>
      <button
        type="button"
        onClick={clearOrder}
        className="min-h-11 w-full cursor-pointer text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42]"
      >
        Clear order tray
      </button>
    </div>
  );
}

function CartPanel({
  orderTray,
  viewItem,
  browseMenu,
  removeFromOrder,
  restoreOrderItem,
  updateQuantity,
}: Readonly<{
  orderTray: readonly OrderTrayItem[];
  viewItem: (slug: string) => void;
  browseMenu: () => void;
  removeFromOrder: (id: number) => void;
  restoreOrderItem: (orderItem: OrderTrayItem) => void;
  updateQuantity: (id: number, qty: number) => void;
}>) {
  const shouldReduceMotion = useReducedMotion();

  const removeItem = (item: OrderTrayItem) => {
    removeFromOrder(item.menuItem.id);
    toast("Removed from order", {
      description: item.menuItem.name,
      action: {
        label: "Undo",
        onClick: () => restoreOrderItem(item),
      },
    });
  };

  if (!orderTray.length) {
    return (
      <BrandedEmptyState
        className="flex min-h-full flex-col items-center justify-center"
        icon={<ShoppingBag size={30} />}
        title="Your order tray is waiting"
        body="Start with a platter, fish, or grilled chicken and we will package the request for WhatsApp."
        action={
          <button
            type="button"
            onClick={browseMenu}
            className="min-h-11 cursor-pointer bg-[#12100E] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#F7EFE4] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
          >
            Explore menu
          </button>
        }
      />
    );
  }

  return (
    /*
     * `@container` lets each row's layout respond to the drawer's own
     * rendered width (via `@md:` below) instead of the viewport. That's
     * the correct signal here: the drawer is full viewport width on
     * mobile but a fixed ~420px panel on larger screens, so a row that
     * comfortably fits in one line at 420px still needs to stack when
     * the drawer itself is narrower than that, regardless of the
     * device's actual screen size.
     */
    <ul className="@container divide-y divide-border">
      {orderTray.map((item) => (
        <li
          key={item.menuItem.id}
          className="flex flex-col gap-3 p-4 transition-colors hover:bg-black/2 @md:flex-row @md:items-center"
        >
          <div className="flex min-w-0 items-center gap-3">
            <ProgressiveImage
              src={item.menuItem.image ?? ""}
              alt=""
              wrapperClassName="h-14 w-14 shrink-0 border border-[#C58B42]/25"
              imageClassName="object-cover"
              loading="lazy"
            />
            <div className="min-w-0 flex-1">
              <button
                type="button"
                onClick={() => viewItem(item.menuItem.slug)}
                className="block max-w-full cursor-pointer truncate text-left text-sm font-medium hover:text-[#9C6D35] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
              >
                {item.menuItem.name}
              </button>
              <div className="text-xs text-muted-foreground">{formatPrice(item.menuItem.price)}</div>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-2 @md:ml-auto @md:justify-end">
            <div className="flex items-center gap-1 border border-border bg-[#EFE1CF] px-1 py-1">
              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
                onClick={() => updateQuantity(item.menuItem.id, -1)}
                aria-label={`Decrease ${item.menuItem.name} quantity`}
                className="flex h-11 w-11 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:bg-[#12100E] hover:text-[#F7EFE4] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
              >
                <Minus size={16} />
              </motion.button>
              <span className="w-7 text-center text-sm font-medium tabular-nums" aria-live="polite">
                {item.quantity}
              </span>
              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
                onClick={() => updateQuantity(item.menuItem.id, 1)}
                aria-label={`Increase ${item.menuItem.name} quantity`}
                className="flex h-11 w-11 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:bg-[#12100E] hover:text-[#F7EFE4] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
              >
                <Plus size={16} />
              </motion.button>
            </div>
            <button
              type="button"
              onClick={() => removeItem(item)}
              aria-label={`Remove ${item.menuItem.name} from order`}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-transparent text-muted-foreground transition-colors hover:border-[#C58B42] hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

function WishlistPanel({
  savedItems,
  viewItem,
  saveItem,
  removeSavedItem,
  browseMenu,
}: Readonly<{
  savedItems: readonly MenuItem[];
  viewItem: (slug: string) => void;
  saveItem: (menuItem: MenuItem) => void;
  removeSavedItem: (menuItemId: number) => void;
  browseMenu: () => void;
}>) {
  const removeSaved = (menuItem: MenuItem) => {
    removeSavedItem(menuItem.id);
    toast("Removed from wishlist", {
      description: menuItem.name,
      action: {
        label: "Undo",
        onClick: () => saveItem(menuItem),
      },
    });
  };

  if (!savedItems.length) {
    return (
      <BrandedEmptyState
        className="flex min-h-full flex-col items-center justify-center"
        icon={<Heart size={30} />}
        title="No saved favourites yet"
        body="Tap the heart on any dish to keep it close for your next order."
        action={
          <button
            type="button"
            onClick={browseMenu}
            className="min-h-11 cursor-pointer border border-[#C58B42] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#9C6D35] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
          >
            Browse menu
          </button>
        }
      />
    );
  }

  return (
    <ul className="divide-y divide-border">
      {savedItems.map((s) => (
        <li
          key={String(s.id)}
          className="flex min-w-0 items-center gap-3 p-4 transition-colors hover:bg-black/2"
        >
          <ProgressiveImage
            src={s.image ?? ""}
            alt=""
            wrapperClassName="h-14 w-14 shrink-0 border border-[#C58B42]/25"
            imageClassName="object-cover"
            loading="lazy"
          />
          <div className="min-w-0 flex-1">
            <button
              type="button"
              onClick={() => viewItem(s.slug)}
              className="block max-w-full cursor-pointer truncate text-left text-sm font-medium hover:text-[#9C6D35] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
            >
              {s.name}
            </button>
            {s.price != null && (
              <div className="text-xs text-muted-foreground">{formatPrice(s.price)}</div>
            )}
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => removeSaved(s)}
              aria-label={`Remove ${s.name} from wishlist`}
              className="flex h-11 w-11 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              <Trash2 size={16} />
            </button>
            <button
              type="button"
              onClick={() => viewItem(s.slug)}
              aria-label={`View ${s.name}`}
              className="flex h-11 w-11 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:bg-[#12100E] hover:text-[#F7EFE4] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              <ShoppingBag size={16} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
