import { useMemo, useState } from "react";
import { MessageCircle, Minus, Plus, Users } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { BUSINESS, formatPrice } from "../config";
import { listMenuItems } from "../services/productService";
import { ContactAction } from "./ContactAction";

const STARTING_QUANTITIES: Record<number, number> = {
  3: 1,
  5: 1,
  6: 1,
};

export function GroupOrderPlanner() {
  const menuItems = listMenuItems();
  const [guestCount, setGuestCount] = useState(8);
  const [quantities, setQuantities] = useState<Record<number, number>>(STARTING_QUANTITIES);
  const shouldReduceMotion = useReducedMotion();

  const selectedItems = useMemo(
    () =>
      menuItems
        .map((item) => ({ item, quantity: quantities[item.id] ?? 0 }))
        .filter((entry) => entry.quantity > 0),
    [menuItems, quantities]
  );

  const total = selectedItems.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  const message = [
    "Hello Otofe Grill, I'd like help with a group order.",
    "",
    `Guest count: ${guestCount}`,
    "",
    "Selected items:",
    ...selectedItems.map(
      ({ item, quantity }) => `- ${item.name} x ${quantity} - ${formatPrice(item.price * quantity)}`
    ),
    "",
    `Estimated menu subtotal: ${formatPrice(total)}`,
    "",
    "Please confirm the best combination, availability, delivery/pickup options, and preparation time.",
  ].join("\n");

  const whatsappHref = selectedItems.length ? BUSINESS.whatsappLink(message) : null;

  const updateQuantity = (id: number, delta: number) => {
    setQuantities((current) => {
      const nextValue = Math.max(0, Math.min((current[id] ?? 0) + delta, 12));
      const next = { ...current, [id]: nextValue };
      if (!nextValue) delete next[id];
      return next;
    });
  };

  return (
    <section className="bg-[#12100E] py-16 text-[#F7EFE4] md:py-20" aria-labelledby="group-order-heading">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="mb-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#D7A45E]">
            <Users size={15} aria-hidden="true" /> Build Your Platter
          </p>
          <h2 id="group-order-heading" className="text-4xl leading-tight md:text-5xl">
            Plan a Group Order Before You Chat
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#A79788]">
            Pick a guest count and combine a few grills. The estimate becomes a WhatsApp-ready brief,
            so the team can confirm the best final spread.
          </p>
          <div className="mt-7 flex max-w-xs items-center justify-between border border-[#C58B42]/35 bg-[#1B1814] p-2">
            <button
              type="button"
              onClick={() => setGuestCount((count) => Math.max(1, count - 1))}
              aria-label="Decrease guest count"
              className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#D7A45E] hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <div className="text-center">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#8F8072]">Guests</p>
              <p className="font-display text-3xl">{guestCount}</p>
            </div>
            <button
              type="button"
              onClick={() => setGuestCount((count) => Math.min(99, count + 1))}
              aria-label="Increase guest count"
              className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#D7A45E] hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
            >
              <Plus size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="border border-[#C58B42]/35 bg-[#17130F]">
          <div className="grid gap-px bg-[#C58B42]/20 sm:grid-cols-2">
            {menuItems.map((item) => {
              const quantity = quantities[item.id] ?? 0;
              return (
                <div key={item.id} className="bg-[#17130F] p-4">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#D7A45E]">
                    {item.category}
                  </p>
                  <h3 className="mt-2 min-h-12 text-xl leading-tight text-[#F7EFE4]">{item.name}</h3>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <p className="font-display text-xl text-[#D7A45E]">{item.formattedPrice}</p>
                    <div className="flex items-center border border-[#C58B42]/35">
                      <motion.button
                        type="button"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Decrease ${item.name}`}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#D7A45E] hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
                      >
                        <Minus size={15} aria-hidden="true" />
                      </motion.button>
                      <span className="w-10 text-center text-sm tabular-nums" aria-live="polite">
                        {quantity}
                      </span>
                      <motion.button
                        type="button"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Increase ${item.name}`}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#D7A45E] hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
                      >
                        <Plus size={15} aria-hidden="true" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-[#C58B42]/35 bg-[#EFE1CF] p-5 text-[#15120F]">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Estimated subtotal
              </span>
              <span className="font-display text-3xl">{formatPrice(total)}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              This is an estimate. Final portions, substitutions, delivery, and availability are confirmed on WhatsApp.
            </p>
            <ContactAction
              href={whatsappHref}
              className="mt-5 flex min-h-13 w-full items-center justify-center gap-2 bg-[#25D366] px-4 py-4 text-xs uppercase tracking-[0.14em] text-white hover:bg-[#1ebe57] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
            >
              <MessageCircle size={17} aria-hidden="true" /> Send Group Order Brief
            </ContactAction>
          </div>
        </div>
      </div>
    </section>
  );
}
