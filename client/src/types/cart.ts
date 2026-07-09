import type { Product } from "./product";

export type CartItem = {
  product: Product;
  quantity: number;
  expectedWeightGrams: number;
  status: CartItemStatus;
  addedAt: Date;
};

export enum CartItemStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
}
