import type { CartItem as CartItemType } from "../types";
import { ProductUnit } from "../types/product";

type Props = {
  item: CartItemType;
};

export function CartItemRow({ item }: Props) {
  const { product, quantity, expectedWeightGrams, status } = item;
  const price = Number(product.price);
  const isKg = product.unit === ProductUnit.KG;

  const subtotal = isKg
    ? (price * expectedWeightGrams) / 1000
    : price * quantity;

  return (
    <div
      className={`group relative p-4 rounded-2xl border transition-all duration-200 ${
        status === "CONFIRMED"
          ? "bg-kiosk-surface border-kiosk-border hover:border-kiosk-accent/30"
          : "bg-amber-50/50 border-amber-200/50"
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Product icon */}
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 ${
            status === "CONFIRMED" ? "bg-kiosk-bg" : "bg-amber-100/50"
          }`}
        >
          {isKg ? "⚖️" : "📦"}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-bold text-kiosk-text leading-tight">
              {product.name}
            </h3>
            <div className="text-right shrink-0">
              <div className="text-sm font-bold text-kiosk-text">
                {subtotal.toFixed(2)} ₽
              </div>
              {isKg && (
                <div className="text-[10px] text-kiosk-text-muted mt-0.5">
                  {price.toFixed(0)} ₽/кг
                </div>
              )}
            </div>
          </div>

          {/* Details chips */}
          <div className="flex items-center gap-2 mt-2">
            {isKg ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-kiosk-bg rounded-lg text-[11px] font-semibold text-kiosk-text">
                <svg
                  className="w-3 h-3 text-kiosk-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75"
                  />
                </svg>
                {expectedWeightGrams} г
              </span>
            ) : (
              <>
                <span className="inline-flex items-center px-2 py-0.5 bg-kiosk-bg rounded-lg text-[11px] font-semibold text-kiosk-text">
                  {quantity} шт
                </span>
                <span className="inline-flex items-center px-2 py-0.5 bg-kiosk-bg rounded-lg text-[11px] font-semibold text-kiosk-text">
                  {expectedWeightGrams} г/шт
                </span>
              </>
            )}

            {/* Status badge */}
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold ${
                status === "CONFIRMED"
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {status === "CONFIRMED" ? (
                <>
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                  На весах
                </>
              ) : (
                <>
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                  Ожидание
                </>
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
