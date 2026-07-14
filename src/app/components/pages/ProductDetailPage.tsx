import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { WA } from "../../config";
import { SERVING_GUIDE } from "../../data/media";
import { useShop } from "../../context/ShopContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import {
  getCategorySlug,
  getMenuItemBySlug,
  getRelatedMenuItems,
} from "../../services/productService";
import { handleImageError, imageUrl } from "../../lib/images";
import { ContactAction } from "../ContactAction";
import { MenuItemCard } from "../ProductCard";

export function MenuItemDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToOrder, toggleSavedItem, isSaved } = useShop();
  const menuItem = getMenuItemBySlug(slug);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const addedTimeoutRef = useRef<number>();
  useDocumentTitle(menuItem ? menuItem.name : "Menu Item Not Found");

  useEffect(() => () => window.clearTimeout(addedTimeoutRef.current), []);

  if (!menuItem) {
    return (
      <div className="min-h-screen bg-background pt-16 md:pt-20">
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#9C6D35]">Menu Item Not Found</p>
          <h1 className="mt-4 text-4xl md:text-5xl">This grill experience is not on the menu</h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-muted-foreground">The link may be outdated, or the menu item may no longer be available. Explore the current Otofe Grill menu instead.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button onClick={() => navigate("/menu")} className="min-h-12 cursor-pointer bg-[#12100E] px-7 py-3 text-xs uppercase tracking-[0.14em] text-[#F7EFE4] hover:bg-[#C58B42] hover:text-[#12100E]">View Menu</button>
            <button onClick={() => navigate("/")} className="min-h-12 cursor-pointer border border-border px-7 py-3 text-xs uppercase tracking-[0.14em] hover:border-[#C58B42]">Return Home</button>
          </div>
        </div>
      </div>
    );
  }

  const images = Array.from(new Set([menuItem.image, menuItem.hoverImage ?? menuItem.image]));
  const related = getRelatedMenuItems(menuItem, 4);
  const saved = isSaved(menuItem.id);
  const whatsappHref = WA.item(menuItem);

  const addItem = () => {
    addToOrder(menuItem);
    setAdded(true);
    window.clearTimeout(addedTimeoutRef.current);
    addedTimeoutRef.current = window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-16 md:pb-0 md:pt-20">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <ol className="flex items-center gap-2 overflow-hidden text-xs text-muted-foreground">
          <li><button onClick={() => navigate("/menu")} className="cursor-pointer hover:text-foreground">Menu</button></li>
          <li aria-hidden="true"><ChevronRight size={12} /></li>
          <li><button onClick={() => navigate(`/menu/${getCategorySlug(menuItem.category)}`)} className="cursor-pointer whitespace-nowrap hover:text-foreground">{menuItem.category}</button></li>
          <li aria-hidden="true"><ChevronRight size={12} /></li>
          <li className="truncate text-foreground" aria-current="page">{menuItem.name}</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 md:gap-14 lg:gap-20">
          <div>
            <div className="relative aspect-4/5 overflow-hidden border border-[#C58B42]/35 bg-[#12100E]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={imageUrl(images[activeImage])}
                  alt={activeImage === 0 ? menuItem.alt : `${menuItem.name} alternate view`}
                  className="h-full w-full object-cover"
                  onError={handleImageError}
                />
              </AnimatePresence>
              <span className="absolute left-4 top-4 bg-[#C58B42] px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-[#12100E]">{menuItem.badge}</span>
              <button onClick={() => setActiveImage((current) => (current - 1 + images.length) % images.length)} aria-label="Previous image" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#F7EFE4]/25 bg-[#12100E]/80 text-[#F7EFE4] hover:border-[#C58B42] hover:text-[#D7A45E]"><ChevronLeft size={18} /></button>
              <button onClick={() => setActiveImage((current) => (current + 1) % images.length)} aria-label="Next image" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#F7EFE4]/25 bg-[#12100E]/80 text-[#F7EFE4] hover:border-[#C58B42] hover:text-[#D7A45E]"><ChevronRight size={18} /></button>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2" role="tablist" aria-label="Menu item images">
              {images.map((image, index) => (
                <button key={`${image}-${index}`} role="tab" aria-selected={activeImage === index} onClick={() => setActiveImage(index)} className={`aspect-[16/7] cursor-pointer overflow-hidden border bg-[#12100E] ${activeImage === index ? "border-[#C58B42]" : "border-transparent opacity-60 hover:opacity-100"}`}>
                  <img src={imageUrl(image)} alt={`${menuItem.name} thumbnail ${index + 1}`} className="h-full w-full object-cover" loading="lazy" onError={handleImageError} />
                </button>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="md:pt-2">
            <button onClick={() => navigate("/menu")} className="mb-6 hidden cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground md:flex"><ArrowLeft size={14} /> Back to Menu</button>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9C6D35]">{menuItem.category}</p>
            <h1 className="mt-3 text-4xl leading-tight sm:text-5xl lg:text-6xl">{menuItem.name}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {menuItem.tags.slice(0, 3).map((tag) => <span key={tag} className="border border-[#C58B42]/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#9C6D35]">{tag}</span>)}
            </div>
            <p className="mt-6 text-3xl text-[#9C6D35]" style={{ fontFamily: "var(--font-display)" }}>{menuItem.formattedPrice}</p>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{menuItem.description}</p>

            <div className="mt-7 border-y border-border py-6">
              <h2 className="text-2xl">What’s Included</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {menuItem.includes.map((entry) => <li key={entry} className="flex items-start gap-2 text-sm text-muted-foreground"><Check size={14} className="mt-1 shrink-0 text-[#9C6D35]" aria-hidden="true" />{entry}</li>)}
              </ul>
              {menuItem.bonus?.length ? (
                <div className="mt-5 border border-[#C58B42]/50 bg-[#EFE1CF] p-4"><p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#9C6D35]"><Sparkles size={15} /> Bonus</p><p className="mt-2 text-lg">{menuItem.bonus.join(", ")}</p></div>
              ) : null}
            </div>

            <div className="mt-6 space-y-3">
              <button onClick={addItem} className={`flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 px-5 py-4 text-xs uppercase tracking-[0.14em] transition-colors ${added ? "bg-[#C58B42] text-[#12100E]" : "bg-[#12100E] text-[#F7EFE4] hover:bg-[#C58B42] hover:text-[#12100E]"}`} aria-label={added ? `${menuItem.name} added to order tray` : `Add ${menuItem.name} to order`}>
                {added ? <><Check size={17} /> Added to Order</> : <><ShoppingBag size={17} /> Add to Order</>}
              </button>
              <ContactAction href={whatsappHref} className="flex min-h-14 w-full items-center justify-center gap-2 bg-[#25D366] px-5 py-4 text-xs uppercase tracking-[0.14em] text-white hover:bg-[#1ebe57]"><MessageCircle size={17} /> Pre-order on WhatsApp</ContactAction>
              <button onClick={() => toggleSavedItem(menuItem)} className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 border px-5 py-3 text-xs uppercase tracking-[0.14em] transition-colors ${saved ? "border-[#C58B42] text-[#9C6D35]" : "border-border text-muted-foreground hover:border-[#C58B42] hover:text-foreground"}`}>
                <Heart size={15} className={saved ? "fill-[#C58B42] text-[#C58B42]" : ""} /> {saved ? "Saved" : "Save Item"}
              </button>
            </div>

            <div className="mt-7 border border-border">
              <button onClick={() => setGuideOpen((open) => !open)} aria-expanded={guideOpen} className="flex min-h-12 w-full cursor-pointer items-center justify-between px-4 text-left text-xs uppercase tracking-[0.14em]"><span className="flex items-center gap-2"><Users size={16} className="text-[#9C6D35]" /> Serving Guide</span><ChevronRight size={15} className={guideOpen ? "rotate-90" : ""} /></button>
              <AnimatePresence>
                {guideOpen ? <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="border-t border-border bg-[#EFE1CF] p-4">{SERVING_GUIDE.map((guide) => <div key={guide.title} className="flex items-center justify-between gap-3 border-b border-border py-2 text-xs last:border-0"><span>{guide.title}</span><span className="text-right text-muted-foreground">{guide.detail}</span></div>)}</div></motion.div> : null}
              </AnimatePresence>
            </div>

            <p className="mt-5 text-xs leading-5 text-muted-foreground">Availability, final total, preparation time, pickup or delivery options, and payment details are confirmed directly with Otofe Grill.</p>
          </motion.div>
        </div>
      </div>

      <section className="bg-[#12100E] py-16 text-[#F7EFE4] md:py-20" aria-labelledby="related-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="related-heading" className="mb-8 text-3xl md:text-4xl">More from the Grill</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">{related.map((item) => <MenuItemCard key={item.id} menuItem={item} onViewDetails={(nextSlug) => navigate(`/menu-item/${nextSlug}`)} />)}</div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-[#F7EFE4] p-3 md:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        <button onClick={addItem} className={`flex min-h-12 cursor-pointer items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.12em] ${added ? "bg-[#C58B42] text-[#12100E]" : "bg-[#12100E] text-[#F7EFE4]"}`}><ShoppingBag size={14} /> {added ? "Added" : "Add to Order"}</button>
        <ContactAction href={whatsappHref} className="flex min-h-12 items-center justify-center gap-1.5 bg-[#25D366] text-[10px] uppercase tracking-[0.12em] text-white"><MessageCircle size={14} /> WhatsApp</ContactAction>
      </div>
    </div>
  );
}
