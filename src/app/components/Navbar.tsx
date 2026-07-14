import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock3, Heart, Menu, MessageCircle, Search, ShoppingBag, X } from "lucide-react";
import { motion } from "motion/react";
import { useLocation, useNavigate } from "react-router";
import { BUSINESS, WA } from "../config";
import { useShop } from "../context/ShopContext";
import { useOverlayA11y } from "../hooks/useOverlayA11y";
import { lockBodyScroll } from "../lib/bodyScrollLock";
import { getBusinessStatus } from "../lib/businessHours";
import { ContactAction } from "./ContactAction";

interface NavbarProps {
  readonly onOpenSearch: () => void;
  readonly onOpenCart: () => void;
  readonly onOpenWishlist: () => void;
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

type CurrentBusinessStatus = ReturnType<typeof getBusinessStatus>;

function BusinessStatusPill({
  status,
  homeAtTop,
}: {
  readonly status: CurrentBusinessStatus;
  readonly homeAtTop: boolean;
}) {
  return (
    <div
      className={`hidden min-h-9 items-center gap-2 border px-3 text-[10px] uppercase tracking-[0.12em] lg:flex ${
        homeAtTop
          ? "border-[#F7EFE4]/25 bg-[#12100E]/40 text-[#F7EFE4]"
          : "border-[#D9C4A8] bg-[#EFE1CF] text-[#75675C]"
      }`}
      title={status.compact}
    >
      <span
        className={`h-2 w-2 ${status.isOpen ? "bg-[#25D366]" : "bg-[#C58B42]"}`}
        aria-hidden="true"
      />
      <Clock3 size={13} aria-hidden="true" />
      <span className={status.isOpen ? "text-[#25D366]" : "text-[#9C6D35]"}>
        {status.label}
      </span>
      <span className={homeAtTop ? "text-[#D1C5B7]" : "text-[#75675C]"}>{status.detail}</span>
    </div>
  );
}

function getShortStatus(status: CurrentBusinessStatus) {
  if (status.isOpen) return status.compact;
  return `${status.label} - ${status.detail
    .replace("opens tomorrow at ", "opens ")
    .replace(/^opens [A-Za-z]{3} at /, "opens ")
    .replace("opens at ", "opens ")}`;
}

export function Navbar({ onOpenSearch, onOpenCart, onOpenWishlist }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [businessStatus, setBusinessStatus] = useState(() => getBusinessStatus());
  const { orderCount, savedItems } = useShop();
  const navPanelRef = useRef<HTMLDivElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 60);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [location.pathname]);

  useEffect(() => {
    const update = () => setBusinessStatus(getBusinessStatus());
    update();
    const intervalId = window.setInterval(update, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    return lockBodyScroll();
  }, [menuOpen]);

  useOverlayA11y(menuOpen, () => setMenuOpen(false), navPanelRef);

  useEffect(() => {
    if (menuToggleRef.current) {
      menuToggleRef.current.setAttribute("aria-expanded", menuOpen ? "true" : "false");
      menuToggleRef.current.setAttribute("aria-controls", "mobile-nav");
    }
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
  const shortStatus = getShortStatus(businessStatus);
  const iconClass = homeAtTop
    ? "text-[#F7EFE4] hover:text-[#D7A45E]"
    : "text-[#75675C] hover:text-[#15120F]";

  const savedItemsLabel = savedItems.length ? ` (${savedItems.length})` : "";
  const orderCountLabel = orderCount ? ` (${orderCount})` : "";
  const cartAriaLabel = `Order tray${orderCountLabel}`;
  const wishlistAriaLabel = `Saved items${savedItemsLabel}`;

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    if (to === "/menu") return location.pathname === "/menu";
    return location.pathname.startsWith(to);
  };

  const getNavLinkClasses = (to: string, opts?: { size?: "sm" | "lg" }) => {
    const active = isActive(to);
    const size =
      opts?.size === "lg"
        ? "text-[10px] uppercase tracking-[0.12em]"
        : "text-[9px] uppercase tracking-widest";
    const base = `cursor-pointer whitespace-nowrap border-b pb-1 ${size} transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42]`;
    if (active) {
      if (homeAtTop) return `${base} border-[#D7A45E] text-[#F7EFE4]`;
      return `${base} border-[#C58B42] text-[#15120F]`;
    }

    return homeAtTop
      ? `${base} border-transparent text-[#F7EFE4]/75 hover:text-[#F7EFE4]`
      : `${base} border-transparent text-[#75675C] hover:text-[#15120F]`;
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
        <div className="mx-auto max-w-375 px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="min-w-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#C58B42]"
              aria-label={`${BUSINESS.name} - go to home`}
            >
              <span
                className={`block max-w-full truncate whitespace-nowrap text-[14px] uppercase leading-none tracking-[0.04em] min-[340px]:text-[15px] min-[360px]:text-lg sm:text-2xl font-display ${
                  homeAtTop ? "text-[#F7EFE4]" : "text-[#15120F]"
                }`}
                title={BUSINESS.name}
              >
                Otofe <span className="text-[#D7A45E]">Grill</span>
              </span>
              <span
                className={`mt-1 block max-w-44 truncate text-[8px] uppercase tracking-[0.2em] min-[380px]:max-w-56 ${
                  homeAtTop ? "text-[#D7A45E]" : "text-[#75675C]"
                }`}
                title={businessStatus.compact}
              >
                {shortStatus}
              </span>
            </button>

            <nav aria-label="Tablet navigation" className="hidden items-center gap-4 md:flex xl:hidden">
              {TABLET_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => navigate(link.to)}
                  className={getNavLinkClasses(link.to)}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex 2xl:gap-7">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => navigate(link.to)}
                  className={getNavLinkClasses(link.to, { size: "lg" })}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-1">
              <BusinessStatusPill status={businessStatus} homeAtTop={homeAtTop} />
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Search menu"
                className={`flex h-11 w-11 cursor-pointer items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] ${iconClass}`}
              >
                <Search size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label={wishlistAriaLabel}
                className={`relative flex h-11 w-11 cursor-pointer items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] ${iconClass}`}
              >
                <Heart size={18} aria-hidden="true" />
                {savedItems.length ? (
                  <span className="absolute right-0.5 top-1.5 flex h-4 min-w-4 items-center justify-center bg-[#C58B42] px-1 text-[9px] text-[#12100E]">
                    {savedItems.length}
                  </span>
                ) : null}
              </button>
              <button
                type="button"
                onClick={onOpenCart}
                aria-label={cartAriaLabel}
                className={`relative flex h-11 w-11 cursor-pointer items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] ${iconClass}`}
              >
                <ShoppingBag size={18} aria-hidden="true" />
                {orderCount ? (
                  <span className="absolute right-0.5 top-1.5 flex h-4 min-w-4 items-center justify-center bg-[#C58B42] px-1 text-[9px] text-[#12100E]">
                    {orderCount}
                  </span>
                ) : null}
              </button>
              <button
                type="button"
                className={`flex h-11 w-11 cursor-pointer items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] md:hidden ${iconClass}`}
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                ref={menuToggleRef}
              >
                {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <motion.div
          ref={navPanelRef}
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#12100E] px-5 pb-8 pt-20 outline-none sm:px-8 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="mx-auto w-full max-w-xl">
            <div className="divide-y divide-[#C58B42]/20">
              {MOBILE_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => navigate(link.to)}
                  className="flex min-h-14 w-full cursor-pointer items-center justify-between py-3 text-left text-xl text-[#F7EFE4] focus-visible:outline-2 focus-visible:outline-[#C58B42] sm:text-2xl font-display"
                >
                  {link.label}
                  <ArrowRight className="text-[#C58B42]" size={20} aria-hidden="true" />
                </button>
              ))}
            </div>
          </nav>

          <div className="mx-auto mt-8 w-full max-w-xl border border-[#C58B42]/25 p-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#8F8072]">Current hours</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-[#F7EFE4]">
              <Clock3 size={16} className="text-[#D7A45E]" aria-hidden="true" />
              {businessStatus.compact}
            </p>
          </div>

          <div className="mx-auto mt-auto w-full max-w-xl border-t border-[#C58B42]/25 pt-6">
            {BUSINESS.location ? (
              <p className="mb-4 text-xs uppercase tracking-[0.18em] text-[#8F8072]">
                {BUSINESS.location}
              </p>
            ) : null}
            <ContactAction
              href={WA.general()}
              className="flex min-h-12 w-full items-center justify-center gap-2 bg-[#C58B42] px-5 py-3 text-xs uppercase tracking-[0.14em] text-[#12100E] transition-colors hover:bg-[#D7A45E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
            >
              <MessageCircle size={16} aria-hidden="true" /> Pre-order on WhatsApp
            </ContactAction>
          </div>
        </motion.div>
      ) : null}
    </>
  );
}
