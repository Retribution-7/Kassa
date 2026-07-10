import { useEffect } from "react";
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
};

export function CompletePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const transaction = (location.state as { transaction?: Transaction })
    ?.transaction;

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 10_000);
    return () => clearTimeout(timer);
  }, [navigate]);

  if (!transaction) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Нет данных транзакции</p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            На главную
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-50 to-white p-6">
      <div className="max-w-md w-full text-center">
        <div className="text-6xl mb-4">✓</div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Спасибо за покупку!
        </h1>
        <p className="text-gray-500 mb-8">Чек {transaction.receiptNum}</p>

        {/* Чек */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 text-left mb-6">
          <div className="space-y-2">
            {transaction.items.map((item, index) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: receipt items are static
                key={`${item.productName}-${index}`}
                className="flex justify-between text-sm"
              >
                <span className="text-gray-700">
                  {item.productName}
                  <span className="text-gray-400 ml-1">
                    {item.weightGrams > 0
                      ? `${item.weightGrams} г`
                      : `${item.quantity} шт`}
                  </span>
                </span>
                <span className="font-medium">
                  {Number(item.subtotal).toFixed(2)} ₽
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 mt-3 pt-3">
            {Number(transaction.discount) > 0 && (
              <div className="flex justify-between text-sm text-green-600 mb-1">
                <span>Скидка</span>
                <span>-{Number(transaction.discount).toFixed(0)}%</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-lg">
              <span>Итого</span>
              <span>{Number(transaction.finalAmount).toFixed(2)} ₽</span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="px-8 py-3 bg-blue-500 text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors"
        >
          Готово
        </button>

        <p className="text-xs text-gray-400 mt-4">
          Автоматический возврат через 10 сек
        </p>
      </div>
    </div>
  );
}
