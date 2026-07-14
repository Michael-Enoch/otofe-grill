import type { MenuItem } from "../data/types";
import { getMenuItemById } from "../services/productService";

const RECENTLY_VIEWED_STORAGE_KEY = "otofe-recently-viewed-v1";
const MAX_RECENTLY_VIEWED = 6;

function readIds(): number[] {
  try {
    const value = localStorage.getItem(RECENTLY_VIEWED_STORAGE_KEY);
    const parsed: unknown = value ? JSON.parse(value) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry): entry is number => Number.isInteger(entry));
  } catch {
    return [];
  }
}

function writeIds(ids: readonly number[]) {
  try {
    localStorage.setItem(RECENTLY_VIEWED_STORAGE_KEY, JSON.stringify(ids.slice(0, MAX_RECENTLY_VIEWED)));
  } catch {
    // Recent views are a convenience and should not block browsing.
  }
}

export function recordRecentlyViewedProduct(menuItemId: number) {
  const next = [menuItemId, ...readIds().filter((id) => id !== menuItemId)].slice(
    0,
    MAX_RECENTLY_VIEWED
  );
  writeIds(next);
}

export function readRecentlyViewedProducts(excludeId?: number): MenuItem[] {
  return readIds().flatMap((id) => {
    if (id === excludeId) return [];
    const item = getMenuItemById(id);
    return item ? [item] : [];
  });
}
