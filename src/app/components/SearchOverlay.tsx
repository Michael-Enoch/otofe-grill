import { useEffect, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router";
import type { MenuItem } from "../data/types";
import { getBestSellers, searchMenuItems } from "../services/productService";
import { handleImageError, imageUrl } from "../lib/images";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_FILTERS = ["platter", "catfish", "tilapia", "chicken", "party"] as const;

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const results: MenuItem[] = query.trim() ? searchMenuItems(query) : [];
  const featured = getBestSellers(4);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open, onClose]);

  const selectItem = (slug: string) => {
    navigate(`/menu-item/${slug}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-[#12100E]/65 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search menu"
            className="fixed inset-x-0 top-0 z-[70] bg-[#F7EFE4] shadow-2xl"
          >
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <div className="flex h-16 items-center gap-3 border-b border-border md:h-20">
                <Search size={20} className="shrink-0 text-[#9C6D35]" aria-hidden="true" />
                <label htmlFor="menu-search" className="sr-only">Search Otofe Grill menu</label>
                <input
                  id="menu-search"
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search platters, catfish, tilapia, chicken…"
                  className="min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground sm:text-lg"
                  autoComplete="off"
                />
                {query ? <button onClick={() => setQuery("")} aria-label="Clear search" className="flex h-10 w-10 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"><X size={16} aria-hidden="true" /></button> : null}
                <button onClick={onClose} aria-label="Close search" className="flex h-11 w-11 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"><X size={21} aria-hidden="true" /></button>
              </div>
            </div>

            <div className="mx-auto max-h-[75vh] max-w-4xl overflow-y-auto px-4 py-5 sm:px-6" aria-live="polite">
              {query.trim() ? (
                results.length ? (
                  <div>
                    <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{results.length} result{results.length === 1 ? "" : "s"} for “{query}”</p>
                    <ul className="divide-y divide-border">
                      {results.map((item) => (
                        <li key={item.id}>
                          <button onClick={() => selectItem(item.slug)} className="group flex min-h-24 w-full cursor-pointer items-center gap-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42]">
                            <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#12100E]"><img src={imageUrl(item.image)} alt={item.alt} className="h-full w-full object-cover" loading="lazy" onError={handleImageError} /></div>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] uppercase tracking-[0.16em] text-[#9C6D35]">{item.category}</p>
                              <p className="truncate text-base" style={{ fontFamily: "var(--font-display)" }}>{item.name}</p>
                              <p className="text-sm text-muted-foreground">{item.formattedPrice}</p>
                            </div>
                            <ArrowRight size={17} className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-[#9C6D35]" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <p className="mb-2 text-2xl" style={{ fontFamily: "var(--font-display)" }}>No menu items found</p>
                    <p className="text-sm text-muted-foreground">Try “platter”, “catfish”, “tilapia”, or “chicken”.</p>
                  </div>
                )
              ) : (
                <div>
                  <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Featured grills</p>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {featured.map((item) => (
                      <button key={item.id} onClick={() => selectItem(item.slug)} className="group cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C58B42]">
                        <div className="mb-2 aspect-[4/5] overflow-hidden bg-[#12100E]"><img src={imageUrl(item.image)} alt={item.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" onError={handleImageError} /></div>
                        <p className="truncate text-sm" style={{ fontFamily: "var(--font-display)" }}>{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.formattedPrice}</p>
                      </button>
                    ))}
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Quick search</p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_FILTERS.map((filter) => <button key={filter} onClick={() => setQuery(filter)} className="min-h-10 cursor-pointer border border-border px-4 text-xs capitalize text-muted-foreground transition-colors hover:border-[#C58B42] hover:text-foreground">{filter}</button>)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
