import { useEffect, useState } from "react";
import { Heart, Menu, MessageCircle, Search, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useLocation, useNavigate } from "react-router";
import { BUSINESS, WA } from "../config";
import { useShop } from "../context/ShopContext";
import { lockBodyScroll } from "../lib/bodyScrollLock";
import { ContactAction } from "./ContactAction";

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "BBQ Platters", to: "/menu/bbq-platters" },
  { label: "Grilled Fish", to: "/menu/grilled-fish" },
  { label: "Grilled Chicken", to: "/menu/grilled-chicken" },
  { label: "Catering & Events", to: "/menu/catering-events" },
  { label: "About", to: "/about" },
] as const;

const MOBILE_LINKS = NAV_LINKS;

const TABLET_LINKS = [
  { label: "Home", to: "/" },
  { label: "Menu", to: "/menu" },
  { label: "Catering & Events", to: "/menu/catering-events" },
  { label: "About", to: "/about" },
] as const;

export function Navbar({ onOpenSearch, onOpenCart, onOpenWishlist }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { orderCount, savedItems } = useShop();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 60);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [location.pathname]);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    return lockBodyScroll();
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const tabletQuery = window.matchMedia("(min-width: 768px)");
    const closeMobileMenu = () => {
      if (tabletQuery.matches) setMenuOpen(false);
    };
    closeMobileMenu();
    tabletQuery.addEventListener("change", closeMobileMenu);
    return () => tabletQuery.removeEventListener("change", closeMobileMenu);
  }, []);

  const homeAtTop = location.pathname === "/" && !scrolled && !menuOpen;
  const iconClass = homeAtTop
    ? "text-[#F7EFE4] hover:text-[#D7A45E]"
    : "text-[#75675C] hover:text-[#15120F]";

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    if (to === "/menu") return location.pathname === "/menu";
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          homeAtTop
            ? "border-transparent bg-[#12100E]/25"
            : "border-[#D9C4A8] bg-[#F7EFE4]/95 shadow-[0_8px_30px_rgba(18,16,14,0.08)] backdrop-blur-md"
        }`}
      >
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            <button
              onClick={() => navigate("/")}
              className="min-w-0 cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42]"
              aria-label={`${BUSINESS.name} — go to home`}
            >
              <span
                className={`block whitespace-nowrap text-[20px] uppercase leading-none tracking-[0.04em] sm:text-2xl ${
                  homeAtTop ? "text-[#F7EFE4]" : "text-[#15120F]"
                }`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                Otofe <span className="text-[#D7A45E]">Grill</span>
              </span>
              <span className={`mt-1 hidden text-[8px] uppercase tracking-[0.24em] sm:block ${homeAtTop ? "text-[#D7A45E]" : "text-[#75675C]"}`}>
                Kitchen · BBQ & Grill
              </span>
            </button>

            <nav aria-label="Tablet navigation" className="hidden items-center gap-4 md:flex xl:hidden">
              {TABLET_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => navigate(link.to)}
                  className={`cursor-pointer whitespace-nowrap border-b pb-1 text-[9px] uppercase tracking-[0.1em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42] ${
                    isActive(link.to)
                      ? homeAtTop
                        ? "border-[#D7A45E] text-[#F7EFE4]"
                        : "border-[#C58B42] text-[#15120F]"
                      : homeAtTop
                        ? "border-transparent text-[#F7EFE4]/75 hover:text-[#F7EFE4]"
                        : "border-transparent text-[#75675C] hover:text-[#15120F]"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex 2xl:gap-7">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  onClick={() => navigate(link.to)}
                  className={`cursor-pointer whitespace-nowrap border-b pb-1 text-[10px] uppercase tracking-[0.12em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42] ${
                    isActive(link.to)
                      ? homeAtTop
                        ? "border-[#D7A45E] text-[#F7EFE4]"
                        : "border-[#C58B42] text-[#15120F]"
                      : homeAtTop
                        ? "border-transparent text-[#F7EFE4]/75 hover:text-[#F7EFE4]"
                        : "border-transparent text-[#75675C] hover:text-[#15120F]"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex shrink-0 items-center">
              <button onClick={onOpenSearch} aria-label="Search menu" className={`flex h-11 w-10 cursor-pointer items-center justify-center transition-colors sm:w-11 ${iconClass}`}>
                <Search size={18} aria-hidden="true" />
              </button>
              <button onClick={onOpenWishlist} aria-label={`Saved items${savedItems.length ? ` (${savedItems.length})` : ""}`} className={`relative flex h-11 w-10 cursor-pointer items-center justify-center transition-colors sm:w-11 ${iconClass}`}>
                <Heart size={18} aria-hidden="true" />
                {savedItems.length ? <span className="absolute right-0.5 top-1.5 flex h-4 min-w-4 items-center justify-center bg-[#C58B42] px-1 text-[9px] text-[#12100E]">{savedItems.length}</span> : null}
              </button>
              <button onClick={onOpenCart} aria-label={`Order tray${orderCount ? ` (${orderCount})` : ""}`} className={`relative flex h-11 w-10 cursor-pointer items-center justify-center transition-colors sm:w-11 ${iconClass}`}>
                <ShoppingBag size={18} aria-hidden="true" />
                {orderCount ? <span className="absolute right-0.5 top-1.5 flex h-4 min-w-4 items-center justify-center bg-[#C58B42] px-1 text-[9px] text-[#12100E]">{orderCount}</span> : null}
              </button>
              <button
                className={`flex h-11 w-10 cursor-pointer items-center justify-center transition-colors sm:w-11 md:hidden ${iconClass}`}
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
              >
                {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#12100E] px-5 pb-8 pt-20 sm:px-8 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto w-full max-w-xl">
              <div className="divide-y divide-[#C58B42]/20">
                {MOBILE_LINKS.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => navigate(link.to)}
                    className="flex min-h-14 w-full cursor-pointer items-center justify-between py-3 text-left text-xl text-[#F7EFE4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42] sm:text-2xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {link.label}
                    <span className="text-[#C58B42]" aria-hidden="true">→</span>
                  </button>
                ))}
              </div>
            </nav>

            <div className="mx-auto mt-auto w-full max-w-xl border-t border-[#C58B42]/25 pt-6">
              {BUSINESS.location ? <p className="mb-4 text-xs uppercase tracking-[0.18em] text-[#8F8072]">{BUSINESS.location}</p> : null}
              <ContactAction
                href={WA.general()}
                className="flex min-h-12 w-full items-center justify-center gap-2 bg-[#C58B42] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#12100E] transition-colors hover:bg-[#D7A45E]"
              >
                <MessageCircle size={16} aria-hidden="true" /> Pre-order on WhatsApp
              </ContactAction>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
