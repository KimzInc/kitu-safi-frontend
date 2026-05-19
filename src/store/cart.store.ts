import { create } from "zustand";
import { Cart } from "@/types";

interface CartState {
  cart: Cart | null;
  isOpen: boolean;
  itemCount: number;
  setCart: (cart: Cart) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  clearCartState: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: null,
  isOpen: false,
  itemCount: 0,

  setCart: (cart) => set({ cart, itemCount: cart?.itemCount ?? 0 }),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
  clearCartState: () => set({ cart: null, itemCount: 0 }),
}));
