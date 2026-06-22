import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { menuItems } from "../data/products";
import type { MenuItem } from "../data/types";

export interface OrderTrayItem {
  menuItem: MenuItem;
  quantity: number;
}

interface ShopContextValue {
  orderTray: OrderTrayItem[];
  savedItems: MenuItem[];
  addToOrder: (menuItem: MenuItem) => void;
  removeFromOrder: (menuItemId: number) => void;
  updateQuantity: (menuItemId: number, delta: number) => void;
  clearOrder: () => void;
  toggleSavedItem: (menuItem: MenuItem) => void;
  isSaved: (menuItemId: number) => boolean;
  orderCount: number;
  orderTotal: number;
}

const ShopContext = createContext<ShopContextValue | null>(null);
const ORDER_STORAGE_KEY = "otofe-order-tray-v1";
const SAVED_STORAGE_KEY = "otofe-saved-items-v1";
const MAX_QUANTITY = 99;
const itemById = new Map(menuItems.map((item) => [item.id, item]));

function readStorage(key: string): unknown {
  if (typeof localStorage === "undefined") return null;
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage failures must not interrupt ordering in the current session.
  }
}

function loadOrderTray(): OrderTrayItem[] {
  const stored = readStorage(ORDER_STORAGE_KEY);
  if (!Array.isArray(stored)) return [];
  const seen = new Set<number>();
  return stored.flatMap((value): OrderTrayItem[] => {
    if (typeof value !== "object" || value === null) return [];
    const record = value as { menuItemId?: unknown; quantity?: unknown };
    if (typeof record.menuItemId !== "number" || seen.has(record.menuItemId)) return [];
    if (typeof record.quantity !== "number" || !Number.isInteger(record.quantity)) return [];
    const menuItem = itemById.get(record.menuItemId);
    if (!menuItem) return [];
    seen.add(menuItem.id);
    return [{ menuItem, quantity: Math.min(Math.max(record.quantity, 1), MAX_QUANTITY) }];
  });
}

function loadSavedItems(): MenuItem[] {
  const stored = readStorage(SAVED_STORAGE_KEY);
  if (!Array.isArray(stored)) return [];
  const seen = new Set<number>();
  return stored.flatMap((value): MenuItem[] => {
    if (typeof value !== "number" || seen.has(value)) return [];
    const menuItem = itemById.get(value);
    if (!menuItem) return [];
    seen.add(value);
    return [menuItem];
  });
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [orderTray, setOrderTray] = useState<OrderTrayItem[]>(loadOrderTray);
  const [savedItems, setSavedItems] = useState<MenuItem[]>(loadSavedItems);

  useEffect(() => {
    writeStorage(
      ORDER_STORAGE_KEY,
      orderTray.map(({ menuItem, quantity }) => ({ menuItemId: menuItem.id, quantity }))
    );
  }, [orderTray]);

  useEffect(() => {
    writeStorage(SAVED_STORAGE_KEY, savedItems.map((item) => item.id));
  }, [savedItems]);

  const addToOrder = useCallback((menuItem: MenuItem) => {
    setOrderTray((current) => {
      const existing = current.find((entry) => entry.menuItem.id === menuItem.id);
      if (!existing) return [...current, { menuItem, quantity: 1 }];
      return current.map((entry) =>
        entry.menuItem.id === menuItem.id
          ? { ...entry, quantity: Math.min(entry.quantity + 1, MAX_QUANTITY) }
          : entry
      );
    });
  }, []);

  const removeFromOrder = useCallback((menuItemId: number) => {
    setOrderTray((current) => current.filter((entry) => entry.menuItem.id !== menuItemId));
  }, []);

  const updateQuantity = useCallback((menuItemId: number, delta: number) => {
    if (!Number.isInteger(delta)) return;
    setOrderTray((current) =>
      current.map((entry) =>
        entry.menuItem.id === menuItemId
          ? { ...entry, quantity: Math.min(Math.max(entry.quantity + delta, 1), MAX_QUANTITY) }
          : entry
      )
    );
  }, []);

  const clearOrder = useCallback(() => setOrderTray([]), []);

  const toggleSavedItem = useCallback((menuItem: MenuItem) => {
    setSavedItems((current) =>
      current.some((item) => item.id === menuItem.id)
        ? current.filter((item) => item.id !== menuItem.id)
        : [...current, menuItem]
    );
  }, []);

  const isSaved = useCallback(
    (menuItemId: number) => savedItems.some((item) => item.id === menuItemId),
    [savedItems]
  );

  const orderCount = orderTray.reduce((total, entry) => total + entry.quantity, 0);
  const orderTotal = orderTray.reduce(
    (total, entry) => total + entry.menuItem.price * entry.quantity,
    0
  );

  const value = useMemo(
    () => ({
      orderTray,
      savedItems,
      addToOrder,
      removeFromOrder,
      updateQuantity,
      clearOrder,
      toggleSavedItem,
      isSaved,
      orderCount,
      orderTotal,
    }),
    [orderTray, savedItems, addToOrder, removeFromOrder, updateQuantity, clearOrder, toggleSavedItem, isSaved, orderCount, orderTotal]
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used inside ShopProvider");
  return context;
}
