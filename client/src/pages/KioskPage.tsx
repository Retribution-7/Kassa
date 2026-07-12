import { useState } from "react";
import { useNavigate } from "react-router";
import { CartItemRow } from "../components/CartItem";
import { DevWeightPanel } from "../components/DevWeightPanel";
import { WeightIndicator } from "../components/WeightIndicator";
import { useWeightCheck } from "../hooks/useWeightCheck";
import { api } from "../services/api";
import { cartSelectors, useCartStore } from "../store/useCartStore";
import { useWeightControlStore } from "../store/useWeightControlStore";

export function KioskPage() {
  const navigate = useNavigate();

  const items = useCartStore(cartSelectors.items);
  const totalSum = useCartStore(cartSelectors.totalSum);
  const addPending = useCartStore((s) => s.addPending);
  const removeItem = useCartStore((s) => s.removeItem);
  const confirmItem = useCartStore((s) => s.confirmItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const hasConfirmedItems = useCartStore(cartSelectors.hasConfirmedItems);
  const hasPendingItems = useCartStore(cartSelectors.hasPendingItems);

  const { expectedWeight, status } = useWeightCheck();
  const currentWeight = useWeightControlStore((s) => s.currentWeight);
  const isStable = useWeightControlStore((s) => s.isStable);

  const [barcode, setBarcode] = useState("");
  const [message, setMessage] = useState("Поднесите товар к сканеру");
  const [error, setError] = useState<string | null>(null);

  const handleScan = async () => {
    if (!barcode.trim()) return;

    try {
      if (hasPendingItems) {
        setError("Положите предыдущий товар на весы");
        return;
      }
      setError(null);
      const { data } = await api.get(`/product/barcode/${barcode}`);
      addPending(data);
      setMessage(`Положите "${data.name}" на весы`);
      setBarcode("");
    } catch {
      setError("Товар не найден");
      setMessage("Поднесите товар к сканеру");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Левая — Сканирование */}
      <div className="w-80 bg-white p-6 flex flex-col gap-4 border-r border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Сканирование</h2>

        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <div className="text-6xl">📸</div>
          <p className="text-center text-gray-500">{message}</p>

          {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleScan()}
            placeholder="Штрих-код"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="button"
            onClick={handleScan}
            className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600"
          >
            Добавить
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate("/catalog")}
          className="w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200"
        >
          Каталог
        </button>
      </div>

      {/* Центр — Корзина */}
      <div className="flex-1 bg-white p-6 flex flex-col">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Корзина</h2>

        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-center text-gray-400 py-12">Корзина пуста</p>
          ) : (
            items.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onRemove={removeItem}
                onConfirm={confirmItem}
              />
            ))
          )}
        </div>

        <div className="border-t border-gray-200 pt-4 mt-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Итого:</span>
            <span className="text-2xl font-bold">{totalSum.toFixed(2)} ₽</span>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={clearCart}
              className="flex-1 py-3 bg-gray-100 text-gray-600 font-medium rounded-lg hover:bg-gray-200"
            >
              Очистить
            </button>
            <button
              type="button"
              onClick={() => navigate("/payment")}
              disabled={!hasConfirmedItems}
              className="flex-1 py-3 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Оплатить
            </button>
          </div>
        </div>
      </div>

      {/* Правая — Весы */}
      <div className="w-72 bg-white p-6 border-l border-gray-200 flex flex-col gap-4">
        <WeightIndicator
          expected={expectedWeight}
          actual={currentWeight}
          stable={isStable}
          status={status}
        />
      </div>

      <DevWeightPanel />
    </div>
  );
}
