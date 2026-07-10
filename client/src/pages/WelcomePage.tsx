import { useNavigate } from "react-router";

export function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-white gap-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Касса самообслуживания
        </h1>
        <p className="text-lg text-gray-500">
          Сканируйте товары, взвешивайте, оплачивайте
        </p>
      </div>

      <button
        type="button"
        onClick={() => navigate("/kiosk")}
        className="px-12 py-4 bg-blue-500 text-white text-xl font-semibold rounded-2xl hover:bg-blue-600 active:scale-95 transition-all shadow-lg shadow-blue-500/25"
      >
        Начать
      </button>
    </div>
  );
}
