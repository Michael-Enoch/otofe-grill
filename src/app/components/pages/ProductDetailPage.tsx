import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Share2,
  ShoppingBag,
  Sparkles,
  Users,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { toast } from "sonner";
import { WA } from "../../config";
import { SERVING_GUIDE } from "../../data/media";
import { useShop } from "../../context/ShopContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import {
  getCategorySlug,
  getMenuItemBySlug,
  getRelatedMenuItems,
} from "../../services/productService";
import { ContactAction } from "../ContactAction";
import { FrequentlyOrderedTogether } from "../FrequentlyOrderedTogether";
import { MenuItemCard } from "../ProductCard";
import { ProductGrid } from "../ProductGrid";
import { ProgressiveImage } from "../ProgressiveImage";
import { RecentlyViewedProducts } from "../RecentlyViewedProducts";
import { recordRecentlyViewedProduct } from "../../lib/recentlyViewed";

export function MenuItemDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToOrder, saveItem, removeSavedItem, isSaved } = useShop();
  const menuItem = getMenuItemBySlug(slug);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const addedTimeoutRef = useRef<number>();
  const galleryPointerStartRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  useDocumentTitle(menuItem ? menuItem.name : "Menu Item Not Found");

  useEffect(() => () => window.clearTimeout(addedTimeoutRef.current), []);

  useEffect(() => {
    if (menuItem) recordRecentlyViewedProduct(menuItem.id);
  }, [menuItem]);

  if (!menuItem) {
    return (
      <div className="min-h-screen bg-background pt-16 md:pt-20">
        <div className="mx-auto max-w-2xl px-4 py-24 text-center">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#9C6D35]">
            Menu Item Not Found
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl">This grill experience is not on the menu</h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-muted-foreground">
            The link may be outdated, or the menu item may no longer be available. Explore the
            current Otofe Grill menu instead.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("/menu")}
              className="min-h-12 cursor-pointer bg-[#12100E] px-7 py-3 text-xs uppercase tracking-[0.14em] text-[#F7EFE4] hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              View Menu
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="min-h-12 cursor-pointer border border-border px-7 py-3 text-xs uppercase tracking-[0.14em] hover:border-[#C58B42] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const images = Array.from(new Set([menuItem.image, menuItem.hoverImage ?? menuItem.image]));
  const related = getRelatedMenuItems(menuItem, 4);
  const saved = isSaved(menuItem.id);
  const whatsappHref = WA.item(menuItem);

  const showPreviousImage = () => {
    setActiveImage((current) => (current - 1 + images.length) % images.length);
  };

  const showNextImage = () => {
    setActiveImage((current) => (current + 1) % images.length);
  };

  const handleGalleryPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" || images.length < 2) return;
    galleryPointerStartRef.current = event.clientX;
  };

  const handleGalleryPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = galleryPointerStartRef.current;
    galleryPointerStartRef.current = null;
    if (start === null || images.length < 2) return;
    const delta = event.clientX - start;
    if (Math.abs(delta) < 45) return;
    if (delta > 0) showPreviousImage();
    else showNextImage();
  };

  const addItem = () => {
    addToOrder(menuItem);
    setAdded(true);
    toast.success("Added to order", { description: menuItem.name });
    window.clearTimeout(addedTimeoutRef.current);
    addedTimeoutRef.current = window.setTimeout(() => setAdded(false), 1800);
  };

  const toggleSaved = () => {
    if (saved) {
      removeSavedItem(menuItem.id);
      toast("Removed from wishlist", {
        description: menuItem.name,
        action: {
          label: "Undo",
          onClick: () => saveItem(menuItem),
        },
      });
      return;
    }

    saveItem(menuItem);
    toast.success("Item saved", { description: menuItem.name });
  };

  const shareDish = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: menuItem.name,
      text: `Take a look at ${menuItem.name} from Otofe Grill.`,
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied", { description: menuItem.name });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      toast.error("Could not share link", { description: "Copy the page URL from your browser." });
    }
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-16 md:pb-0 md:pt-20">
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <ol className="flex items-center gap-2 overflow-hidden text-xs text-muted-foreground">
          <li>
            <button
              type="button"
              onClick={() => navigate("/menu")}
              className="cursor-pointer hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              Menu
            </button>
          </li>
          <li aria-hidden="true">
            <ChevronRight size={12} />
          </li>
          <li>
            <button
              type="button"
              onClick={() => navigate(`/menu/${getCategorySlug(menuItem.category)}`)}
              className="cursor-pointer whitespace-nowrap hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              {menuItem.category}
            </button>
          </li>
          <li aria-hidden="true">
            <ChevronRight size={12} />
          </li>
          <li className="truncate text-foreground" aria-current="page">
            {menuItem.name}
          </li>
        </ol>
      </nav>

      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 md:gap-14 lg:gap-20">
          <div>
            <div
              className="relative aspect-square overflow-hidden border border-[#C58B42]/35 bg-[#12100E] sm:aspect-4/5"
              onPointerDown={handleGalleryPointerDown}
              onPointerUp={handleGalleryPointerUp}
              onPointerCancel={() => {
                galleryPointerStartRef.current = null;
              }}
              style={{ touchAction: "pan-y pinch-zoom" }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImage}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: -18 }}
                  transition={{ duration: 0.24 }}
                  className="absolute inset-0"
                >
                  <ProgressiveImage
                    src={images[activeImage]}
                    alt={activeImage === 0 ? menuItem.alt : `${menuItem.name} alternate view`}
                    wrapperClassName="h-full w-full"
                    imageClassName="object-cover"
                    draggable={false}
                  />
                </motion.div>
              </AnimatePresence>
              <span className="absolute left-4 top-4 bg-[#C58B42] px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-[#12100E]">
                {menuItem.badge}
              </span>
              <button
                type="button"
                onClick={showPreviousImage}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#F7EFE4]/25 bg-[#12100E]/80 text-[#F7EFE4] hover:border-[#C58B42] hover:text-[#D7A45E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={showNextImage}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#F7EFE4]/25 bg-[#12100E]/80 text-[#F7EFE4] hover:border-[#C58B42] hover:text-[#D7A45E] focus-visible:outline-2 focus-visible:outline-[#D7A45E]"
              >
                <ChevronRight size={18} />
              </button>
              <div
                className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2"
                aria-label="Gallery position"
              >
                {images.map((image, index) => (
                  <button
                    key={`${image}-dot`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show image ${index + 1}`}
                    className={`h-2.5 w-2.5 cursor-pointer border border-[#F7EFE4]/80 focus-visible:outline-2 focus-visible:outline-[#D7A45E] ${
                      activeImage === index ? "bg-[#D7A45E]" : "bg-[#12100E]/50"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2" role="tablist" aria-label="Menu item images">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={activeImage === index}
                  onClick={() => setActiveImage(index)}
                  className={`aspect-[16/7] cursor-pointer overflow-hidden border bg-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42] ${
                    activeImage === index ? "border-[#C58B42]" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <ProgressiveImage
                    src={image}
                    alt={`${menuItem.name} thumbnail ${index + 1}`}
                    wrapperClassName="h-full w-full"
                    imageClassName="object-cover"
                    loading="lazy"
                    draggable={false}
                  />
                </button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:pt-2"
          >
            <button
              type="button"
              onClick={() => navigate("/menu")}
              className="mb-6 hidden cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42] md:flex"
            >
              <ArrowLeft size={14} /> Back to Menu
            </button>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9C6D35]">
              {menuItem.category}
            </p>
            <h1 className="mt-3 text-4xl leading-tight sm:text-5xl lg:text-6xl">{menuItem.name}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {menuItem.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="border border-[#C58B42]/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#9C6D35]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="mt-6 text-3xl text-[#9C6D35] font-display">
              {menuItem.formattedPrice}
            </p>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">{menuItem.description}</p>

            <div className="mt-7 border-y border-border py-6">
              <h2 className="text-2xl">What's Included</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {menuItem.includes.map((entry) => (
                  <li key={entry} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check size={14} className="mt-1 shrink-0 text-[#9C6D35]" aria-hidden="true" />
                    {entry}
                  </li>
                ))}
              </ul>
              {menuItem.bonus?.length ? (
                <div className="mt-5 border border-[#C58B42]/50 bg-[#EFE1CF] p-4">
                  <p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#9C6D35]">
                    <Sparkles size={15} /> Bonus
                  </p>
                  <p className="mt-2 text-lg">{menuItem.bonus.join(", ")}</p>
                </div>
              ) : null}
            </div>

            <div className="mt-6 space-y-3">
              <motion.button
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                onClick={addItem}
                className={`flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden px-5 py-4 text-xs uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2 ${
                  added
                    ? "bg-[#C58B42] text-[#12100E]"
                    : "bg-[#12100E] text-[#F7EFE4] hover:bg-[#C58B42] hover:text-[#12100E]"
                }`}
                aria-label={added ? `${menuItem.name} added to order tray` : `Add ${menuItem.name} to order`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={added ? "added" : "add"}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                    className="flex items-center gap-2"
                  >
                    {added ? (
                      <>
                        <Check size={17} aria-hidden="true" /> Added to Order
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={17} aria-hidden="true" /> Add to Order
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              <ContactAction
                href={whatsappHref}
                className="flex min-h-14 w-full items-center justify-center gap-2 bg-[#25D366] px-5 py-4 text-xs uppercase tracking-[0.14em] text-white hover:bg-[#1ebe57] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
              >
                <MessageCircle size={17} /> Pre-order on WhatsApp
              </ContactAction>
              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={toggleSaved}
                  className={`flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 border px-5 py-3 text-xs uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2 ${
                    saved
                      ? "border-[#C58B42] text-[#9C6D35]"
                      : "border-border text-muted-foreground hover:border-[#C58B42] hover:text-foreground"
                  }`}
                >
                  <Heart size={15} className={saved ? "fill-[#C58B42] text-[#C58B42]" : ""} />{" "}
                  {saved ? "Saved" : "Save Item"}
                </button>
                <button
                  type="button"
                  onClick={shareDish}
                  className="flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 border border-border px-5 py-3 text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-[#C58B42] hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
                >
                  <Share2 size={15} aria-hidden="true" /> Share this dish
                </button>
              </div>
            </div>

            <div className="mt-7 border border-border">
              <button
                type="button"
                onClick={() => setGuideOpen((open) => !open)}
                aria-expanded={guideOpen}
                className="flex min-h-12 w-full cursor-pointer items-center justify-between px-4 text-left text-xs uppercase tracking-[0.14em] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
              >
                <span className="flex items-center gap-2">
                  <Users size={16} className="text-[#9C6D35]" /> Serving Guide
                </span>
                <ChevronRight size={15} className={guideOpen ? "rotate-90" : ""} />
              </button>
              <AnimatePresence>
                {guideOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-border bg-[#EFE1CF] p-4">
                      {SERVING_GUIDE.map((guide) => (
                        <div
                          key={guide.title}
                          className="flex items-center justify-between gap-3 border-b border-border py-2 text-xs last:border-0"
                        >
                          <span>{guide.title}</span>
                          <span className="text-right text-muted-foreground">{guide.detail}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <p className="mt-5 text-xs leading-5 text-muted-foreground">
              Availability, final total, preparation time, pickup or delivery options, and payment
              details are confirmed directly with Otofe Grill.
            </p>
          </motion.div>
        </div>
      </div>

      <FrequentlyOrderedTogether menuItem={menuItem} />

      <section className="bg-[#12100E] py-16 text-[#F7EFE4] md:py-20" aria-labelledby="related-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="related-heading" className="mb-8 text-3xl md:text-4xl">More from the Grill</h2>
          <ProductGrid>
            {related.map((item) => (
              <MenuItemCard
                key={item.id}
                menuItem={item}
                onViewDetails={(nextSlug) => navigate(`/menu-item/${nextSlug}`)}
              />
            ))}
          </ProductGrid>
        </div>
      </section>

      <RecentlyViewedProducts excludeId={menuItem.id} />

      <div
        className="mobile-product-cta fixed inset-x-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-[#F7EFE4] p-3 md:hidden"
      >
        <button
          type="button"
          onClick={addItem}
          className={`flex min-h-12 cursor-pointer items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.12em] focus-visible:outline-2 focus-visible:outline-[#C58B42] ${
            added ? "bg-[#C58B42] text-[#12100E]" : "bg-[#12100E] text-[#F7EFE4]"
          }`}
        >
          <ShoppingBag size={14} /> {added ? "Added" : "Add to Order"}
        </button>
        <ContactAction
          href={whatsappHref}
          className="flex min-h-12 items-center justify-center gap-1.5 bg-[#25D366] text-[10px] uppercase tracking-[0.12em] text-white focus-visible:outline-2 focus-visible:outline-[#C58B42]"
        >
          <MessageCircle size={14} /> WhatsApp
        </ContactAction>
      </div>
    </div>
  );
}
