import { useState } from "react";
import { useNavigate } from "react-router";
import { useWeightCheck } from "../hooks/useWeightCheck";
import { api } from "../services/api";
import { cartSelectors, useCartStore } from "../store/useCartStore";
import { ProductUnit } from "../types/product";

export function PaymentPage() {
  const navigate = useNavigate();

  const items = useCartStore(cartSelectors.items);
  const totalSum = useCartStore(cartSelectors.totalSum);
  const loyaltyId = useCartStore(cartSelectors.loyaltyId);
  const clearCart = useCartStore((s) => s.clearCart);

  const { expectedWeight, actualWeight, isWithinTolerance } = useWeightCheck({
    enableLock: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const weightOk = isWithinTolerance;
  const confirmedItems = items.filter((i) => i.status === "CONFIRMED");
  const hasConfirmedItems = confirmedItems.length > 0;

  const handlePay = async () => {
    if (!weightOk || !hasConfirmedItems) return;

    setLoading(true);
    setError(null);

    try {
      const payload = {
        paymentMethod: "card",
        loyaltyCardNumber: loyaltyId ?? undefined,
        items: confirmedItems.map((i) => ({
          productId: i.product.id,
          quantity:
            i.product.unit === ProductUnit.KG
              ? (i.expectedWeightGrams / 1000).toFixed(2)
              : String(i.quantity),
        })),
      };

      const { data } = await api.post("/transaction", payload);
      clearCart();
      navigate("/complete", { state: { transaction: data } });
    } catch {
      setError("Ошибка оплаты. Попробуйте ещё раз.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-kiosk-bg gradient-mesh">
      {/* Header */}
      <div className="glass-strong sticky top-0 z-20 border-b border-kiosk-border">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/kiosk")}
              className="w-10 h-10 rounded-xl bg-kiosk-bg border border-kiosk-border flex items-center justify-center hover-lift hover:border-kiosk-primary/30 transition-all"
            >
              <svg
                className="w-5 h-5 text-kiosk-text-muted"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
                />
              </svg>
            </button>
            <div>
              <h1 className="text-xl font-bold text-kiosk-text">Оплата</h1>
              <p className="text-sm text-kiosk-text-muted">
                {confirmedItems.length} товаров в чеке
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-6 space-y-5">
        {/* Weight status */}
        <div
          className={`p-4 rounded-2xl border transition-all duration-300 ${
            weightOk
              ? "bg-emerald-50 border-emerald-200"
              : "bg-red-50 border-red-200"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  weightOk ? "bg-emerald-100" : "bg-red-100"
                }`}
              >
                {weightOk ? (
                  <svg
                    className="w-5 h-5 text-emerald-600"
                    fill="none"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m4.5 12.75 6 6 9-13.5"
                    />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5 text-red-600"
                    fill="none"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126Z"
                    />
                  </svg>
                )}
              </div>
              <div>
                <div
                  className={`font-semibold ${weightOk ? "text-emerald-700" : "text-red-700"}`}
                >
                  {weightOk
                    ? "Вес совпадает"
                    : `Расхождение: ${Math.abs(expectedWeight - actualWeight)} г`}
                </div>
                <div className="text-xs text-kiosk-text-muted mt-0.5">
                  Ожидаемый: {expectedWeight} г · Фактический: {actualWeight} г
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Items list */}
        <div className="bg-kiosk-surface rounded-2xl border border-kiosk-border overflow-hidden">
          <div className="px-5 py-3 border-b border-kiosk-border bg-kiosk-bg/50">
            <h2 className="text-sm font-bold text-kiosk-text">Товары в чеке</h2>
          </div>
          <div className="divide-y divide-kiosk-border">
            {confirmedItems.map((item, index) => (
              <div
                key={item.product.id}
                className="flex justify-between items-center px-5 py-3 animate-slide-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-kiosk-text truncate">
                    {item.product.name}
                  </div>
                  <div className="text-xs text-kiosk-text-muted mt-0.5">
                    {item.product.unit === ("KG" as ProductUnit)
                      ? `${item.expectedWeightGrams} г`
                      : `${item.quantity} шт × ${item.expectedWeightGrams} г`}
                  </div>
                </div>
                <div className="text-sm font-bold text-kiosk-text ml-4 whitespace-nowrap">
                  {item.product.unit === ("KG" as ProductUnit)
                    ? `${((Number(item.product.price) * item.expectedWeightGrams) / 1000).toFixed(2)} ₽`
                    : `${(Number(item.product.price) * item.quantity).toFixed(2)} ₽`}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Total and pay */}
        <div className="bg-kiosk-surface rounded-2xl border border-kiosk-border p-5">
          <div className="flex justify-between items-center mb-6">
            <span className="text-kiosk-text-muted font-medium">
              Итого к оплате:
            </span>
            <span className="text-3xl font-bold text-kiosk-text">
              {totalSum.toFixed(2)}{" "}
              <span className="text-lg text-kiosk-text-muted">₽</span>
            </span>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium flex items-center gap-2 animate-scale-in">
              <svg
                className="w-4 h-4 shrink-0"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
                />
              </svg>
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handlePay}
            disabled={loading || !weightOk || !hasConfirmedItems}
            className="w-full py-4 gradient-accent text-white text-lg font-bold rounded-2xl shadow-glow-accent hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:shadow-none disabled:hover:scale-100 flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <svg
                  className="w-5 h-5 animate-spin"
                  fill="none"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Обработка...
              </>
            ) : (
              <>
                <svg
                  className="w-6 h-6"
                  fill="none"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z"
                  />
                </svg>
                Оплатить картой {totalSum.toFixed(2)} ₽
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
