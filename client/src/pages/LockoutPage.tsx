import { useState } from "react";
import { useNavigate } from "react-router";
import { api } from "../services/api";
import { authSelectors, useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import { useLockStateStore } from "../store/useLockStateStore";
import { useWeightControlStore } from "../store/useWeightControlStore";

export function LockoutPage() {
  const navigate = useNavigate();

  const setAuth = useAuthStore((s) => s.setAuth);
  const isAuthenticated = useAuthStore(authSelectors.isAuthenticated);

  const incident = useLockStateStore((s) => s.incident);
  const clearLock = useLockStateStore((s) => s.clearLock);

  const currentWeight = useWeightControlStore((s) => s.currentWeight);
  const resetWeight = useWeightControlStore((s) => s.updateWeight);

  const clearCart = useCartStore((s) => s.clearCart);
  const removeItem = useCartStore((s) => s.removeItem);
  const confirmItem = useCartStore((s) => s.confirmItem);
  const items = useCartStore((s) => s.items);

  const [qrToken, setQrToken] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [resolved, setResolved] = useState(false);
  const [resolving, setResolving] = useState(false);

  const handleVerifyQR = async () => {
    if (!qrToken.trim()) return;
    setAuthError(null);

    try {
      const { data } = await api.post("/auth/verify-qr", { token: qrToken });
      setAuth(data.access_token, data.admin);
    } catch {
      setAuthError("Неверный QR-код. Попробуйте ещё раз.");
    }
  };

  const handleResolve = async (resolution: string) => {
    if (!incident) return;
    setActionError(null);
    setResolving(true);

    try {
      await api.post(`/incidents/${incident.id}/resolve`, {
        resolution,
        resolvedById: "admin",
      });

      if (resolution === "confirm") {
        confirmItem(items[items.length - 1]?.product.id, currentWeight);
        resetWeight(currentWeight, true);
      } else if (resolution === "remove_item") {
        const lastItem = items[items.length - 1];
        if (lastItem) removeItem(lastItem.product.id);
      } else if (resolution === "clear") {
        clearCart();
        resetWeight(0, true);
      }

      clearLock();
      setResolved(true);

      if (resolution === "clear") {
        navigate("/");
      } else {
        navigate("/kiosk");
      }
    } catch {
      setActionError("Ошибка при разрешении инцидента.");
    } finally {
      setResolving(false);
    }
  };

  if (resolved) return null;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated red gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-700 to-red-900" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-500/30 rounded-full blur-3xl animate-pulse-soft" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-red-400/20 rounded-full blur-3xl animate-pulse-soft"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10 max-w-lg w-full">
        {/* Header */}
        <div className="text-center mb-8 animate-bounce-in">
          <div className="relative inline-block mb-4">
            <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Касса заблокирована
          </h1>
          <p className="text-red-200 text-lg">Обнаружено расхождение веса</p>
        </div>

        {/* Incident data */}
        {incident && (
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 mb-6 border border-white/20 animate-slide-up">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xs text-red-200 uppercase tracking-wider mb-1">
                  Ожидаемый
                </div>
                <div className="text-2xl font-bold text-white">
                  {incident.expectedWeight}
                  <span className="text-sm font-normal text-red-200"> г</span>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-red-300"
                  fill="none"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
                  />
                </svg>
              </div>
              <div>
                <div className="text-xs text-red-200 uppercase tracking-wider mb-1">
                  Фактический
                </div>
                <div className="text-2xl font-bold text-white">
                  {incident.actualWeight}
                  <span className="text-sm font-normal text-red-200"> г</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 text-center">
              <span className="text-red-200 text-sm">Расхождение: </span>
              <span className="text-white font-bold text-lg">
                {Math.abs(incident.expectedWeight - incident.actualWeight)} г
              </span>
            </div>
          </div>
        )}

        {/* Auth or Actions */}
        {!isAuthenticated ? (
          <div className="bg-white rounded-2xl p-6 shadow-2xl animate-slide-up stagger-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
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
                    d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-kiosk-text">
                  Авторизация администратора
                </h2>
                <p className="text-sm text-kiosk-text-muted">
                  Отсканируйте QR-код с бейджа
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={qrToken}
                onChange={(e) => setQrToken(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleVerifyQR()}
                placeholder="Токен из QR-кода"
                className="flex-1 px-4 py-3 bg-kiosk-bg border border-kiosk-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all"
              />
              <button
                type="button"
                onClick={handleVerifyQR}
                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 active:scale-95 transition-all"
              >
                Войти
              </button>
            </div>

            {authError && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium flex items-center gap-2 animate-scale-in">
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
                {authError}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-6 shadow-2xl animate-slide-up stagger-1">
            <div className="flex items-center gap-3 mb-5">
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
                    d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold text-kiosk-text">
                  Действия администратора
                </h2>
                <p className="text-sm text-kiosk-text-muted">
                  Выберите действие для разблокировки
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => handleResolve("confirm")}
                disabled={resolving}
                className="w-full py-4 bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold rounded-xl hover:bg-emerald-100 active:scale-[0.98] transition-all flex items-center gap-3 disabled:opacity-50"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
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
                    Вес корректен, продолжить
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleResolve("remove_item")}
                disabled={resolving}
                className="w-full py-4 bg-amber-50 border border-amber-200 text-amber-700 font-semibold rounded-xl hover:bg-amber-100 active:scale-[0.98] transition-all flex items-center gap-3 disabled:opacity-50"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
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
                    Убрать товар из корзины
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleResolve("clear")}
                disabled={resolving}
                className="w-full py-4 bg-red-50 border border-red-200 text-red-700 font-semibold rounded-xl hover:bg-red-100 active:scale-[0.98] transition-all flex items-center gap-3 disabled:opacity-50"
              >
                <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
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
            </div>

            <div className="mt-4 pt-4 border-t border-kiosk-border">
              <button
                type="button"
                onClick={() => {
                  clearLock();
                  navigate("/kiosk");
                }}
                className="w-full py-3 bg-kiosk-bg text-kiosk-text-muted font-medium rounded-xl hover:text-kiosk-text transition-colors"
              >
                Отмена
              </button>
            </div>

            {actionError && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium flex items-center gap-2 animate-scale-in">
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
                {actionError}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
