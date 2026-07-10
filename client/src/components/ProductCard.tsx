import type { Product } from "../types";

type Props = {
  product: Product;
  onSelect: (product: Product) => void;
};

export function ProductCard({ product, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={() => onSelect(product)}
      className="flex flex-col items-center p-3 border border-gray-200 rounded-lg bg-white cursor-pointer w-40 gap-2 hover:border-blue-400 hover:shadow-md transition-all"
    >
      <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-contain"
          />
        ) : (
          "📦"
        )}
      </div>

      <span className="text-sm font-medium text-center leading-tight line-clamp-2">
        {product.name}
      </span>

      <span className="text-base font-bold text-gray-900">
        {Number(product.price).toFixed(2)} ₽
      </span>

      <span className="text-xs text-gray-500">
        {product.unit === "KG"
          ? `${product.weightGrams} г`
          : `${product.weightGrams} г / шт`}
      </span>
    </button>
  );
}
