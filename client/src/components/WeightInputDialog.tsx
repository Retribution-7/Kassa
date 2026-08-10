import { useState } from "react";
import type { Product } from "../types";

type Props = {
  product: Product;
  onConfirm: (weightGrams: number) => void;
  onCancel: () => void;
};

export function WeightInputDialog({ product, onConfirm, onCancel }: Props) {
  const [grams, setGrams] = useState<string>("");
  const price = Number(product.price);

  const parsedGrams = Number.parseInt(grams, 10);
  const isValid =
    !Number.isNaN(parsedGrams) && parsedGrams >= 1 && parsedGrams <= 30000;
  const subtotal = isValid ? (price * parsedGrams) / 1000 : 0;

  const handleConfirm = () => {
    if (isValid) onConfirm(parsedGrams);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full mx-4 overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="px-6 pt-6 pb-4 bg-gradient-to-r from-kiosk-primary to-indigo-600">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center text-2xl">
              ⚖️
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-white truncate">
                {product.name}
              </h2>
              <p className="text-indigo-100 text-sm">{price.toFixed(0)} ₽/кг</p>
            </div>
          </div>
        </div>

        {/* Input */}
        <div className="px-6 py-5">
          <label
            htmlFor="weight-input"
            className="block text-sm font-semibold text-kiosk-text mb-2"
          >
            Укажите вес в граммах
          </label>
          <div className="relative">
            <input
              id="weight-input"
              type="number"
              min={1}
              step={1}
              value={grams}
              onChange={(e) => setGrams(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleConfirm()}
              placeholder="0"
              className="w-full px-4 py-4 text-2xl font-bold text-center bg-kiosk-bg border border-kiosk-border rounded-xl focus:outline-none focus:ring-2 focus:ring-kiosk-primary/30 focus:border-kiosk-primary transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg font-semibold text-kiosk-text-muted pointer-events-none">
              г
            </span>
          </div>

          {isValid && (
            <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center animate-scale-in">
              <div className="text-xs text-emerald-600 uppercase tracking-wider mb-1">
                Стоимость
              </div>
              <div className="text-xl font-bold text-emerald-700">
                {subtotal.toFixed(2)} ₽
              </div>
            </div>
          )}

          {!isValid && grams !== "" && (
            <p className="mt-2 text-xs text-red-500 text-center">
              Минимальный вес — 1 г
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="px-6 pb-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 bg-kiosk-bg border border-kiosk-border text-kiosk-text-muted font-semibold rounded-xl hover:bg-gray-100 active:scale-[0.98] transition-all"
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!isValid}
            className="flex-1 py-3 gradient-primary text-white font-semibold rounded-xl shadow-glow hover:shadow-xl active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          >
            Добавить
          </button>
        </div>
      </div>
    </div>
  );
}
