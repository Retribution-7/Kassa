import { useLayoutEffect } from "react";
import { useIncidentResolution } from "../hooks/useIncidentResolution";
import { useWeightCheck } from "../hooks/useWeightCheck";
import { useAuthStore } from "../store/useAuthStore";

export function WeightWarningModal() {
  const { expectedWeight, actualWeight } = useWeightCheck();
  const logout = useAuthStore((s) => s.logout);
  const {
    isAuthenticated,
    qrToken,
    setQrToken,
    authError,
    actionError,
    resolving,
    handleVerifyQR,
    handleResolve,
  } = useIncidentResolution();

  useLayoutEffect(() => {
    logout();
  }, [logout]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden animate-scale-in">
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
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Вес не совпадает</h2>
              <p className="text-amber-100 text-sm">Товар убран с весов</p>
            </div>
          </div>
        </div>

        {/* Weight info */}
        <div className="px-6 py-4 bg-amber-50 border-b border-amber-100">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xs text-amber-600 uppercase tracking-wider mb-1">
                Ожидаемый
              </div>
              <div className="text-xl font-bold text-amber-900">
                {expectedWeight}
                <span className="text-sm font-normal text-amber-600"> г</span>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <svg
                className="w-5 h-5 text-amber-400"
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
              <div className="text-xs text-amber-600 uppercase tracking-wider mb-1">
                Фактический
              </div>
              <div className="text-xl font-bold text-amber-900">
                {actualWeight}
                <span className="text-sm font-normal text-amber-600"> г</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-5">
          {!isAuthenticated ? (
            <>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-kiosk-bg flex items-center justify-center">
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
                      d="M15.75 5.25a3 3 0 0 1 3 3m3 0a6 6 0 0 1-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1 1 21.75 8.25Z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-kiosk-text">
                    Авторизация администратора
                  </h3>
                  <p className="text-xs text-kiosk-text-muted">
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
                  className="flex-1 px-4 py-3 bg-kiosk-bg border border-kiosk-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500 transition-all"
                />
                <button
                  type="button"
                  onClick={handleVerifyQR}
                  className="px-5 py-3 bg-amber-500 text-white font-semibold rounded-xl hover:bg-amber-600 active:scale-95 transition-all"
                >
                  Войти
                </button>
              </div>

              {authError && (
                <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium animate-scale-in">
                  {authError}
                </div>
              )}
            </>
          ) : (
            <>
              <p className="text-sm text-kiosk-text-muted mb-4">
                Выберите действие для решения проблемы:
              </p>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => handleResolve("confirm")}
                  disabled={resolving}
                  className="w-full py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold rounded-xl hover:bg-emerald-100 active:scale-[0.98] transition-all flex items-center gap-3 disabled:opacity-50"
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
                      Вес корректен, продолжить
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleResolve("remove_item")}
                  disabled={resolving}
                  className="w-full py-3 bg-amber-50 border border-amber-200 text-amber-700 font-semibold rounded-xl hover:bg-amber-100 active:scale-[0.98] transition-all flex items-center gap-3 disabled:opacity-50"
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
                      Убрать товар из корзины
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleResolve("clear")}
                  disabled={resolving}
                  className="w-full py-3 bg-red-50 border border-red-200 text-red-700 font-semibold rounded-xl hover:bg-red-100 active:scale-[0.98] transition-all flex items-center gap-3 disabled:opacity-50"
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
              </div>

              {actionError && (
                <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 font-medium animate-scale-in">
                  {actionError}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
