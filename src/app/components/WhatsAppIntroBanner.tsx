import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BUSINESS, WA } from "../config";
import { ContactAction } from "./ContactAction";

const STORAGE_KEY = "otofe-whatsapp-intro-seen-v1";

interface WhatsAppIntroBannerProps {
  readonly hidden?: boolean;
}

export function WhatsAppIntroBanner({ hidden = false }: WhatsAppIntroBannerProps) {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    try {
      setVisible(localStorage.getItem(STORAGE_KEY) !== "true");
    } catch {
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Dismissal should still work if storage is unavailable.
    }
  };

  return (
    <AnimatePresence>
      {visible && !hidden ? (
        <motion.aside
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
          role="status"
          aria-label="WhatsApp ordering note"
          className="fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-50 border border-[#C58B42]/55 bg-[#12100E] p-3 text-[#F7EFE4] shadow-[0_20px_60px_rgba(18,16,14,0.32)] sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-md sm:p-4"
        >
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#25D366] text-white">
              <MessageCircle size={19} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">Orders are confirmed directly on WhatsApp.</p>
              <p className="mt-1 text-xs leading-5 text-[#C8B9A7]">
                Build your tray here, then {BUSINESS.name} confirms availability, timing, and final total in chat.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <ContactAction
                  href={WA.general()}
                  className="inline-flex min-h-11 items-center justify-center gap-2 bg-[#25D366] px-4 text-[11px] uppercase tracking-[0.12em] text-white hover:bg-[#1ebe57] focus-visible:outline-2 focus-visible:outline-[#D7A45E] focus-visible:outline-offset-2"
                >
                  <MessageCircle size={14} aria-hidden="true" /> Chat now
                </ContactAction>
                <button
                  type="button"
                  onClick={dismiss}
                  className="min-h-11 cursor-pointer border border-[#C58B42]/45 px-4 text-[11px] uppercase tracking-[0.12em] text-[#D7A45E] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#D7A45E] focus-visible:outline-offset-2"
                >
                  Got it
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss WhatsApp ordering note"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-[#C8B9A7] transition-colors hover:text-[#F7EFE4] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
