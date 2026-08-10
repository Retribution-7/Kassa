import { useState } from "react";
import { useNavigate } from "react-router";
import { CartItemRow } from "../components/CartItem";
import { DevWeightPanel } from "../components/DevWeightPanel";
import { ScanFirstModal } from "../components/ScanFirstModal";
import { WeightIndicator } from "../components/WeightIndicator";
import { WeightInputDialog } from "../components/WeightInputDialog";
import { WeightWarningModal } from "../components/WeightWarningModal";
import { useWeightCheck } from "../hooks/useWeightCheck";
import { api } from "../services/api";
import { cartSelectors, useCartStore } from "../store/useCartStore";
import { useWeightControlStore } from "../store/useWeightControlStore";
import { ProductUnit } from "../types/product";

const ADMIN_QR = "0c1e4a0b-6d28-4e95-bc5d-bff3b71ff416";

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

  const { expectedWeight, status, weightDropped, weightIncreased } =
    useWeightCheck();
  const currentWeight = useWeightControlStore((s) => s.currentWeight);
  const updateWeight = useWeightControlStore((s) => s.updateWeight);
  const isStable = useWeightControlStore((s) => s.isStable);

  const [barcode, setBarcode] = useState("");
  const [message, setMessage] = useState("Поднесите товар к сканеру");
  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [adminCalled, setAdminCalled] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [weightDialogProduct, setWeightDialogProduct] = useState<
    (typeof items)[0]["product"] | null
  >(null);

  const handleScan = async () => {
    if (!barcode.trim()) return;

    if (barcode.trim() === ADMIN_QR) {
      setShowAdminPanel(true);
      setBarcode("");
      return;
    }

    try {
      if (hasPendingItems) {
        setError("Положите предыдущий товар на весы");
        return;
      }
      setError(null);
      setScanning(true);
      const { data } = await api.get(`/product/barcode/${barcode}`);

      if (data.unit === ProductUnit.KG) {
        setWeightDialogProduct(data);
        setBarcode("");
        return;
      }

      addPending(data);
      setMessage(`Положите "${data.name}" на весы`);
      setBarcode("");
    } catch {
      setError("Товар не найден");
      setMessage("Поднесите товар к сканеру");
    } finally {
      setScanning(false);
    }
  };

  const handleWeightConfirm = (weightGrams: number) => {
    if (!weightDialogProduct) return;
    addPending(weightDialogProduct, weightGrams);
    setMessage(`Положите "${weightDialogProduct.name}" на весы`);
    setWeightDialogProduct(null);
  };

  const handleWeightCancel = () => {
    setWeightDialogProduct(null);
  };

  const handleCallAdmin = () => {
    setAdminCalled(true);
    setTimeout(() => setAdminCalled(false), 5000);
  };

  return (
    <div className="min-h-screen bg-kiosk-bg gradient-mesh flex">
      {/* Левая — Сканирование */}
      <div className="w-[340px] bg-kiosk-surface/80 glass-strong px-5 py-6 flex flex-col gap-5 border-r border-kiosk-border overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 3.75 9.375v-4.5ZM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 0 1-1.125-1.125v-4.5ZM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0 1 13.5 9.375v-4.5Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 6.75h.75v.75h-.75v-.75ZM6.75 16.5h.75v.75h-.75v-.75ZM16.5 6.75h.75v.75h-.75v-.75ZM13.5 13.5h.75v.75h-.75v-.75ZM13.5 19.5h.75v.75h-.75v-.75ZM19.5 13.5h.75v.75h-.75v-.75ZM19.5 19.5h.75v.75h-.75v-.75ZM16.5 16.5h.75v.75h-.75v-.75Z"
              />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-kiosk-text">Сканирование</h2>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-kiosk-primary/5 flex items-center justify-center text-5xl animate-float">
              📸
            </div>
            {scanning && (
              <div className="absolute inset-0 rounded-2xl border-2 border-kiosk-primary animate-pulse-soft" />
            )}
          </div>
          <p className="text-center text-kiosk-text-muted font-medium">
            {message}
          </p>
          {error && (
            <div className="px-4 py-2 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium animate-scale-in">
              {error}
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={barcode}
            onChange={(e) => setBarcode(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleScan()}
            placeholder="Штрих-код"
            className="flex-1 px-4 py-3 bg-kiosk-bg border border-kiosk-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-kiosk-primary/30 focus:border-kiosk-primary transition-all"
          />
          <button
            type="button"
            onClick={handleScan}
            disabled={scanning}
            className="px-4 py-3 gradient-primary text-white text-sm font-semibold rounded-xl shadow-glow hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 shrink-0"
          >
            {scanning ? "..." : "Добавить"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate("/catalog")}
          className="w-full py-3.5 bg-kiosk-bg border border-kiosk-border text-kiosk-text font-semibold rounded-xl hover-lift hover:border-kiosk-primary/30 transition-all"
        >
          Каталог
        </button>

        <button
          type="button"
          onClick={handleCallAdmin}
          disabled={adminCalled}
          className="w-full py-3.5 bg-amber-50 border border-amber-200 text-amber-700 font-semibold rounded-xl hover:bg-amber-100 hover:border-amber-300 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            aria-hidden="true"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
            />
          </svg>
          {adminCalled ? "Администратор вызван" : "Вызвать администратора"}
        </button>
      </div>

      {/* Центр — Корзина */}
      <div className="flex-1 bg-kiosk-surface/50 p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-kiosk-text">Корзина</h2>
              <p className="text-xs text-kiosk-text-muted">
                {items.length > 0 ? `${items.length} товаров` : "Пуста"}
              </p>
            </div>
          </div>
          {items.length > 0 && (
            <div className="px-3 py-1.5 bg-kiosk-primary/10 rounded-xl">
              <span className="text-sm font-bold text-kiosk-primary">
                {totalSum.toFixed(0)} ₽
              </span>
            </div>
          )}
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto pr-2 -mr-2">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-kiosk-text-muted animate-fade-in">
              <div className="w-24 h-24 rounded-3xl bg-kiosk-bg border border-dashed border-kiosk-border flex items-center justify-center mb-5">
                <svg
                  className="w-12 h-12 text-kiosk-border"
                  fill="none"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                  />
                </svg>
              </div>
              <p className="font-semibold text-base">Корзина пуста</p>
              <p className="text-sm mt-1.5 text-center max-w-[200px]">
                Отсканируйте штрих-код или выберите товар из каталога
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item, index) => (
                <div
                  key={item.product.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CartItemRow item={item} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="mt-5 pt-5 border-t border-kiosk-border space-y-4 animate-slide-up">
            {/* Summary */}
            <div className="flex items-end justify-between">
              <div>
                <div className="text-sm text-kiosk-text-muted font-medium">
                  Итого к оплате
                </div>
                <div className="text-3xl font-bold text-kiosk-text leading-tight">
                  {totalSum.toFixed(2)}{" "}
                  <span className="text-base font-normal text-kiosk-text-muted">
                    ₽
                  </span>
                </div>
              </div>
              {hasConfirmedItems && (
                <div className="px-3 py-1.5 bg-emerald-100 rounded-xl">
                  <span className="text-xs font-bold text-emerald-700">
                    Готово к оплате
                  </span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={clearCart}
                className="px-5 py-4 bg-kiosk-bg border border-kiosk-border text-kiosk-text-muted font-semibold rounded-2xl hover:border-red-200 hover:text-red-500 hover:bg-red-50 transition-all duration-200 flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                  />
                </svg>
                Очистить
              </button>
              <button
                type="button"
                onClick={() => navigate("/payment")}
                disabled={!hasConfirmedItems}
                className="flex-1 py-4 gradient-accent text-white font-bold rounded-2xl shadow-glow-accent hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:shadow-none disabled:hover:scale-100 flex items-center justify-center gap-3"
                title={
                  !hasConfirmedItems
                    ? "Положите товар на весы для подтверждения"
                    : undefined
                }
              >
                <svg
                  className="w-5 h-5"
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
                Оплатить
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Правая — Весы */}
      <div className="w-72 bg-kiosk-surface/80 glass-strong p-6 border-l border-kiosk-border flex flex-col gap-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-kiosk-accent/10 flex items-center justify-center">
            <svg
              className="w-5 h-5 text-kiosk-accent"
              fill="none"
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0 0 12 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 0 1-2.031.352 5.988 5.988 0 0 1-2.031-.352c-.483-.174-.711-.703-.589-1.202L18.75 4.971Zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0 2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 0 1-2.031.352 5.989 5.989 0 0 1-2.031-.352c-.483-.174-.711-.703-.589-1.202L5.25 4.971Z"
              />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-kiosk-text">Контроль веса</h2>
        </div>
        <WeightIndicator
          expected={expectedWeight}
          actual={currentWeight}
          stable={isStable}
          status={status}
        />
      </div>

      <DevWeightPanel />
      {weightDropped && <WeightWarningModal />}
      {weightIncreased && <ScanFirstModal />}
      {weightDialogProduct && (
        <WeightInputDialog
          product={weightDialogProduct}
          onConfirm={handleWeightConfirm}
          onCancel={handleWeightCancel}
        />
      )}

      {/* Admin Panel */}
      {showAdminPanel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full mx-4 overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="px-6 pt-6 pb-4 bg-gradient-to-r from-amber-500 to-orange-500">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">
                    Панель администратора
                  </h2>
                  <p className="text-amber-100 text-sm">Выберите действие</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="px-6 py-5 space-y-2">
              {/* Confirm pending items */}
              {hasPendingItems && (
                <button
                  type="button"
                  onClick={() => {
                    const pending = items.filter((i) => i.status === "PENDING");
                    for (const item of pending) {
                      confirmItem(item.product.id, currentWeight);
                    }
                    updateWeight(currentWeight, true);
                    setShowAdminPanel(false);
                  }}
                  className="w-full py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold rounded-xl hover:bg-emerald-100 active:scale-[0.98] transition-all flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4 text-emerald-600"
                      fill="none"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 12.75 6 6 9-13.5"
                      />
                    </svg>
                  </div>
                  <div className="text-left">
                    <div>Подтвердить вес</div>
                    <div className="text-xs font-normal text-emerald-600">
                      Все ожидующие товары → На весах
                    </div>
                  </div>
                </button>
              )}

              {/* Remove last item */}
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const last = items[items.length - 1];
                    if (last) removeItem(last.product.id);
                    setShowAdminPanel(false);
                  }}
                  className="w-full py-3 bg-amber-50 border border-amber-200 text-amber-700 font-semibold rounded-xl hover:bg-amber-100 active:scale-[0.98] transition-all flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4 text-amber-600"
                      fill="none"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                      />
                    </svg>
                  </div>
                  <div className="text-left">
                    <div>Удалить последний товар</div>
                    <div className="text-xs font-normal text-amber-600">
                      {items[items.length - 1]?.product.name}
                    </div>
                  </div>
                </button>
              )}

              {/* Clear cart */}
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    updateWeight(0, true);
                    setShowAdminPanel(false);
                  }}
                  className="w-full py-3 bg-red-50 border border-red-200 text-red-700 font-semibold rounded-xl hover:bg-red-100 active:scale-[0.98] transition-all flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center shrink-0">
                    <svg
                      className="w-4 h-4 text-red-600"
                      fill="none"
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m6 4.125 2.25 2.25m0 0 2.25 2.25M12 13.875l2.25-2.25M12 13.875l-2.25 2.25M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"
                      />
                    </svg>
                  </div>
                  <div className="text-left">
                    <div>Очистить корзину</div>
                    <div className="text-xs font-normal text-red-600">
                      Удалить все товары
                    </div>
                  </div>
                </button>
              )}

              {/* No items message */}
              {items.length === 0 && (
                <p className="text-center text-kiosk-text-muted py-4">
                  Корзина пуста
                </p>
              )}

              {/* Close */}
              <button
                type="button"
                onClick={() => setShowAdminPanel(false)}
                className="w-full py-3 bg-kiosk-bg border border-kiosk-border text-kiosk-text-muted font-semibold rounded-xl hover:text-kiosk-text transition-colors mt-2"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
