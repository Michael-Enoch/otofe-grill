import { categoryDefinitions, menuItems } from "../data/products";
import type { MenuCategory, MenuItem } from "../data/types";

export type CatalogCategory = "All" | MenuCategory;
export type MenuSortOption = "featured" | "price_asc" | "price_desc";

export const CATALOG_CATEGORIES: readonly CatalogCategory[] = [
  "All",
  ...categoryDefinitions.map((category) => category.label),
];

const itemById = new Map(menuItems.map((item) => [item.id, item]));
const itemBySlug = new Map(menuItems.map((item) => [item.slug, item]));
const categoryBySlug = new Map(categoryDefinitions.map((category) => [category.slug, category]));

export function listMenuItems(): MenuItem[] {
  return menuItems;
}

export function getMenuItemById(id: number): MenuItem | undefined {
  return itemById.get(id);
}

export function getMenuItemBySlug(slug: string): MenuItem | undefined {
  return itemBySlug.get(slug);
}

export function getCategorySlug(category: MenuCategory): string {
  return categoryDefinitions.find((definition) => definition.label === category)?.slug ?? "";
}

export function getCategoryFromSlug(slug?: string): CatalogCategory | null {
  if (!slug) return "All";
  return categoryBySlug.get(slug)?.label ?? null;
}

export function getCategoryDefinition(category: MenuCategory) {
  return categoryDefinitions.find((definition) => definition.label === category);
}

export function getMenuItemsByCategory(category: CatalogCategory): MenuItem[] {
  if (category === "All") return menuItems;
  return menuItems.filter((item) => item.category === category);
}

export function getSortedMenuItems(category: CatalogCategory, sortBy: MenuSortOption): MenuItem[] {
  const items = [...getMenuItemsByCategory(category)];
  if (sortBy === "price_asc") return items.sort((a, b) => a.price - b.price);
  if (sortBy === "price_desc") return items.sort((a, b) => b.price - a.price);
  return items.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.id - b.id);
}

export function getFeaturedMenuItems(limit = 4): MenuItem[] {
  return menuItems.filter((item) => item.featured).slice(0, limit);
}

export function getBestSellers(limit = 4): MenuItem[] {
  const bestSellers = menuItems.filter((item) => item.bestSeller);
  const remaining = menuItems.filter((item) => !item.bestSeller && item.featured);
  return [...bestSellers, ...remaining].slice(0, limit);
}

export function getRelatedMenuItems(item: MenuItem, limit = 4): MenuItem[] {
  const sameCategory = menuItems.filter(
    (candidate) => candidate.id !== item.id && candidate.category === item.category
  );
  const fallback = menuItems.filter(
    (candidate) => candidate.id !== item.id && !sameCategory.some((related) => related.id === candidate.id)
  );
  return [...sameCategory, ...fallback].slice(0, limit);
}

export function getFrequentlyOrderedTogether(item: MenuItem, limit = 3): MenuItem[] {
  const complementCategories: Record<MenuCategory, MenuCategory[]> = {
    "BBQ Platters": ["Grilled Chicken", "Grilled Fish", "Luxury BBQ Platters"],
    "Luxury BBQ Platters": ["Grilled Chicken", "Grilled Fish", "BBQ Platters"],
    "Grilled Fish": ["Grilled Chicken", "BBQ Platters", "Luxury BBQ Platters"],
    "Grilled Chicken": ["Grilled Fish", "BBQ Platters", "Luxury BBQ Platters"],
    "Catering & Events": ["Luxury BBQ Platters", "BBQ Platters", "Grilled Chicken"],
  };
  const preferred = complementCategories[item.category] ?? [];
  const byComplement = menuItems.filter(
    (candidate) => candidate.id !== item.id && preferred.includes(candidate.category)
  );
  const bySameCategory = menuItems.filter(
    (candidate) => candidate.id !== item.id && candidate.category === item.category
  );
  return [...byComplement, ...bySameCategory]
    .filter((candidate, index, items) => items.findIndex((entry) => entry.id === candidate.id) === index)
    .slice(0, limit);
}

export function searchMenuItems(query: string): MenuItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  return menuItems.filter((item) =>
    [item.name, item.category, item.description, item.badge, ...item.tags, ...item.includes].some(
      (value) => value.toLowerCase().includes(normalized)
    )
  );
}
