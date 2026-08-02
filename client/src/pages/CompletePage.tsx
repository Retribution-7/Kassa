import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";

type TransactionItem = {
  productName: string;
  price: number;
  quantity: number;
  weightGrams: number;
  subtotal: number;
};

type Transaction = {
  receiptNum: string;
  totalAmount: number;
  finalAmount: number;
  discount: number;
  paymentMethod: string;
  items: TransactionItem[];
  earnedBonuses?: number;
};

export function CompletePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const transaction = (location.state as { transaction?: Transaction })
    ?.transaction;

  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          navigate("/");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [navigate]);

  if (!transaction) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-kiosk-bg gradient-mesh">
        <div className="text-center animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-kiosk-bg flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-kiosk-text-muted"
              fill="none"
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12H9.75m0 0H7.5m2.25 0v3m0-3v-3m10.5-3V6a2.25 2.25 0 0 0-2.25-2.25H6A2.25 2.25 0 0 0 3.75 6v10.5a2.25 2.25 0 0 0 2.25 2.25h2.25"
              />
            </svg>
          </div>
          <p className="text-kiosk-text-muted font-medium mb-4">
            Нет данных транзакции
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-6 py-3 gradient-primary text-white font-semibold rounded-xl shadow-glow hover:shadow-xl hover:scale-105 active:scale-95 transition-all"
          >
            На главную
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-kiosk-bg gradient-mesh p-6">
      {/* Animated background orbs */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-kiosk-accent/10 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-kiosk-primary/10 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative z-10 max-w-md w-full">
        {/* Success animation */}
        <div className="text-center mb-8 animate-bounce-in">
          <div className="relative inline-block">
            <div className="w-24 h-24 rounded-full gradient-accent flex items-center justify-center mx-auto shadow-glow-accent">
              <svg
                className="w-12 h-12 text-white"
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
            <div className="absolute -inset-3 rounded-full bg-kiosk-accent/20 blur-xl" />
          </div>
        </div>

        <div className="text-center mb-6 animate-slide-up">
          <h1 className="text-3xl font-bold text-kiosk-text mb-2">
            Спасибо за покупку!
          </h1>
          <p className="text-kiosk-text-muted">
            Чек{" "}
            <span className="font-mono font-semibold text-kiosk-text">
              {transaction.receiptNum}
            </span>
          </p>
        </div>

        {/* Receipt */}
        <div className="bg-kiosk-surface rounded-2xl border border-kiosk-border overflow-hidden mb-6 animate-slide-up stagger-1">
          <div className="px-5 py-3 border-b border-kiosk-border bg-kiosk-bg/50">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-kiosk-text">Чек покупки</h2>
              <span className="text-xs text-kiosk-text-muted font-mono">
                {transaction.receiptNum}
              </span>
            </div>
          </div>

          <div className="divide-y divide-kiosk-border">
            {transaction.items.map((item, index) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: receipt items are static
                key={`${item.productName}-${index}`}
                className="flex justify-between items-center px-5 py-3"
              >
                <div>
                  <div className="text-sm font-semibold text-kiosk-text">
                    {item.productName}
                  </div>
                  <div className="text-xs text-kiosk-text-muted mt-0.5">
                    {item.weightGrams > 0
                      ? `${item.weightGrams} г`
                      : `${item.quantity} шт`}
                  </div>
                </div>
                <span className="text-sm font-bold text-kiosk-text">
                  {Number(item.subtotal).toFixed(2)} ₽
                </span>
              </div>
            ))}
          </div>

          <div className="px-5 py-4 bg-kiosk-bg/30">
            {Number(transaction.discount) > 0 && (
              <div className="flex justify-between text-sm text-kiosk-accent mb-2">
                <span className="font-medium">Скидка</span>
                <span className="font-bold">
                  -{Number(transaction.discount).toFixed(0)}%
                </span>
              </div>
            )}
            <div className="flex justify-between items-center">
              <span className="text-kiosk-text-muted font-medium">Итого</span>
              <span className="text-2xl font-bold text-kiosk-text">
                {Number(transaction.finalAmount).toFixed(2)}{" "}
                <span className="text-base text-kiosk-text-muted">₽</span>
              </span>
            </div>
          </div>
        </div>

        {/* Earned bonuses */}
        {transaction.earnedBonuses && transaction.earnedBonuses > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 flex items-center gap-3 animate-slide-up stagger-2">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-amber-600"
                fill="none"
                aria-hidden="true"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z"
                />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-amber-700">
                Начислено бонусов
              </div>
              <div className="text-lg font-bold text-amber-600">
                +{transaction.earnedBonuses} баллов
              </div>
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="text-center animate-slide-up stagger-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full py-4 gradient-primary text-white text-lg font-bold rounded-2xl shadow-glow hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-200"
          >
            Готово
          </button>
          <p className="text-xs text-kiosk-text-muted mt-4">
            Возврат на главную через {countdown} сек
          </p>
        </div>
      </div>
    </div>
  );
}
