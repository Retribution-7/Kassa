import { create } from "zustand";
import type { CartItem, Product } from "../types";
import { CartItemStatus } from "../types/cart";
import { ProductUnit } from "../types/product";

type CartStore = {
  items: CartItem[];
  loyaltyId: string | null;

  addPending: (product: Product, customWeightGrams?: number) => void;
  confirmItem: (productId: string, actualWeight?: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  applyLoyalty: (loyaltyId: string) => void;
};

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  loyaltyId: null,

  addPending: (product, customWeightGrams) => {
    set((state) => {
      const weight = customWeightGrams ?? product.weightGrams;
      const index = state.items.findIndex(
        (item) => item.product.id === product.id,
      );

      const items = [...state.items];

      if (index !== -1) {
        items[index] = {
          ...items[index],
          quantity: items[index].quantity + 1,
          expectedWeightGrams: items[index].expectedWeightGrams + weight,
        };
      } else {
        items.push({
          product,
          quantity: 1,
          expectedWeightGrams: weight,
          status: CartItemStatus.PENDING,
          addedAt: new Date(),
        });
      }

      return { items };
    });
  },

  confirmItem: (productId, actualWeight) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId
          ? {
              ...item,
              status: CartItemStatus.CONFIRMED,
              ...(actualWeight !== undefined && {
                expectedWeightGrams: actualWeight,
              }),
            }
          : item,
      ),
    }));
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    }));
  },

  clearCart: () => {
    set({
      items: [],
      loyaltyId: null,
    });
  },

  applyLoyalty: (loyaltyId) => {
    set({
      loyaltyId,
    });
  },
}));

export const cartSelectors = {
  items: (state: CartStore) => state.items,
  loyaltyId: (state: CartStore) => state.loyaltyId,
  expectedWeight: (state: CartStore) =>
    state.items.reduce((sum, i) => sum + i.expectedWeightGrams, 0),
  totalSum: (state: CartStore) =>
    state.items.reduce((sum, i) => {
      const price = Number(i.product.price) || 0;
      if (i.product.unit === ProductUnit.KG)
        return sum + price * (i.expectedWeightGrams / 1000);
      else return sum + price * i.quantity;
    }, 0),
  hasPendingItems: (state: CartStore) =>
    state.items.some((i) => i.status === CartItemStatus.PENDING),
  hasConfirmedItems: (state: CartStore) =>
    state.items.some((i) => i.status === CartItemStatus.CONFIRMED),
};
