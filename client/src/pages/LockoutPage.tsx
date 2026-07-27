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
    }
  };

  if (resolved) return null;

  return (
    <div className="min-h-screen bg-red-600 flex items-center justify-center p-6">
      <div className="max-w-lg w-full">
        {/* Заголовок */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">⚠️</div>
          <h1 className="text-3xl font-bold text-white mb-2">
            КАССА ЗАБЛОКИРОВАНА
          </h1>
          <p className="text-red-100 text-lg">Обнаружено расхождение веса</p>
        </div>

        {/* Данные инцидента */}
        {incident && (
          <div className="bg-red-700/50 rounded-xl p-4 mb-6 text-white">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xs text-red-200">Ожидаемый</div>
                <div className="text-lg font-bold">
                  {incident.expectedWeight} г
                </div>
              </div>
              <div>
                <div className="text-xs text-red-200">Фактический</div>
                <div className="text-lg font-bold">
                  {incident.actualWeight} г
                </div>
              </div>
              <div>
                <div className="text-xs text-red-200">Расхождение</div>
                <div className="text-lg font-bold">
                  {incident.expectedWeight - incident.actualWeight} г
                </div>
              </div>
            </div>
          </div>
        )}

        {/* QR-авторизация или действия */}
        {!isAuthenticated ? (
          <div className="bg-white rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Покажите QR-код администратора
            </h2>

            <div className="flex gap-2">
              <input
                type="text"
                value={qrToken}
                onChange={(e) => setQrToken(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleVerifyQR()}
                placeholder="Введите токен или отсканируйте QR"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                type="button"
                onClick={handleVerifyQR}
                className="px-6 py-3 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700"
              >
                Подтвердить
              </button>
            </div>

            {authError && (
              <p className="mt-3 text-sm text-red-600">{authError}</p>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Действия администратора
            </h2>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => handleResolve("confirm")}
                className="w-full py-3 bg-green-500 text-white font-medium rounded-lg hover:bg-green-600 text-left px-4"
              >
                ✓ Подтвердить вес — вес корректен
              </button>

              <button
                type="button"
                onClick={() => handleResolve("remove_item")}
                className="w-full py-3 bg-amber-500 text-white font-medium rounded-lg hover:bg-amber-600 text-left px-4"
              >
                ✕ Удалить последний товар
              </button>

              <button
                type="button"
                onClick={() => handleResolve("clear")}
                className="w-full py-3 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 text-left px-4"
              >
                🗑 Очистить корзину
              </button>

              <button
                type="button"
                onClick={() => {
                  clearLock();
                  navigate("/kiosk");
                }}
                className="w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200"
              >
                Отмена
              </button>
            </div>

            {actionError && (
              <p className="mt-3 text-sm text-red-600">{actionError}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
