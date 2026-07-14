import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, Clock3, Search, SearchX, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router";
import type { MenuItem } from "../data/types";
import { getBestSellers, searchMenuItems } from "../services/productService";
import { useOverlayA11y } from "../hooks/useOverlayA11y";
import { BrandedEmptyState } from "./BrandedEmptyState";
import { ProgressiveImage } from "./ProgressiveImage";

interface SearchOverlayProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

const QUICK_FILTERS = ["platter", "catfish", "tilapia", "chicken", "party"] as const;
const RECENT_SEARCH_STORAGE_KEY = "otofe-recent-searches-v1";
const MAX_RECENT_SEARCHES = 5;

function readRecentSearches() {
  try {
    const value = localStorage.getItem(RECENT_SEARCH_STORAGE_KEY);
    const parsed: unknown = value ? JSON.parse(value) : [];
    return Array.isArray(parsed)
      ? parsed.filter((entry): entry is string => typeof entry === "string").slice(0, MAX_RECENT_SEARCHES)
      : [];
  } catch {
    return [];
  }
}

function writeRecentSearches(values: readonly string[]) {
  try {
    localStorage.setItem(RECENT_SEARCH_STORAGE_KEY, JSON.stringify(values.slice(0, MAX_RECENT_SEARCHES)));
  } catch {
    // Search history is optional.
  }
}

