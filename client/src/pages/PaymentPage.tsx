import { useState } from "react";
import { useNavigate } from "react-router";
import { useWeightCheck } from "../hooks/useWeightCheck";
import { api } from "../services/api";
import { cartSelectors, useCartStore } from "../store/useCartStore";
import type { ProductUnit } from "../types/product";

export function PaymentPage() {
  const navigate = useNavigate();

  const items = useCartStore(cartSelectors.items);
  const totalSum = useCartStore(cartSelectors.totalSum);
  const loyaltyId = useCartStore(cartSelectors.loyaltyId);
  const clearCart = useCartStore((s) => s.clearCart);

  const { expectedWeight, actualWeight, isWithinTolerance } = useWeightCheck();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const weightOk = isWithinTolerance;
  const hasConfirmedItems = items.some((i) => i.status === "CONFIRMED");

  const handlePay = async () => {
    if (!weightOk || !hasConfirmedItems) return;

    setLoading(true);
    setError(null);

    try {
      const payload = {
        paymentMethod: "card",
        loyaltyCardNumber: loyaltyId ?? undefined,
        items: items
          .filter((i) => i.status === "CONFIRMED")
          .map((i) => ({
            productId: i.product.id,
            quantity:
              i.product.unit === ("KG" as ProductUnit)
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

  const confirmedItems = items.filter((i) => i.status === "CONFIRMED");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Оплата</h1>
          <button
            type="button"
            onClick={() => navigate("/kiosk")}
            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            ← Назад
          </button>
        </div>

        {/* Вес */}
        <div
          className={`p-4 rounded-xl mb-6 ${
            weightOk
              ? "bg-green-50 border border-green-200"
              : "bg-red-50 border border-red-200"
          }`}
        >
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">
              Контроль веса
            </span>
            <span
              className={`text-sm font-bold ${
                weightOk ? "text-green-700" : "text-red-700"
              }`}
            >
              {weightOk
                ? "Вес совпадает"
                : `Расхождение: ${Math.abs(expectedWeight - actualWeight)} г`}
            </span>
          </div>
          <div className="flex gap-4 mt-2 text-xs text-gray-500">
            <span>Ожидаемый: {expectedWeight} г</span>
            <span>Фактический: {actualWeight} г</span>
          </div>
        </div>

        {/* Список товаров */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-900 mb-3">
            Товары ({confirmedItems.length})
          </h2>
          <div className="space-y-2">
            {confirmedItems.map((item) => (
              <div
                key={item.product.id}
                className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
              >
                <div>
                  <div className="text-sm font-medium">{item.product.name}</div>
                  <div className="text-xs text-gray-500">
                    {item.product.unit === ("KG" as ProductUnit)
                      ? `${item.expectedWeightGrams} г`
                      : `${item.quantity} шт`}
                  </div>
                </div>
                <div className="text-sm font-semibold">
                  {item.product.unit === ("KG" as ProductUnit)
                    ? `${((Number(item.product.price) * item.expectedWeightGrams) / 1000).toFixed(2)} ₽`
                    : `${(Number(item.product.price) * item.quantity).toFixed(2)} ₽`}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Итого и оплата */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-medium text-gray-900">Итого</span>
            <span className="text-2xl font-bold text-gray-900">
              {totalSum.toFixed(2)} ₽
            </span>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handlePay}
            disabled={loading || !weightOk || !hasConfirmedItems}
            className="w-full py-4 bg-green-500 text-white text-lg font-semibold rounded-xl hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Обработка..." : "Оплатить картой"}
          </button>
        </div>
      </div>
    </div>
  );
}
