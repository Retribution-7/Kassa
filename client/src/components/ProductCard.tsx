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
      className="group flex flex-col items-center p-4 border border-kiosk-border rounded-2xl bg-kiosk-surface cursor-pointer w-44 gap-3 hover-lift hover:border-kiosk-primary/30 transition-all duration-200"
    >
      <div className="w-20 h-20 bg-kiosk-bg rounded-xl flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-300">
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

      <span className="text-sm font-semibold text-center leading-tight line-clamp-2 text-kiosk-text group-hover:text-kiosk-primary transition-colors">
        {product.name}
      </span>

      <span className="text-lg font-bold text-kiosk-text">
        {Number(product.price).toFixed(2)}{" "}
        <span className="text-sm font-normal text-kiosk-text-muted">₽</span>
      </span>

      <span className="text-xs text-kiosk-text-muted px-2 py-1 bg-kiosk-bg rounded-lg">
        {product.unit === "KG"
          ? `${product.weightGrams} г`
          : `${product.weightGrams} г / шт`}
      </span>
    </button>
  );
}
