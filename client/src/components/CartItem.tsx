import type { CartItem as CartItemType } from "../types";
import { ProductUnit } from "../types/product";

type Props = {
  item: CartItemType;
};

export function CartItemRow({ item }: Props) {
  const { product, quantity, expectedWeightGrams } = item;
  const price = Number(product.price);

  return (
    <div className="flex justify-between items-center py-2.5 border-b border-gray-100">
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{product.name}</div>
        <div className="text-xs text-gray-500">
          {product.unit === ProductUnit.KG
            ? `${expectedWeightGrams} г`
            : `${quantity} шт × ${expectedWeightGrams} г`}
        </div>
      </div>

      <div className="flex items-center gap-3 ml-3">
        <div className="text-sm font-semibold text-right whitespace-nowrap">
          {product.unit === ProductUnit.KG
            ? `${((price * expectedWeightGrams) / 1000).toFixed(2)} ₽`
            : `${(price * quantity).toFixed(2)} ₽`}
        </div>
      </div>
    </div>
  );
}
