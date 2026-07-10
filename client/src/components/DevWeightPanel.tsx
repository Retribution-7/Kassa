import { useState } from "react";
import { useWeightControlStore } from "../store/useWeightControlStore";

export function DevWeightPanel() {
  const currentWeight = useWeightControlStore((s) => s.currentWeight);
  const updateWeight = useWeightControlStore((s) => s.updateWeight);
  const [inputValue, setInputValue] = useState(String(currentWeight));

  const applyWeight = () => {
    const parsed = Number.parseInt(inputValue, 10);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      updateWeight(parsed, true);
    } else {
      setInputValue(String(currentWeight));
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-300 rounded-xl shadow-lg p-4 flex flex-col gap-3 z-50">
      <div className="text-xs font-semibold text-gray-500 uppercase">
        Dev: Весы (эмуляция)
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            const next = Math.max(0, currentWeight - 100);
            updateWeight(next, true);
            setInputValue(String(next));
          }}
          className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg text-lg font-bold"
        >
          −
        </button>

        <input
          type="number"
          min={0}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onBlur={applyWeight}
          onKeyDown={(e) => e.key === "Enter" && applyWeight()}
          className="flex-1 text-center text-lg font-bold border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 w-24"
        />

        <button
          type="button"
          onClick={() => {
            const next = currentWeight + 100;
            updateWeight(next, true);
            setInputValue(String(next));
          }}
          className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg text-lg font-bold"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={() => {
          updateWeight(0, true);
          setInputValue("0");
        }}
        className="w-full py-1.5 bg-gray-100 hover:bg-gray-200 text-xs font-medium rounded-lg"
      >
        Обнулить
      </button>
    </div>
  );
}
