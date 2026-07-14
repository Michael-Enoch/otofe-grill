import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Outlet, useLocation } from "react-router";
import { BUSINESS, WA } from "../config";
import { lockBodyScroll } from "../lib/bodyScrollLock";
import { CartDrawer } from "./CartDrawer";
import { Footer } from "./Footer";
import { MobileTabBar } from "./MobileTabBar";
import { Navbar } from "./Navbar";
import { PwaInstallPrompt } from "./PwaInstallPrompt";
import { SearchOverlay } from "./SearchOverlay";
import { WhatsAppIntroBanner } from "./WhatsAppIntroBanner";

export function Layout() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartTab, setCartTab] = useState<"cart" | "wishlist">("cart");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    setSearchOpen(false);
    setCartOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!searchOpen && !cartOpen) return;
    return lockBodyScroll();
  }, [searchOpen, cartOpen]);

  const openCart = () => {
    setCartTab("cart");
    setSearchOpen(false);
    setCartOpen(true);
  };

  const openWishlist = () => {
    setCartTab("wishlist");
    setSearchOpen(false);
    setCartOpen(true);
  };

  const openSearch = () => {
    setCartOpen(false);
    setSearchOpen(true);
  };

  const whatsappHref = WA.general();
  const overlayOpen = searchOpen || cartOpen;
  const productDetailActive = location.pathname.startsWith("/menu-item/");

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar onOpenSearch={openSearch} onOpenCart={openCart} onOpenWishlist={openWishlist} />
      <main className="pb-20 md:pb-0"><Outlet /></main>
      <Footer />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} defaultTab={cartTab} />
      <WhatsAppIntroBanner hidden={overlayOpen || productDetailActive} />
      <PwaInstallPrompt hidden={overlayOpen || productDetailActive} />
      <MobileTabBar hidden={overlayOpen} onOpenSearch={openSearch} onOpenCart={openCart} />

      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${BUSINESS.name} on WhatsApp`}
          className={`group fixed bottom-6 right-6 z-50 hidden items-center gap-2 bg-[#25D366] px-4 py-3 text-white shadow-lg transition-all duration-300 hover:bg-[#1ebe57] hover:shadow-xl md:flex ${
            searchOpen || cartOpen ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <MessageCircle size={20} aria-hidden="true" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs uppercase tracking-widest transition-all duration-300 group-hover:max-w-xs">
            Pre-order on WhatsApp
          </span>
        </a>
      ) : null}
    </div>
  );
}