function addRecentSearch(current: readonly string[], query: string): string[] {
  const normalized = query.trim();
  if (!normalized) return [...current];
  const next = [
    normalized,
    ...current.filter((entry) => entry.toLowerCase() !== normalized.toLowerCase()),
  ].slice(0, MAX_RECENT_SEARCHES);
  writeRecentSearches(next);
  return next;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function HighlightMatch({ text, query }: { readonly text: string; readonly query: string }) {
  const normalized = query.trim();
  if (!normalized) return <>{text}</>;
  const pattern = new RegExp(`(${escapeRegExp(normalized)})`, "ig");
  return (
    <>
      {text.split(pattern).map((part, index) =>
        part.toLowerCase() === normalized.toLowerCase() ? (
          <mark key={`${part}-${index}`} className="bg-[#D7A45E]/35 px-0.5 text-inherit">
            {part}
          </mark>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        )
      )}
    </>
  );
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [recentSearches, setRecentSearches] = useState<string[]>(readRecentSearches);
  const inputRef = useRef<HTMLInputElement>(null);
  const queryTrimmed = query.trim();
  const results: MenuItem[] = useMemo(
    () => (queryTrimmed ? searchMenuItems(query) : []),
    [query, queryTrimmed]
  );
  const featured = getBestSellers(4);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(-1);
    setRecentSearches(readRecentSearches());
  }, [open]);

  useEffect(() => {
    setActiveIndex(results.length ? 0 : -1);
  }, [queryTrimmed, results.length]);

  useOverlayA11y(open, onClose, inputRef);

  const selectItem = (slug: string, sourceQuery = queryTrimmed) => {
    if (sourceQuery) {
      setRecentSearches((current) => addRecentSearch(current, sourceQuery));
    }
    navigate(`/menu-item/${slug}`);
    onClose();
  };

  const runSearch = (term: string) => {
    setQuery(term);
    setActiveIndex(0);
    inputRef.current?.focus();
  };

  const clearRecent = () => {
    setRecentSearches([]);
    writeRecentSearches([]);
  };

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!queryTrimmed || !results.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % results.length);
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + results.length) % results.length);
      return;
    }
    if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      selectItem(results[activeIndex].slug);
    }
  };

  let searchContent: JSX.Element;
  if (queryTrimmed) {
    if (results.length) {
      searchContent = (
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {results.length} result{results.length === 1 ? "" : "s"} for "{query}"
          </p>
          <ul id="menu-search-results" className="divide-y divide-border">
            {results.map((item, index) => {
              const active = index === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    id={`menu-search-result-${item.id}`}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => selectItem(item.slug)}
                    className={`group flex min-h-24 w-full cursor-pointer items-center gap-4 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#C58B42] ${
                      active ? "bg-[#EFE1CF]" : "hover:bg-[#EFE1CF]/60"
                    }`}
                  >
                    <ProgressiveImage
                      src={item.image}
                      alt={item.alt}
                      wrapperClassName="h-20 w-16 shrink-0 bg-[#12100E]"
                      imageClassName="object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#9C6D35]">
                        <HighlightMatch text={item.category} query={queryTrimmed} />
                      </p>
                      <p className="truncate text-base font-(--font-display)">
                        <HighlightMatch text={item.name} query={queryTrimmed} />
                      </p>
                      <p className="text-sm text-muted-foreground">{item.formattedPrice}</p>
                    </div>
                    <ArrowRight
                      size={17}
                      className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-[#9C6D35]"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      );
    } else {
      searchContent = (
        <BrandedEmptyState
          icon={<SearchX size={30} />}
          title="No matching grills yet"
          body="Try a broader craving, a protein, or one of the house favourites."
          className="py-14"
          action={
            <div className="flex flex-wrap justify-center gap-2">
              {QUICK_FILTERS.slice(0, 4).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => runSearch(filter)}
                  className="min-h-11 cursor-pointer border border-[#C58B42]/55 px-4 text-xs capitalize text-[#9C6D35] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
                >
                  {filter}
                </button>
              ))}
            </div>
          }
        />
      );
    }
  } else {
    searchContent = (
      <div>
        {recentSearches.length ? (
          <div className="mb-6 border-b border-border pb-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Recent searches
              </p>
              <button
                type="button"
                onClick={clearRecent}
                className="min-h-11 cursor-pointer text-[10px] uppercase tracking-[0.14em] text-[#9C6D35] hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42]"
              >
                Clear
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {recentSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => runSearch(term)}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 border border-border px-4 text-xs text-muted-foreground transition-colors hover:border-[#C58B42] hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
                >
                  <Clock3 size={13} aria-hidden="true" /> {term}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <p className="mb-4 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          Featured grills
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {featured.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectItem(item.slug, "")}
              className="group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              <ProgressiveImage
                src={item.image}
                alt={item.alt}
                wrapperClassName="mb-2 aspect-4/5 bg-[#12100E]"
                imageClassName="object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <p className="truncate text-sm font-(--font-display)">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.formattedPrice}</p>
            </button>
          ))}
        </div>
        <div className="mt-6 border-t border-border pt-4">
          <p className="mb-3 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            Quick search
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => runSearch(filter)}
                className="min-h-11 cursor-pointer border border-border px-4 text-xs capitalize text-muted-foreground transition-colors hover:border-[#C58B42] hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42] focus-visible:outline-offset-2"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 bg-[#12100E]/65 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search menu"
            className="fixed inset-x-0 top-0 z-70 bg-[#F7EFE4] pt-[env(safe-area-inset-top)] shadow-2xl"
          >
            <div className="mx-auto max-w-4xl px-4 sm:px-6">
              <div className="flex h-16 items-center gap-3 border-b border-border md:h-20">
                <Search size={20} className="shrink-0 text-[#9C6D35]" aria-hidden="true" />
                <label htmlFor="menu-search" className="sr-only">
                  Search Otofe Grill menu
                </label>
                <input
                  id="menu-search"
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={handleSearchKeyDown}
                  placeholder="Search platters, catfish, tilapia, chicken..."
                  className="min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground sm:text-lg"
                  autoComplete="off"
                  role="combobox"
                  aria-autocomplete="list"
                  aria-expanded={Boolean(queryTrimmed)}
                  aria-controls={queryTrimmed && results.length ? "menu-search-results" : undefined}
                  aria-activedescendant={
                    queryTrimmed && activeIndex >= 0 && results[activeIndex]
                      ? `menu-search-result-${results[activeIndex].id}`
                      : undefined
                  }
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42]"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42]"
                >
                  <X size={21} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="mx-auto max-h-[75vh] max-w-4xl overflow-y-auto px-4 py-5 sm:px-6"
              aria-live="polite"
            >
              {searchContent}
            </div>
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}
