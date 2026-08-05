'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type CartItemKind = 'monthly' | 'lifetime';

export interface CartItem {
  /** Unique key for this cart line: productId (+ giftRecipient if set). */
  key: string;
  tierId: string;
  tierName: string;
  productId: string;
  kind: CartItemKind;
  quantity: number;
  priceUsd: number;
  /** If set, this item is a gift to the named player. Gifts are always lifetime. */
  giftRecipient?: string;
  icon?: string;
  color?: string;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  hasSubscription: boolean;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addItem: (item: Omit<CartItem, 'key'>) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'imperium-cart-v1';

function loadFromStorage(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveToStorage(items: CartItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage full or unavailable — non-fatal, cart just won't persist.
  }
}

function makeKey(productId: string, giftRecipient?: string): string {
  return giftRecipient ? `${productId}::${giftRecipient.toLowerCase()}` : productId;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount (client-only).
  useEffect(() => {
    setItems(loadFromStorage());
    setHydrated(true);
  }, []);

  // Persist on change (after hydration to avoid overwriting with []).
  useEffect(() => {
    if (hydrated) saveToStorage(items);
  }, [items, hydrated]);

  const addItem = useCallback((item: Omit<CartItem, 'key'>) => {
    const key = makeKey(item.productId, item.giftRecipient);
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        // Same product + same gift recipient → bump quantity.
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: Math.min(99, i.quantity + item.quantity) } : i,
        );
      }
      return [...prev, { ...item, key }];
    });
    setIsOpen(true); // Open the drawer so the user sees what was added.
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const q = Math.max(1, Math.min(99, Math.floor(quantity)));
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: q } : i)));
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.priceUsd * i.quantity, 0);
    const hasSubscription = items.some((i) => i.kind === 'monthly' && !i.giftRecipient);
    return {
      items,
      count,
      subtotal,
      hasSubscription,
      isOpen,
      open,
      close,
      toggle,
      addItem,
      removeItem,
      updateQuantity,
      clear,
    };
  }, [items, isOpen, open, close, toggle, addItem, removeItem, updateQuantity, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
