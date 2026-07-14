import { useEffect, useMemo, useRef, useState } from "react";
import {
  CalendarDays,
  ChevronDown,
  MessageCircle,
  PartyPopper,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { WA } from "../../config";
import {
  CATALOG_CATEGORIES,
  getCategoryDefinition,
  getCategoryFromSlug,
  getCategorySlug,
  getSortedMenuItems,
  type CatalogCategory,
  type MenuSortOption,
} from "../../services/productService";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { ContactAction } from "../ContactAction";
import { MenuItemCard } from "../ProductCard";

const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
] as const;

const ENQUIRY_CARDS = [
  { icon: <Users size={26} aria-hidden="true" />, title: "Catering", text: "Premium BBQ service tailored to your guest count and occasion.", action: "Request Catering Quote" },
  { icon: <CalendarDays size={26} aria-hidden="true" />, title: "Events", text: "Grills for birthdays, corporate gatherings, family occasions, and celebrations.", action: "Enquire About an Event" },
  { icon: <PartyPopper size={26} aria-hidden="true" />, title: "Private Parties", text: "An intimate BBQ experience planned around your gathering.", action: "Plan a Private BBQ" },
] as const;

export function MenuPage() {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const navigate = useNavigate();
  const [sortBy, setSortBy] = useState<MenuSortOption>("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);
  const activeCategory = getCategoryFromSlug(categorySlug);

  useEffect(() => {
    if (categorySlug && activeCategory === null) navigate("/menu", { replace: true });
  }, [activeCategory, categorySlug, navigate]);

  useEffect(() => {
    if (!sortOpen) return;
    const close = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) setSortOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSortOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [sortOpen]);

  const currentCategory: CatalogCategory = activeCategory ?? "All";
  const definition = currentCategory === "All" ? undefined : getCategoryDefinition(currentCategory);
  useDocumentTitle(currentCategory === "All" ? "Our Menu" : currentCategory);
  const menuItems = useMemo(
    () => getSortedMenuItems(currentCategory, sortBy),
    [currentCategory, sortBy]
  );
  const cateringOnly = currentCategory === "Catering & Events";

  const changeCategory = (category: CatalogCategory) => {
    if (category === "All") navigate("/menu");
    else navigate(`/menu/${getCategorySlug(category)}`);
  };

  return (
    <div className="min-h-screen bg-background pt-16 md:pt-20">
      <header className="border-b border-[#C58B42]/35 bg-[#12100E] text-[#F7EFE4]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-[#D7A45E]">Otofe Kitchen BBQ & Grill</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl">{currentCategory === "All" ? "Our Menu" : currentCategory}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#A79788]">
              {definition?.description ?? "Explore premium BBQ platters, grilled fish, and fire-kissed chicken made for memorable moments."}
            </p>
          </motion.div>
        </div>
        <div className="mx-auto flex max-w-7xl items-center overflow-x-auto px-4 sm:px-6 lg:px-8" role="tablist" aria-label="Filter menu by category">
          {CATALOG_CATEGORIES.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={currentCategory === category}
              onClick={() => changeCategory(category)}
              className={`min-h-12 shrink-0 cursor-pointer whitespace-nowrap border-b-2 px-4 text-[10px] uppercase tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#D7A45E] sm:px-5 ${currentCategory === category ? "border-[#D7A45E] text-[#F7EFE4]" : "border-transparent text-[#887A6D] hover:text-[#F7EFE4]"}`}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      {!cateringOnly ? (
        <>
          <div className="sticky top-16 z-30 border-b border-border bg-[#F7EFE4]/95 backdrop-blur-md md:top-20">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
              <p className="text-xs text-muted-foreground">
                {menuItems.length} menu item{menuItems.length === 1 ? "" : "s"}
                {currentCategory !== "All" ? <button onClick={() => changeCategory("All")} className="ml-2 inline-flex cursor-pointer items-center gap-1 text-[#9C6D35] hover:text-foreground"><X size={11} /> Clear</button> : null}
              </p>
              <div className="relative" ref={sortRef}>
                <button onClick={() => setSortOpen((open) => !open)} aria-haspopup="listbox" aria-expanded={sortOpen} className="flex min-h-10 cursor-pointer items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground">
                  <SlidersHorizontal size={14} aria-hidden="true" />
                  {SORT_OPTIONS.find((option) => option.value === sortBy)?.label}
                  <ChevronDown size={13} className={sortOpen ? "rotate-180" : ""} aria-hidden="true" />
                </button>
                <AnimatePresence>
                  {sortOpen ? (
                    <motion.ul initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} role="listbox" aria-label="Sort menu" className="absolute right-0 top-full z-50 mt-2 min-w-48 border border-border bg-[#F7EFE4] shadow-xl">
                      {SORT_OPTIONS.map((option) => (
                        <li key={option.value} role="option" aria-selected={sortBy === option.value}>
                          <button onClick={() => { setSortBy(option.value); setSortOpen(false); }} className={`min-h-11 w-full cursor-pointer px-4 text-left text-xs ${sortBy === option.value ? "bg-[#12100E] text-[#F7EFE4]" : "hover:bg-[#EFE1CF]"}`}>{option.label}</button>
                        </li>
                      ))}
                    </motion.ul>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>
          </div>

          <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8" aria-label="Menu items">
            {menuItems.length ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6">
                {menuItems.map((menuItem) => <MenuItemCard key={menuItem.id} menuItem={menuItem} onViewDetails={(slug) => navigate(`/menu-item/${slug}`)} />)}
              </div>
            ) : (
              <div className="py-20 text-center"><p className="text-2xl" style={{ fontFamily: "var(--font-display)" }}>No menu items in this category yet</p><button onClick={() => changeCategory("All")} className="mt-4 cursor-pointer text-sm text-[#9C6D35] underline underline-offset-4">View the full menu</button></div>
            )}
          </section>

          <section className="bg-[#12100E] px-4 py-14 text-center text-[#F7EFE4]" aria-label="Catering enquiry">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#D7A45E]">Planning a gathering?</p>
            <h2 className="mx-auto mt-3 max-w-2xl text-3xl md:text-4xl">Bring Otofe Grill to Your Event</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#A79788]">Request a quote shaped around your occasion, guest count, and preferred grill experience.</p>
            <ContactAction href={WA.catering()} className="mx-auto mt-6 flex min-h-12 w-full max-w-56 items-center justify-center gap-2 bg-[#C58B42] px-6 py-3 text-xs uppercase tracking-[0.14em] text-[#12100E] hover:bg-[#D7A45E]"><MessageCircle size={15} /> Request a Quote</ContactAction>
          </section>
        </>
      ) : (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="grid gap-4 md:grid-cols-3">
            {ENQUIRY_CARDS.map((card, index) => (
              <motion.article key={card.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }} className="border border-[#C58B42]/45 bg-[#12100E] p-7 text-[#F7EFE4] sm:p-8">
                <div className="mb-5 text-[#D7A45E]">{card.icon}</div>
                <h2 className="text-3xl">{card.title}</h2>
                <p className="mt-4 min-h-20 text-sm leading-6 text-[#A79788]">{card.text}</p>
                <ContactAction href={card.title === "Private Parties" ? WA.privateParty() : WA.catering()} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 border border-[#C58B42] px-4 py-3 text-[10px] uppercase tracking-[0.13em] text-[#D7A45E] transition-colors hover:bg-[#C58B42] hover:text-[#12100E]"><MessageCircle size={15} /> {card.action}</ContactAction>
              </motion.article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">Packages and pricing are confirmed directly based on guest count, date, menu preferences, and setup requirements.</p>
        </section>
      )}
    </div>
  );
}
