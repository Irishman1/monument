"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  heightLabel?: string;
  thicknessLabel?: string;
  optionsKey: string;
}

interface CartState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (optionsKey: string) => void;
  setQuantity: (optionsKey: string, quantity: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const existing = get().items.find((i) => i.optionsKey === item.optionsKey);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.optionsKey === item.optionsKey ? { ...i, quantity: i.quantity + item.quantity } : i,
            ),
          });
        } else {
          set({ items: [...get().items, item] });
        }
      },
      removeItem: (optionsKey) => set({ items: get().items.filter((i) => i.optionsKey !== optionsKey) }),
      setQuantity: (optionsKey, quantity) =>
        set({
          items: get().items.map((i) => (i.optionsKey === optionsKey ? { ...i, quantity: Math.max(1, quantity) } : i)),
        }),
      clear: () => set({ items: [] }),
    }),
    { name: "stonerip-cart" },
  ),
);

export function cartTotal(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
}

export function cartCount(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}
