import { Home, Menu as MenuIcon, Search, ShoppingBag } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { useShop } from "../context/ShopContext";

interface MobileTabBarProps {
  readonly hidden?: boolean;
  readonly onOpenCart: () => void;
  readonly onOpenSearch: () => void;
}

export function MobileTabBar({
  hidden = false,
  onOpenCart,
  onOpenSearch,
}: MobileTabBarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderCount } = useShop();

  const routeIsActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const navItems = [
    { label: "Home", icon: Home, active: routeIsActive("/"), onSelect: () => navigate("/"), count: 0 },
    { label: "Menu", icon: MenuIcon, active: routeIsActive("/menu"), onSelect: () => navigate("/menu"), count: 0 },
    { label: "Search", icon: Search, active: false, onSelect: onOpenSearch, count: 0 },
    { label: "Cart", icon: ShoppingBag, active: false, onSelect: onOpenCart, count: orderCount },
  ] as const;

  return (
    <nav
      aria-label="Mobile primary navigation"
      className={`fixed inset-x-0 bottom-0 z-[55] border-t border-[#D9C4A8] bg-[#F7EFE4]/96 px-2 pb-[max(0.55rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-12px_32px_rgba(18,16,14,0.12)] backdrop-blur-md transition-opacity md:hidden motion-reduce:transition-none ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {navItems.map(({ label, icon: Icon, active, onSelect, count }) => (
          <button
            key={label}
            type="button"
            onClick={onSelect}
            aria-current={active ? "page" : undefined}
            className={`relative flex min-h-13 cursor-pointer flex-col items-center justify-center gap-1 px-2 text-[10px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2 ${
              active
                ? "bg-[#12100E] text-[#F7EFE4]"
                : "text-[#75675C] hover:bg-[#EFE1CF] hover:text-[#15120F]"
            }`}
          >
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
            {count ? (
              <span className="absolute right-3 top-1.5 flex h-4 min-w-4 items-center justify-center bg-[#C58B42] px-1 text-[9px] text-[#12100E]">
                {count}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </nav>
  );
}
