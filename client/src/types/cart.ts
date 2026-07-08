import type { Product } from "./product";

export type CartItem = {
  product: Product;
  quantity: number;
  expectedWeightGrams: number;
  addedAt: number;
};
