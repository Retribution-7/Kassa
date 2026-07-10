import type { CartItem as CartItemType } from "../types";
import { ProductUnit } from "../types/product";

type Props = {
  item: CartItemType;
  onRemove: (productId: string) => void;
  onConfirm: (productId: string) => void;
};

export function CartItemRow({ item, onRemove, onConfirm }: Props) {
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

        <button
          type="button"
          onClick={() => onRemove(product.id)}
          className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
          title="Удалить"
        >
          ✕
        </button>
        <button
          type="button"
          onClick={() => onConfirm(product.id)}
          className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
          title="Подтвердить"
        >
          ✅
        </button>
      </div>
    </div>
  );
}
